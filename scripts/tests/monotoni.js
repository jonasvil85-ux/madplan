// Måling: bliver ugeforslaget dyrere, når der kommer en (billig) ret til? Køres af monotoni.py (node, uden browser og net).
// Samme DOM-attrap, frosne ur og datakopi som regression.js. Ændrer INTET i ugeforslagets algoritme – kun måling.
// Brug: node monotoni.js <rodmappe> [fixturmappe] [--omvendt] [--ingen-rettelse]  -> skriver resultatet som JSON på stdout.
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm'), zlib = require('zlib');
const ARG = process.argv.slice(2), FLAG = ARG.filter(a => a.startsWith('--')), POS = ARG.filter(a => !a.startsWith('--'));
const OMVENDT = FLAG.includes('--omvendt');            // butikker og husstande i omvendt rækkefølge (tjek: samme tabel)
const INGEN_RETTELSE = FLAG.includes('--ingen-rettelse');  // rød-hold: donorerne vælges, som de blev i forsøg 2 (én gang pr. butik, arvet tilstand)
const rod = path.resolve(POS[0] || '.');
const fix = path.resolve(POS[1] || path.join(rod, 'scripts/tests/fixtur'));
const laes = n => JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(fix, n + '.json.gz'))).toString('utf8'));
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
  sb: null, bruger: null,  // login (auth.js indlæses ikke i testen): som en bruger, der ikke er logget ind; gemHusstand gemmer så kun lokalt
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
const kode = scripts[0].replace(/^forhent\(\);\s*$/m, '').replace(/^startAuth\(start\);.*$/m, '');
if (kode === scripts[0]) throw new Error('kunne ikke finde start-linjerne (forhent/startAuth) i index.html');
kør(kode, 'index.html');


(async () => {
  await kør('(async () => { await start(); })()', 'start');
  const ud = kør(`(() => {
    const OMV = ${OMVENDT}, FAST = ${!INGEN_RETTELSE};
    const HUSSTANDE = OMV ? [[6, 4], [2, 2], [2, 0]] : [[2, 0], [2, 2], [6, 4]];
    const ryd = () => { INGHUKOMMELSE = new WeakMap(); MIXHUKOMMELSE.clear(); POOLHUKOMMELSE.clear(); KANDHUKOMMELSE.clear(); };
    const ugeFor = (b, v, bo) => { state.voksne = v; state.boern = bo; state.personer = v + bo; state.budget = 0; nulstilSim(); ryd();
      const pl = simFraButikker([b]); const p = ugePris(pl.map(x => x.r.id), planMult(pl), [b]); return { ids: pl.map(x => x.r.id), pris: p.ialt }; };
    // Konstruerede billige retter. Ugeprisen regnes af ingredienser og tilbudspakker (ikke af pris_*-felterne), så kopien
    // beskæres: kun én hovedingrediens, mængderne ganges med f, og tilbuddet på den første hovedingrediens beholdes. Hver kopi har UNIKT id og navn
    // (sidens caches sidder på id), og kopiens egen ugepris måles og skal være lavere end donorens, ellers tæller den ikke med.
    let tæl = 0;
    const lav = (b, donor, f) => { tæl++; const ny = structuredClone(donor); ny.id = b + '-' + (9000 + tæl); ny.navn = 'Måleret nr ' + tæl + ' (konstrueret)';
      const hoved = ny.ingredienser.filter(i => !i.basisvare);
      ny.ingredienser = [...hoved.slice(0, 1), ...ny.ingredienser.filter(i => i.basisvare)].map(i => ({ ...i, maengde: typeof i.maengde === 'number' ? Math.max(1, Math.round(i.maengde * f)) : i.maengde }));
      for (const k of ['pris_tilbud', 'pris_oevrigt', 'pris_i_alt', 'pris_forbrug']) if (typeof ny[k] === 'number') ny[k] = ny[k] * f;
      return ny; };
    const egenPris = (b, r, v, bo) => { state.voksne = v; state.boern = bo; state.personer = v + bo; state.budget = 0; nulstilSim(); ryd(); return ugePris([r.id], {}, [b]).ialt; };
    const donorer = (b, v, bo) => { const rs = data.butikker[b].retter;
      // Husstanden sættes FØR donorerne vælges (donorer pr. husstand): smagScore afhænger af state.boern, som ellers er arvet fra forrige butik
      if (FAST) { state.voksne = v; state.boern = bo; state.personer = v + bo; state.budget = 0; nulstilSim(); ryd(); }
      const bill = rs.slice().sort((x, y) => prisIAlt(x) - prisIAlt(y)).slice(0, 3);
      const smag = rs.slice().sort((x, y) => smagScore(y) - smagScore(x) || prisIAlt(x) - prisIAlt(y)).slice(0, 3);
      return [...new Set([...bill, ...smag])]; };
    const afr = n => Math.round(n * 100) / 100;
    const raekker = [], kopier = [], dc = {};
    for (const b of (OMV ? Object.keys(data.butikker).reverse() : Object.keys(data.butikker))) {
      const rs = data.butikker[b].retter;
      for (const [v, bo] of HUSSTANDE) {
        const ds = FAST ? donorer(b, v, bo) : (dc[b] = dc[b] || donorer(b, v, bo));   // --ingen-rettelse: som i forsøg 2
        // Kopierne laves og prissættes først (egen ugepris vs. donor, i denne husstand); kun de reelt billigere bruges
        const gyldige = [];
        for (const d of ds) for (const f of [0.25, 0.5]) {
          const ny = lav(b, d, f);
          data.butikker[b].retter = [...rs, ny];
          const pk = egenPris(b, ny, v, bo), pd = egenPris(b, d, v, bo);
          data.butikker[b].retter = rs;
          const billigere = pk < pd - 0.005;
          kopier.push({ butik: b, husstand: v + '+' + bo, donor: d.id, donorNavn: d.navn, id: ny.id, faktor: f, donorPris: afr(pd), kopiPris: afr(pk), billigere });
          if (billigere) gyldige.push({ d, f, ny, pk });
        }
        const for_ = ugeFor(b, v, bo);
        let vaerst = null;
        for (const g of gyldige) {
          data.butikker[b].retter = [...rs, g.ny];   // nyt array (opslag på id er cachet pr. array)
          const efter = ugeFor(b, v, bo);
          data.butikker[b].retter = rs;
          const diff = efter.pris - for_.pris;
          if (!vaerst || diff > vaerst.diff) vaerst = { diff, efter: efter.pris, donor: g.d.id, donorNavn: g.d.navn, id: g.ny.id, faktor: g.f, kopiPris: g.pk, brugt: efter.ids.includes(g.ny.id) };
        }
        // gentagelighed: samme uge igen, også efter en kopi har været brugt (fanger cache-lækage mellem kopier)
        const igen = ugeFor(b, v, bo);
        // Selv-tjek af målerens uafhængighed: den værste kopi alene, i en frisk kørsel, skal give samme tal
        let alene = null;
        if (vaerst) { const g = gyldige.find(x => x.ny.id === vaerst.id); data.butikker[b].retter = [...rs, g.ny]; alene = ugeFor(b, v, bo).pris; data.butikker[b].retter = rs; }
        raekker.push({ butik: b, husstand: v + '+' + bo, for: afr(for_.pris), efter: vaerst ? afr(vaerst.efter) : afr(for_.pris), diff: vaerst ? afr(vaerst.diff) : 0, donor: vaerst ? vaerst.donor : '-', donorNavn: vaerst ? vaerst.donorNavn : '-', sorteretFra: kopier.filter(k => k.butik === b && k.husstand === v + '+' + bo && !k.billigere).length, faktor: vaerst ? vaerst.faktor : 0,
          kopiPris: vaerst ? vaerst.kopiPris : null, brugt: vaerst ? vaerst.brugt : false, forsoeg: gyldige.length, ingenBilligKopi: !vaerst,
          gentagelig: JSON.stringify(igen.ids) === JSON.stringify(for_.ids) && igen.pris === for_.pris && (alene === null || afr(alene) === afr(vaerst.efter)) });
      }
    }
    return { raekker, kopier };
  })()`, 'monotoni');
  ud.raekker.sort((x, y) => x.butik < y.butik ? -1 : x.butik > y.butik ? 1 : x.husstand < y.husstand ? -1 : 1);  // fast rækkefølge i udskriften, uanset løkkernes
  process.stdout.write(JSON.stringify(ud, null, 1));
})().catch(e => { console.error('FEJL: ' + (e && e.stack || e)); process.exit(2); });
