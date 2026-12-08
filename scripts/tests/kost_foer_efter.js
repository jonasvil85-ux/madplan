// Før/efter-tal for kostvalget: ugepris, antal retter og antal indkøbslinjer for alle 9 butikker x 4 husstande (JSON på stdout).
// Brug: node kost_foer_efter.js <rodmappe> live|fixtur <kostvalg,kostvalg>   (kun 'alt' findes på ældre grene). Samme tal på to grene = uændret.
// (Teksten herunder er arvet fra kost.js:)
// Indlæser sidens EGEN JavaScript som regression.js og tjekker, for 9 butikker + alle butikspar x 3 husstande, at ingen vist ret bryder kostvalget
// (efter en UAFHÆNGIG og bredere kontrolliste end selve filteret), at ordlisterne ikke rammer fejl, og at siden aldrig går i stykker ved få retter.
// Brug: node regression.js <rodmappe> [fixturmappe]  -> skriver resultatet som JSON på stdout.
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm'), zlib = require('zlib');
const rod = path.resolve(process.argv[2] || '.');
const fix = path.join(rod, 'scripts/tests/fixtur'), LIVE = process.argv[3] === 'live', KOSTER = (process.argv[4] || 'alt').split(',');
const laes = n => LIVE ? JSON.parse(fs.readFileSync(path.join(rod, n + '.json'), 'utf8')) : JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(fix, n + '.json.gz'))).toString('utf8'));
const D = { retter: laes('retter'), opskrifter: laes('opskrifter'), tilbudsliste: laes('tilbudsliste'), naering: laes('naering') };

// ---- DOM-attrap: alt kan kaldes og læses, intet gør noget ----
const attrap = () => {
  const f = function () {};
  const p = new Proxy(f, {
    get: (t, k) => k === Symbol.toPrimitive ? () => '' : k === 'then' ? undefined : k === 'length' ? 0 : k === Symbol.iterator ? function* () {} : k === 'dataset' ? {} : k === 'style' ? {} : k === 'classList' ? { add() {}, remove() {}, toggle() {}, contains: () => false } : p,
    set: () => true, apply: () => p, construct: () => p,
  });
  return p;
};
// Fastfrosset ur: søndag 2026-11-15 12:00 lokal tid (data har ingen betydning for prisregler, men ugedage og udløbsdatoer skal være ens)
const NU = new Date(2026, 10, 15, 12, 0, 0).getTime();
const RealDate = Date;
class FrossenDato extends RealDate { constructor(...a) { if (a.length === 0) super(NU); else super(...a); } static now() { return NU; } }
const lager = {};
const win = {};
const sb = {
  window: win, document: attrap(), navigator: { userAgent: 'node', platform: 'node', maxTouchPoints: 0, serviceWorker: undefined },
  location: { search: '', hash: '', protocol: 'http:', hostname: 'test', pathname: '/' },
  localStorage: { getItem: k => lager[k] ?? null, setItem: (k, v) => { lager[k] = String(v); }, removeItem: k => { delete lager[k]; } },
  sessionStorage: { getItem: () => null, setItem() {} },
  matchMedia: () => ({ matches: false, addEventListener() {} }), addEventListener() {}, setTimeout: () => 0, clearTimeout() {}, requestAnimationFrame: () => 0,
  scrollTo() {}, scrollY: 0, confirm: () => true, console, Date: FrossenDato, Math, JSON, structuredClone,
  URLSearchParams, fetch: async u => { const n = String(u).replace(/^\/|\.json.*$/g, ''); if (!D[n]) return { ok: false, status: 404 }; return { ok: true, status: 200, json: async () => structuredClone(D[n]) }; },
};
Object.assign(win, sb); sb.window = win; sb.self = win; sb.globalThis = win;
const ctx = vm.createContext(sb); sb.OPSKR = D.opskrifter;  // opskrifterne er også tilgængelige for testen inde i siden
const kør = (kode, fil) => vm.runInContext(kode, ctx, { filename: fil });

for (const f of ['ikoner.js', 'varer.js', 'pris.js', 'kategorier.js']) kør(fs.readFileSync(path.join(rod, f), 'utf8'), f);
const html = fs.readFileSync(path.join(rod, 'index.html'), 'utf8');
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
if (scripts.length !== 1) throw new Error('forventede ét indlejret script i index.html, fandt ' + scripts.length);
// De to sidste linjer starter siden (henter data, login); testen indlæser data selv
const kode = scripts[0].replace(/^forhent\(\);\s*$/m, '').replace(/^startAuth\(start\);.*$/m, '');
if (kode === scripts[0]) throw new Error('kunne ikke finde start-linjerne (forhent/startAuth) i index.html');
kør('var sb = null, bruger = null;', 'auth-attrap');  // auth.js sætter dem; testen sætter dem selv
kør(kode, 'index.html');

(async () => {
  await kør('(async () => { await start(); })()', 'start');
  const ud = await kør(`(async () => {
    const res = {}, afr = n => Math.round(n * 100) / 100;
    const stil = (butikker, v, b, kost) => { state = { ...structuredClone(TOM), voksne: v, boern: b, personer: v + b, butikker, butik: butikker[0], butikValgt: true }; kostValg = kost; nulstilSim(); };
    for (const kost of ${JSON.stringify(KOSTER)}) for (const bk of Object.keys(data.butikker)) for (const [v, b] of [[2, 2], [2, 0], [1, 0], [6, 4]]) {
      stil([bk], v, b, kost);
      const k = simK(), akt = simAktive(k), plan = simPlan(k);
      state.valgte = akt.map(x => x.r.id); state.koebButikker = plan.S.slice(); state.mult = planMult(akt);
      const L = listeLinjer(), linjer = Object.values(L).reduce((s, g) => s + g.length, 0);
      res[kost + ' ' + bk + ' ' + v + '+' + b] = { pris: afr(simPris(k).ialt), retter: akt.length, linjer, ids: akt.map(x => x.r.id).join(','), pulje: pool([bk]).length };
    }
    return res;
  })()`, 'foer-efter');
  console.log(JSON.stringify(ud, null, 1));
})().catch(e => { console.error('FEJL: ' + (e && e.stack || e)); process.exit(2); });
