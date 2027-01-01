// Test af "en vare på listen" (BACKLOG [DATA] Lidl-pasta, 2026-12-31). Køres af kontrol.py (node, uden browser, uden net).
// Samme DOM-attrap, frosne ur og datakopi som regression.js. Tjekker, at tilbudVariant() aldrig giver en "eller"-tekst, for ALLE tilbudsnavne i alle butikker, og at kanttilfælde (0 varianter, flere "eller", komma + "eller", stort/småt, æøå, brudstykker) giver én vare.
// Brug: node en_vare.js <rodmappe> [fixturmappe]
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm'), zlib = require('zlib');
const rod = path.resolve(process.argv[2] || '.');
const fix = path.resolve(process.argv[3] || path.join(rod, 'scripts/tests/fixtur'));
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
  const f = kør('(navn, ing, ty, vt) => tilbudVariant(navn, ing, ty, vt)', 'f');
  const fejl = []; let antal = 0;
  const tjek = (n, r, hvad) => { if (/\s(eller|ELLER|Eller)\s|\s\/\s/.test(r)) fejl.push(`${hvad}: "${n}" -> "${r}"`); };
  const data = kør('data', 'd');
  // 1) alle tilbudsnavne i alle butikker, med og uden ingrediens og type
  for (const [bk, b] of Object.entries(data.butikker)) for (const [id, t] of Object.entries(b.tilbud)) {
    antal++;
    tjek(t.navn, f(t.navn, [], undefined, undefined), `${bk} ${id} uden ingrediens`);
    tjek(t.navn, f(t.navn, ['pasta', 'kylling', 'bacon'], Object.keys(t.vt || {}), t.vt), `${bk} ${id} med ingrediens`);
  }
  // 2) kanttilfælde
  const sag = (n, ing, forventet, ty, vt) => { const r = f(n, ing, ty, vt); if (r !== forventet) fejl.push(`kantsag "${n}" ${JSON.stringify(ing)} -> "${r}" (forventet "${forventet}")`); };
  sag('COMBINO Fusilli, penne rigate eller suppehorn', ['pasta'], 'COMBINO Fusilli', ['pasta'], { pasta: [0, 1] });  // byggeren: fusilli og penne er begge pasta, ombyttelige: første
  sag('COMBINO Fusilli, penne rigate eller suppehorn', ['pasta'], 'Pasta');               // ingen afgørelse: retternes egen vare, ikke et tilfældigt valg
  sag('Fusilli ELLER penne', ['pasta'], 'Pasta');                                         // stort/småt
  sag('Æbler, pærer eller blommer', ['Blommer'], 'blommer');                              // retten bruger en bestemt variant (æøå, stort/småt i ingrediens)
  sag('Kun én vare', ['pasta'], 'Kun én vare');                                           // ingen alternativer: uændret
  sag('Coop kyllingeover- eller underlår', ['kylling'], 'Kylling');                       // brudstykke: aldrig halvt ord
  sag('', [], '');                                                                        // tom tekst
  sag('Løg, hvidløg og porre eller skalotteløg', [], 'Løg');                              // uden ingredienser: første
  // Retter bag samme linje bruger hver sin variant: begge varer skal stå, ingen må forsvinde (fejlen fra forsøg 1)
  sag('Steff Houlberg pølser eller bacon', ['pølser', 'bacon i tern'], 'Steff Houlberg pølser og bacon');
  sag('Steff Houlberg pølser eller bacon', ['bacon i tern'], 'Steff Houlberg bacon'.replace('Steff Houlberg ', ''));
  sag('Dansk hakket kyllingekød eller stor hel kylling', ['hel kylling', 'hakket kylling'], 'Hel kylling og hakket kylling');  // to ingredienser, hver sin vare
  sag('Coop bacon i skiver eller i tern', ['bacon i tern'], 'Bacon i tern');             // rettens vare, ikke "skiver"
  sag('Coop hakket okse/grøn, hakket gris & kalv 4-7% eller hakket kylling 3-6%', ['hakket oksekød', 'hakket svinekød'], 'Coop hakket okse/grøn og hakket gris & kalv 4-7%', ['hakket_okse', 'hakket_gris'], { hakket_okse: [0], hakket_gris: [1], hakket_kylling: [2] });
  sag('Kyllingestrimler, -underlår eller hakket dansk kyllingekød 7-10%', ['kyllingelår', 'kyllingebryst'], 'Kyllingelår og kyllingebryst', ['kyllingelaar', 'kyllingebryst'], { kyllingebryst: [0], kyllingelaar: [1] });  // "-underlår" er et brudstykke
  // 3) hele indkøbslisten i alle butikker (familie 2+2): hver ingrediens bag en flervarelinje skal kunne genkendes i det viste navn
  const lin = kør(`(() => { const res = [];
    for (const bk of Object.keys(data.butikker)) {
      state = { ...structuredClone(TOM), voksne: 2, boern: 2, personer: 4, butikker: [bk], butik: bk, butikValgt: true }; nulstilSim();
      const k = simK(), akt = simAktive(k);
      state.valgte = akt.map(x => x.r.id); state.koebButikker = simPlan(k).S.slice(); state.mult = planMult(akt);
      for (const v of byggListe().tilbud) res.push({ bk, navn: v.tilbud.navn, ing: [...v.ingNavne], vises: tilbudsNavn(v) });
    } return res; })()`, 'liste');
  const ord = kør('variantOrd', 'o'), faelles = kør('variantFaelles', 'v');
  let nLin = 0, nFler = 0;
  for (const l of lin) {
    nLin++; tjek(l.navn, l.vises, `liste ${l.bk}`);
    if (!/\seller\s|,/i.test(l.navn) || l.ing.length < 2) continue;
    nFler++;
    const vo = ord(l.vises), lc = l.vises.toLowerCase();
    for (const ing of l.ing) if (!lc.includes(ing.toLowerCase()) && !ord(ing).some(w => vo.some(x => faelles(w, x)))) fejl.push(`liste ${l.bk}: "${l.vises}" dækker ikke ingrediensen "${ing}" (tilbud "${l.navn}")`);
  }
  if (fejl.length) { console.log('FEJL: en-vare-testen fandt ' + fejl.length + ' fejl:\n' + fejl.slice(0, 15).join('\n')); process.exit(1); }
  console.log(`BESTÅET: ${antal} tilbudsnavne i ${Object.keys(data.butikker).length} butikker giver aldrig " eller " (og ${nLin} listelinjer, ${nFler} med flere ingredienser, dækker alle deres ingredienser; 14 kantsager)`);
})().catch(e => { console.error('FEJL: ' + (e && e.stack || e)); process.exit(2); });
