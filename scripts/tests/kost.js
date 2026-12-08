// Test af kostvalget "Uden svinekød". Køres af kontrol.py (node, uden browser, uden net).
// Indlæser sidens EGEN JavaScript som regression.js og tjekker, for 9 butikker + alle butikspar x 3 husstande, at ingen vist ret bryder kostvalget
// (efter en UAFHÆNGIG og bredere kontrolliste end selve filteret), at ordlisterne ikke rammer fejl, og at siden aldrig går i stykker ved få retter.
// Brug: node regression.js <rodmappe> [fixturmappe]  -> skriver resultatet som JSON på stdout.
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
    const fejl = [], info = [];
    // Uafhængig, BREDERE kontrolliste (ikke den samme som filterets): rene delstrenge, kun med få kendte undtagelser
    const SVIN = /svin|gris|flæsk|bacon|skink|medister|pølse|frikadel|leverpostej|chorizo|salami|salsiccia|pancetta|prosciutto|ribben|ribs|gelatin|kassler|kasseler|(?<![a-zæøå])mørbrad|(?<![a-zæøå])nakke|(?<![a-zæøå])kotelet|kamsteg|hakket kød|hakket grise|hamburgerryg|pork|pepperoni|gyros|serrano|(?<![a-zæøå])ham(?![a-zæøå])/i;
    const undtag = t => /pastinak|grøntsagsfrikadel/i.test(t);
    const brud = (r, kost) => [r.navn, ...r.ingredienser.map(i => i.navn)].map(t => t.toLowerCase().replace(/-/g, ' ')).filter(t => !undtag(t) && SVIN.test(t));
    const stil = (butikker, v, b, kost) => { state = { ...structuredClone(TOM), voksne: v, boern: b, personer: v + b, butikker, butik: butikker[0], butikValgt: true }; kostValg = kost; nulstilSim(); };
    const alle = Object.keys(data.butikker);
    let antalRetterTjekket = 0;
    // 1) 9 butikker x 3 husstande, alle 36 butikspar og alle butikker samlet: hverken puljen eller madplanen må indeholde en ret, der bryder kostvalget; ingen fejl ved få retter
    const par = []; for (let i = 0; i < alle.length; i++) for (let j = i + 1; j < alle.length; j++) par.push([alle[i], alle[j]]);
    for (const kost of ['svin']) for (const S of [...alle.map(k => [k]), ...par, alle]) for (const [v, b] of (S.length === 2 ? [[2, 2]] : [[1, 0], [2, 2], [4, 3]])) {
      const navn = kost + ' ' + S.join('+') + ' ' + v + '+' + b;
      try {
        stil(S, v, b, kost);
        const p = pool(S), k = simK(), plan = simPlan(k);
        for (const r of p) { antalRetterTjekket++; const x = brud(r, kost); if (x.length) fejl.push(navn + ': pulje-ret "' + r.navn + '" bryder kostvalget (' + x.join(', ') + ')');
          // også varen, der kan komme på indkøbslisten (tilbuddets tekst), må passe (krondyr → "DELUXE Vildtsalami")
          for (const i of r.ingredienser) for (const id of (i.tilbud || [])) { const t = (tilbudTekst(id) || '').toLowerCase().replace(/-/g, ' '); if (t && !undtag(t) && SVIN.test(t)) fejl.push(navn + ': "' + r.navn + '" har tilbuddet "' + t.slice(0, 40) + '", som bryder kostvalget'); } }
        for (const x of plan) { const y = brud(x.r, kost); if (y.length || !kostRet(x.r, kost)) { const tt = (x.r.ingredienser || []).flatMap(i => (i.tilbud || []).map(id => id + ':' + (tilbudTekst(id) || '?').slice(0, 70))).filter(t => KOST_RE_SVIN.test(t.toLowerCase())); fejl.push(navn + ': madplanens ret "' + x.r.navn + '" bryder kostvalget (' + y.join(', ') + ') ' + tt.join(' / ')); } }  // hver ret i madplanen (også for et par, hvor planen kan være bygget til én af butikkerne)
        if (plan.length !== Math.min(7, p.length)) fejl.push(navn + ': madplanen har ' + plan.length + ' retter, forventede ' + Math.min(7, p.length));
        if (plan.length < 7 || p.length < 7) fejl.push(navn + ': under 7 retter (plan ' + plan.length + ', pulje ' + p.length + ') – et par/en butik uden nok retter skal siges ærligt, og her er der masser af svinefri retter');
        { const h = kostHtml(plan); if (plan.length < 5 && !/kost-mangel/.test(h)) fejl.push(navn + ': planen har kun ' + plan.length + ' retter, men siden siger det ikke'); }
        if (S.length === 1 && v === 2 && b === 2) info.push(kost + ' ' + S[0] + ': pulje ' + p.length + ', madplan ' + plan.length + ' dage');
        // Byt må aldrig give en ret, der bryder kostvalget (eller hænge/kaste)
        if (plan.length) { simByt(k, 0); for (const x of simPlan(k)) if (brud(x.r, kost).length) fejl.push(navn + ': Byt gav "' + x.r.navn + '", som bryder kostvalget'); }
        kostHtml(plan);
      } catch (e) { fejl.push(navn + ': undtagelse ' + String(e && e.stack || e).slice(0, 200)); }
    }
    // 2) "Alt" er uændret: 7 retter overalt, og pulje = pulje uden kostvalg
    for (const k of alle) { stil([k], 2, 2, 'alt'); if (simPlan(simK()).length !== 7) fejl.push('alt ' + k + ': ikke 7 retter'); }
    // 3) ordlisterne: det, der IKKE må fjernes, og det, der SKAL fjernes
    const R = (navn, ...ings) => ({ navn, ingredienser: ings.map(n => ({ navn: n })) });
    const ok = [['svin', 'remoulade'], ['svin', 'mayonnaise'], ['svin', 'pesto'], ['svin', 'pastinakker'], ['svin', 'hakket oksekød'], ['svin', 'kyllingebrystfilet'], ['svin', 'laksefilet'], ['svin', 'æg'], ['svin', 'Lammefjordskartofler'], ['svin', 'Änglamark pasta'], ['svin', 'stegte gulerødder'], ['svin', 'gulerødder kan spises rå, stegte, kogte og dampede'], ['svin', 'hamburgerbrød'], ['svin', 'hamburger af oksekød'], ['svin', 'kamille te'], ['svin', 'grissini'], ['svin', 'kyllingebryst med grøntsager'], ['svin', 'oksemørbrad'], ['svin', 'lammekølle'], ['svin', 'bouillon'], ['svin', 'hønsebouillon'], ['svin', 'fiskefilet'], ['svin', 'hjertesalat'], ['svin', 'feta'], ['svin', 'tofu']];
    for (const [kost, ing] of ok) if (!kostPasser(R('Test', ing, 'løg'), kost)) fejl.push('"' + ing + '" fjernes ved ' + kost + ' ved en fejl');
    const skal = [['svin', 'bacon i tern'], ['svin', 'svinekoteletter'], ['svin', 'hakket grise- og kalvekød'], ['svin', 'medister'], ['svin', 'leverpostej'], ['svin', 'grillpølser'], ['svin', 'skinkeculotte'], ['svin', 'flæskesteg'], ['svin', 'nakkefilet'], ['svin', 'chorizo'], ['svin', 'salami'], ['svin', 'prosciutto'], ['svin', 'gelatine'], ['svin', 'frilandsgris'], ['svin', 'bacon-bits'], ['svin', 'gelatin'],
      // forsøg 7: de kendte svinevarer, der skal fanges UDEN at tilbudsteksten nævner gris
      ['svin', 'pulled pork'], ['svin', 'spareribs'], ['svin', 'ribbensteg'], ['svin', 'hamburgerryg'], ['svin', 'kassler'], ['svin', 'kasseler'], ['svin', 'pepperoni'], ['svin', 'gyros'], ['svin', 'serrano'], ['svin', 'parmaskinke'], ['svin', 'skinke'], ['svin', 'ham'], ['svin', 'kam'], ['svin', 'kamsteg'], ['svin', 'nakkekotelet'], ['svin', 'mørbrad'], ['svin', 'koteletter'], ['svin', 'guanciale'], ['svin', 'smult'], ['svin', 'speck'], ['svin', 'bratwurst'], ['svin', 'frankfurter'], ['svin', 'kabanos'], ['svin', 'hakket kød'], ['svin', 'Hakket gris & kalv'], ['svin', 'Pork chops'], ['svin', 'æbleflæsk']];
    for (const [kost, ing] of skal) if (kostPasser(R('Test', ing, 'løg'), kost)) fejl.push('"' + ing + '" fjernes IKKE ved ' + kost);
    // 3b) hele ordlisten mod ALLE tekster i live-data (tilbud, retnavne, ingrediensnavne i butikkernes retter og opskrifter): hvert ord, der rammes, skal være en kendt svinevare
    //     (forsøg 6: "steg" ramte et gulerodstilbud, "lam" ramte Änglamark). Et nyt, ukendt træfordord er en ADVARSEL med ordet, så en ny falsk positiv ses med det samme.
    { const KENDT = /svin|gris|flæsk|bacon|skink|medister|pølse|frikadel|leverpostej|chorizo|salami|salsiccia|pancetta|prosciutto|ribben|ribs|gelatin|kassler|hamburgerryg|pork|pepperoni|gyros|serrano|mørbrad|koteletter|kotelet|nakke|kamsteg|kamkotelet|hakket kød/i;
      const tekster = [];
      for (const b of Object.values(data.butikker)) { for (const t of Object.values(b.tilbud || {})) tekster.push(((t.navn || '') + ' ' + (t.beskrivelse || '')).toLowerCase().replace(/-/g, ' ')); for (const r of b.retter || []) { tekster.push(r.navn.toLowerCase()); for (const i of r.ingredienser || []) tekster.push((i.navn || '').toLowerCase().replace(/-/g, ' ')); } }
      for (const r of (OPSKR.opskrifter || [])) { tekster.push(r.navn.toLowerCase()); for (const i of r.ingredienser || []) tekster.push((typeof i === 'string' ? i : i.navn || '').toLowerCase().replace(/-/g, ' ')); }
      const g = new RegExp(KOST_RE_SVIN.source, 'gi'), ukendt = new Set(), rammer = new Set();
      for (const t of tekster) for (const w of t.split(/[^a-zæøåäö]+/)) { if (!w) continue; g.lastIndex = 0; if (g.test(w)) { rammer.add(w); if (!KENDT.test(w)) ukendt.add(w); } }
      for (const m of tekster.join(' | ').matchAll(/hakket kød|pulled pork/g)) rammer.add(m[0]);
      if (ukendt.size) fejl.push('ordlisten rammer ord, der ikke er kendt svinekød: ' + [...ukendt].join(', '));
      info.push('Tekster tjekket mod ordlisten: ' + tekster.length + ' (' + rammer.size + ' forskellige ord ramt)'); }
    // 3c) rød-hold på tilbuddets tekst: rema-17 (pulled pork) skal holdes ude, selv om tilbudsteksten ikke nævner gris
    { const r17 = Object.values(data.butikker).flatMap(b => b.retter).find(r => /pulled pork/i.test(r.navn));
      if (r17) { if (kostPasser(r17, 'svin', id => 'Kød i pakke')) fejl.push('"' + r17.navn + '" kommer igennem, når tilbudsteksten ikke nævner gris (ingrediensen "pulled pork" fanges ikke)'); } }
    // 3d) et tilbud med "stegte" i teksten er ikke svinekød (forsøg 6: MENY's gulerodstilbud)
    if (!kostPasser(R('Gulerodssuppe', 'gulerødder'), 'svin', () => 'AARSTIDERNE gulerødder kan spises rå, stegte, kogte og dampede')) fejl.push('et gulerodstilbud med "stegte" i teksten rammes forkert');
    if (!kostPasser(R('Pølseret', 'kartofler'), 'alt') || !kostPasser(R('X', 'bacon'), undefined) || !kostPasser(R('X', 'bacon'), 'ugyldig')) fejl.push('uden kostvalg (eller et ugyldigt) skal alt passere');
    if (kostPasser(R('Pølseret med kartofler', 'kartofler'), 'svin')) fejl.push('rettens navn tæller ikke med');
    // 4) ingen retter i puljen overhovedet: ingen undtagelse, og siden siger det ærligt
    { const gem = kostPasser; kostPasser = () => false; POOLHUKOMMELSE.clear();
      try { stil([alle[0]], 2, 2, 'svin'); const plan = simPlan(simK()); if (plan.length !== 0) fejl.push('tom pulje gav ' + plan.length + ' retter'); const h = kostHtml(plan); if (!/Ingen retter hos/.test(h) || !/Fjern kostvalg/.test(h)) fejl.push('tom pulje: ærlig besked mangler'); simuleringHtml(); }
      catch (e) { fejl.push('tom pulje: undtagelse ' + String(e && e.stack || e).slice(0, 300)); }
      finally { kostPasser = gem; POOLHUKOMMELSE.clear(); nulstilSim(); } }
    // 5) besked ved under 5 retter og ingen besked ved nok retter
    // kun få retter passer (kunstigt: kun de tre første retter i puljen uden kostvalg): ærlig besked, og planen fyldes ikke op med retter, der bryder kostvalget
    { stil(['lidl'], 2, 2, 'alt'); const tre = new Set(pool(['lidl']).slice(0, 3).map(r => r.navn)); const gem = kostPasser; kostPasser = (r, k) => k !== 'svin' || tre.has(r.navn); POOLHUKOMMELSE.clear();
      try { stil(['lidl'], 2, 2, 'svin'); const plan = simPlan(simK()); if (plan.length !== 3) fejl.push('med 3 passende retter blev planen på ' + plan.length); const h = kostHtml(plan); if (!/Kun 3 retter hos/.test(h) || !/Fjern kostvalg/.test(h) || !/Prøv en anden butik/.test(h)) fejl.push('besked ved få retter mangler: ' + h.slice(0, 200)); if (!/Ret</.test(h)) fejl.push('"Ret"-knappen mangler');
        // planen er kortere end puljen (to butikker): beskeden bygger på planen
        const h2 = kostHtml(new Array(2).fill(plan[0])); if (!/Kun 2 retter/.test(h2)) fejl.push('beskeden tæller puljen, ikke planen: ' + h2.slice(0, 120)); }
      finally { kostPasser = gem; POOLHUKOMMELSE.clear(); nulstilSim(); } }
    stil(['lidl'], 2, 2, 'svin'); { const h = kostHtml(simPlan(simK())); if (/kost-mangel/.test(h)) fejl.push('besked vises, selv om der er nok retter'); if (!/Uden svinekød/.test(h)) fejl.push('statuslinjen mangler'); }
    // 5b) "Sammenlign butikker" aldrig "billigst" for en butik med færre retter end de andre, og aldrig 0 kr uden forklaring
    { stil(['lidl'], 2, 2, 'svin'); const gemS = simStandard, gemP = simPris;
      SAMM.pris = { lidl: { ialt: 100, tilbud: 0, spar: 0 }, netto: { ialt: 0, tilbud: 0, spar: 0 }, bilka: { ialt: 90, tilbud: 0, spar: 0 } }; SAMM.fejl = {}; SAMM.faerdig = true;
      const antalFor = { lidl: 7, netto: 0, bilka: 1 }; simStandard = k => new Array(antalFor[String(k).split('|')[0]] ?? 7).fill({});
      try { const rLidl = sammRaekke('lidl', 0), rNetto = sammRaekke('netto', 1), rBilka = sammRaekke('bilka', 2);
        if (!/samm-billigst/.test(rLidl)) fejl.push('sammenlign: butikken med flest retter er ikke "billigst"');
        if (/samm-billigst/.test(rNetto) || /samm-billigst/.test(rBilka)) fejl.push('sammenlign: en butik med færre retter er "billigst"');
        if (!/Kun 1 ret/.test(rBilka)) fejl.push('sammenlign: "Kun 1 ret" mangler ved en butik med én ret'); if (!/Ingen retter/.test(rNetto)) fejl.push('sammenlign: "Ingen retter" mangler ved en butik uden retter'); if (/>0 kr|0 kr</.test(rNetto)) fejl.push('sammenlign: "0 kr" vises for en butik uden retter');
        if (sammOrden()[0] !== 'lidl') fejl.push('sammenlign: butikken med færre retter står før en butik med alle retter'); }
      finally { simStandard = gemS; simPris = gemP; SAMM.pris = {}; SAMM.fejl = {}; SAMM.faerdig = false; } }
    stil(['lidl'], 2, 2, 'alt'); if (kostHtml([]) !== '' ) fejl.push('uden kostvalg skal der ikke være en statuslinje');
    // 6) gemning: valget ligger i sin egen lokale nøgle (madplan-kost), aldrig i state eller husstanden; en ugyldig værdi bliver til Alt
    stil(['lidl'], 2, 2, 'alt'); saetKost('svin'); gemHusstand(true);
    if (localStorage.getItem(KOST_GEM) !== 'svin') fejl.push('kostvalget gemmes ikke i sin egen nøgle');
    if (KOST_GEM !== 'madplan-kost') fejl.push('nøglen skal hedde madplan-kost');
    { const gemt = JSON.parse(localStorage.getItem(HUSSTAND_GEM)); if ('kost' in gemt) fejl.push('kostvalget ligger i den gemte husstand'); }
    if ('kost' in state || 'kost' in husstand(state)) fejl.push('kostvalget ligger i state eller husstand()');
    kostValg = 'alt'; if (laesKost() !== 'svin') fejl.push('kostvalget gendannes ikke fra madplan-kost');
    for (const ugyldig of [null, '', 'vegan', '7', '{}']) { if (ugyldig === null) localStorage.removeItem(KOST_GEM); else localStorage.setItem(KOST_GEM, ugyldig); if (laesKost() !== 'alt') fejl.push('ugyldig værdi ' + JSON.stringify(ugyldig) + ' blev ikke til Alt'); }
    localStorage.removeItem(KOST_GEM);
    // 6a) tilbuddet tæller: en ret, hvis tilbud er en salami, fjernes ved "Uden svinekød"
    { const tt = id => ({ T1: 'DELUXE Vildtsalami', T2: 'Økologiske gulerødder' })[id]; const Rt = id => ({ navn: 'Krondyrgryde', ingredienser: [{ navn: 'krondyrkød i tern', tilbud: [id] }] });
      if (kostPasser(Rt('T1'), 'svin', tt)) fejl.push('tilbuddet "Vildtsalami" fjernes ikke ved svin'); if (!kostPasser(Rt('T2'), 'svin', tt)) fejl.push('et uskyldigt tilbud fjernes ved en fejl'); }
    // 6a2) en husstand med kost (hentet fra Supabase eller en gammel version) rører aldrig det lokale kostvalg, i begge retninger
    for (const [lokalt, sky] of [['svin', 'veg'], ['alt', 'veg'], ['alt', 'svin'], ['svin', 'alt']]) { stil(['lidl'], 2, 2, lokalt); anvendHusstand({ voksne: 2, boern: 2, butikker: ['lidl'], kost: sky }); if (kostValg !== lokalt) fejl.push('husstand med kost "' + sky + '" ændrede det lokale valg "' + lokalt + '" til "' + kostValg + '"'); }
    // 6b) blokeret lager: valget virker i denne session (ingen undtagelse)
    { stil(['lidl'], 2, 2, 'alt'); const gem = localStorage.setItem; localStorage.setItem = () => { throw new Error('blocked'); };
      try { saetKost('svin'); if (kostValg !== 'svin') fejl.push('kostvalget virker ikke, når lageret er blokeret'); } catch (e) { fejl.push('blokeret lager giver undtagelse: ' + e.message); } finally { localStorage.setItem = gem; } }
    // 6c) skyen: gemSky må aldrig sende kostvalget til Supabase, og en sky-kilde må aldrig overskrive det lokale kostvalg
    { stil(['lidl'], 2, 2, 'alt'); const lidlRet = data.butikker.lidl.retter.slice(0, 3).map(r => r.id); state.valgte = lidlRet; kostValg = 'svin';
      const sendt = []; bruger = { id: 'u1' };
      sb = { from: () => ({ upsert: async o => { sendt.push(JSON.stringify(o)); return { error: null }; } }) };
      // gemSky skal kunne nås uden kald til skyTekst/DOM-fejl
      let ok = true; try { await gemSky(); } catch (e) { ok = false; fejl.push('gemSky kastede: ' + e.message); }
      if (ok && !sendt.length) fejl.push('gemSky sendte intet (testen kunne ikke prøve skyen)');
      for (const j of sendt) if (/"kost"|svin/.test(j.replace(/"navn":"[^"]*"/g, ''))) fejl.push('gemSky sender kostvalget til Supabase: ' + j.slice(0, 160));
      if (kostValg !== 'svin') fejl.push('gemSky ændrede det lokale kostvalg');
      // en gammel skyrække med kost ('veg') må ikke slå igennem: gendan() rører ikke kostvalget
      const kilde = { state: { ...state, kost: 'veg' }, valgteNavne: valgteNavne(), genereret: data.genereret };
      gendan(kilde); if (kostValg !== 'svin') fejl.push('gendan fra skyen ændrede det lokale kostvalg');
      sb = null; bruger = null; }
    return { fejl, info, antalRetterTjekket, advar: [] };
  })()`, 'regn');
  // statiske tjek af siden: kostvalget ligger kun i sin egen nøgle
  { const m = html.match(/function gemHusstand[\s\S]*?\n\}/); if (!m || /kost/.test(m[0])) ud.fejl.push('gemHusstand nævner kostvalget'); }
  { const m = html.match(/function anvendHusstand[\s\S]*?\n\}/); if (!m || /kost/.test(m[0])) ud.fejl.push('anvendHusstand rører kostvalget'); }
  { const m = html.match(/async function start\(\)[\s\S]*?\n\}/); if (m && /kost/i.test(m[0])) ud.fejl.push('start() rører kostvalget'); }
  if (/state\.kost|kost: *s\.kost|kost: *kostValg/.test(html)) ud.fejl.push('kostvalget ligger i state eller en husstand');
  // 8) ALLE ingrediensnavne i retter.json og opskrifter.json mod en uafhængig liste over kendte kødvarer (forsøg 5: pepperoni slap igennem, fordi kun tilbuddets tekst tilfældigvis fangede den)
  { const KENDT_SVIN = ['svinekød', 'grisekød', 'flæsk', 'bacon', 'skinke', 'parmaskinke', 'serrano', 'prosciutto', 'medister', 'pølse', 'frikadelle', 'leverpostej', 'spegepølse', 'chorizo', 'salami', 'pepperoni', 'gyros', 'salsiccia', 'pancetta', 'mortadella', 'kassler', 'hamburgerryg', 'ribben', 'spareribs', 'nakkekotelet', 'mørbrad', 'gelatine', 'nduja'];
    const R2 = n => ({ navn: 'Test', ingredienser: [{ navn: n }, { navn: 'løg' }] });
    for (const n of KENDT_SVIN) { if (sb.kostPasser(R2(n), 'svin')) ud.fejl.push('kendt svinekødsvare "' + n + '" fanges ikke ved "Uden svinekød"'); }
    const reS = new RegExp(KENDT_SVIN.join('|'), 'i');
    const levende = [];
    for (const fil of ['retter.json', 'opskrifter.json']) { const sti = path.join(rod, fil); if (!fs.existsSync(sti)) continue; const j = JSON.parse(fs.readFileSync(sti, 'utf8'));
      const lister = fil === 'retter.json' ? Object.values(j.butikker || {}).flatMap(b => b.retter || []) : (j.opskrifter || []);
      for (const r of lister) for (const i of (r.ingredienser || [])) levende.push([r.navn, typeof i === 'string' ? i : (i.navn || '')]); }
    const set = new Set(); let antal = 0;
    for (const [rn, n] of levende) { const t = n.toLowerCase(); if (!t || set.has(t)) continue; set.add(t); antal++;
      if (/pastinak|grøntsagsbouillon|grøntsagsfrikadel|grøntsagsfond|vegetar|svampebouillon/.test(t)) continue;
      if (reS.test(t) && sb.kostPasser(R2(n), 'svin')) ud.fejl.push('ingrediensen "' + n + '" (i "' + rn + '") er en kendt svinekødsvare, men fanges ikke ved "Uden svinekød"');
      }
    console.log('Kendt-kødvare-test: ' + KENDT_SVIN.length + ' svineord, ' + antal + ' forskellige ingrediensnavne i retter.json og opskrifter.json.'); }
  for (const l of ud.info) console.log('  ' + l);
  for (const l of ud.advar) console.log(l);
  console.log('Tjekkede ' + ud.antalRetterTjekket + ' retter i puljerne (uafhængig kontrolliste).');
  if (ud.fejl.length) { for (const f of ud.fejl.slice(0, 40)) console.log('FEJL: ' + f); console.log('KOST: FEJL (' + ud.fejl.length + ')'); process.exit(1); }
  console.log('KOST: BESTÅET');
})().catch(e => { console.error('FEJL: ' + (e && e.stack || e)); process.exit(2); });
