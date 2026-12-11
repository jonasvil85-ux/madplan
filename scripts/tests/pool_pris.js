// Pris-loft i "Vælg selv": ingen ret, som pool() viser (butikkens egne retter OG biblioteksopskrifter), må koste over 450 kr for hele retten.
// Regner på de LIVE datafiler i rodmappen (ikke den frosne kopi). Køres af kontrol.py. Brug: node pool_pris.js <rodmappe> [--kunstig]
// --kunstig lægger en opskrift med 40 gange så store mængder ind i alle butikkers pool som rød-hold-prøve: den skal da holdes ude af poolen (PRIS_LOFT i index.html) og stå i DYRE.
// --uden-loft sætter PRIS_LOFT til uendelig i en kopi af sidens kode som rød-hold-prøve: testen skal da FEJLE (bevis for, at kontrollen stadig fanger en dyr ret).
// Indlæser sidens EGEN JavaScript (ikoner.js, varer.js, pris.js, kategorier.js og scriptet i index.html) i en vm med en minimal
// DOM-attrap og fastfrosset ur, og kalder sidens pool() for hver butik på de LIVE datafiler (retter.json, opskrifter.json,
// tilbudsliste.json, naering.json i rodmappen). Fejler, hvis en ret i pool() koster over 450 kr for hele retten.
// Brug: node pool_pris.js <rodmappe> [--kunstig]. Med --kunstig lægges en opskrift med 40 gange så store mængder ind i
// opskrifterne (rød-hold: testen skal da fejle).
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm'), zlib = require('zlib');
const rod = path.resolve(process.argv[2] || '.');
const kunstig = process.argv.includes('--kunstig'), udenLoft = process.argv.includes('--uden-loft');
const MIN_RETTER = 40;
const laes = n => JSON.parse(fs.readFileSync(path.join(rod, n + '.json'), 'utf8'));
const D = { retter: laes('retter'), opskrifter: laes('opskrifter'), tilbudsliste: laes('tilbudsliste'), naering: laes('naering') };

if (kunstig || udenLoft) {  // rød-hold (--uden-loft bruger også den kunstige ret, så rød-holdet ikke afhænger af, om ugens aviser tilfældigvis har en dyr ret): en kopi af en opskrift med 40 gange så store mængder (langt over 450 kr)
  const k = JSON.parse(JSON.stringify(D.opskrifter.opskrifter.find(r => r.ingredienser.some(i => i.tilbud && i.tilbud.length))));
  k.id = 'mix-9999'; k.navn = 'KUNSTIG DYR RET'; k.ingredienser.forEach(i => { i.maengde = (i.maengde || 1) * 40; });
  D.opskrifter.opskrifter.push(k);
}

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
const ctx = vm.createContext(sb);
const kør = (kode, fil) => vm.runInContext(kode, ctx, { filename: fil });

for (const f of ['ikoner.js', 'varer.js', 'pris.js', 'kategorier.js']) kør(fs.readFileSync(path.join(rod, f), 'utf8'), f);
const html = fs.readFileSync(path.join(rod, 'index.html'), 'utf8');
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
if (scripts.length !== 1) throw new Error('forventede ét indlejret script i index.html, fandt ' + scripts.length);
// De to sidste linjer starter siden (henter data, login); testen indlæser data selv
let kode = scripts[0].replace(/^forhent\(\);\s*$/m, '').replace(/^startAuth\(start\);.*$/m, '');
if (udenLoft) { const k2 = kode.replace('const PRIS_LOFT = 450;', 'const PRIS_LOFT = Infinity;'); if (k2 === kode) throw new Error('kunne ikke finde PRIS_LOFT i index.html'); kode = k2; }
if (kode === scripts[0]) throw new Error('kunne ikke finde start-linjerne (forhent/startAuth) i index.html');
kør(kode, 'index.html');

(async () => {
  await kør('(async () => { await start(); })()', 'start');
  const ud = kør(`(() => { const o = {}; for (const bk of Object.keys(data.butikker)) {
    state = { ...structuredClone(TOM), voksne: 2, boern: 2, personer: 4, butikker: [bk], butik: bk, butikValgt: true }; nulstilSim();
    const p = pool([bk]); const dyre = (DYRE.get(sNoegle([bk])) || []).slice(); const over = p.filter(r => prisIAlt(r) > 450).map(r => r.id + ' ' + r.navn + ' ' + Math.round(prisIAlt(r)) + ' kr');
    o[bk] = { antal: p.length, over, dyre, kunstigIPool: p.some(r => r.navn === 'KUNSTIG DYR RET') }; } return JSON.stringify(o); })()`, 'maal');
  const res = JSON.parse(ud);
  let fejl = 0;
  for (const [bk, v] of Object.entries(res)) {
    if (v.over.length) { fejl++; console.log('FEJL: ' + bk + ' viser i "Vælg selv" ' + v.over.length + ' ret(ter) over 450 kr: ' + v.over.join('; ')); }
    if (v.antal < MIN_RETTER) { fejl++; console.log('FEJL: ' + bk + ' har kun ' + v.antal + ' retter i "Vælg selv" (mindst ' + MIN_RETTER + ')'); }
    for (const d of v.dyre.filter(x => !x.includes('KUNSTIG DYR RET'))) console.log('ADVARSEL: ' + bk + ': holdt ude af "Vælg selv" (over 450 kr): ' + d);
    if (kunstig && v.kunstigIPool) { fejl++; console.log('FEJL: ' + bk + ': den kunstige dyre ret er i poolen'); }
  }
  // Ikke alle butikker kan lave den kunstige ret (ingen tilbud til dens nøgle-ingredienser), men mindst fire skal have holdt den ude
  const antalUde = Object.values(res).filter(v => v.dyre.some(x => x.includes('KUNSTIG DYR RET'))).length;
  if (kunstig && antalUde < 4) { fejl++; console.log('FEJL: den kunstige dyre ret blev kun holdt ude i ' + antalUde + ' butikker (forventede mindst 4)'); }
  if (!Object.keys(res).length) { console.log('FEJL: ingen butikker målt'); fejl++; }
  if (!fejl) console.log('POOL-PRIS: BESTÅET (' + Object.entries(res).map(([b, v]) => b + ' ' + v.antal).join(', ') + ')');
  process.exit(fejl ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
