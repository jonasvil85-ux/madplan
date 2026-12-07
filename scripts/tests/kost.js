// Test af kostvalg ("Uden svinekød", "Ingen kød eller fisk"). Køres af kontrol.py (node, uden browser, uden net).
// Indlæser sidens EGEN JavaScript som regression.js og tjekker, for 9 butikker x 3 husstande, at ingen vist ret bryder kostvalget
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
const ctx = vm.createContext(sb);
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
    const SVIN = /svin|gris|flæsk|bacon|skink|medister|pølse|frikadel|leverpostej|chorizo|salami|salsiccia|pancetta|prosciutto|ribben|ribs|gelatine|kassler|mørbrad|nakkefilet|hakket kød|hakket grise|hamburgerryg|ham /i;
    const KOED = /okse|kalv|(?<![a-zæøå])lam(?![a-zæøå])|lamme(?:kød|kølle|steg|kotelet|skank|fars|bov|rack)|kylling|kalkun|and |ande|berberiand|fasan|krondyr|kød|bøf|steak|steg|roastbeef|entrecote|osso|gullasch|medaljon|filet|fisk|laks|torsk|rødspætte|tun|sej|rejer|skaldyr|muslin|krabbe|hummer|ansjos|sild|makrel|bouillon|fond|worcester/i;
    const undtag = t => /pastinak|grøntsagsbouillon|grøntsagsfrikadel/i.test(t);
    const brud = (r, kost) => [r.navn, ...r.ingredienser.map(i => i.navn)].map(t => t.toLowerCase()).filter(t => !undtag(t) && (SVIN.test(t) || (kost === 'veg' && KOED.test(t))));
    const stil = (butikker, v, b, kost) => { state = { ...structuredClone(TOM), voksne: v, boern: b, personer: v + b, butikker, butik: butikker[0], butikValgt: true }; kostValg = kost; nulstilSim(); };
    const alle = Object.keys(data.butikker);
    let antalRetterTjekket = 0;
    // 1) 9 butikker x 3 husstande x 2 kostvalg (og alle butikker samlet): hverken puljen eller madplanen må indeholde en ret, der bryder kostvalget; ingen fejl ved få retter
    for (const kost of ['svin', 'veg']) for (const S of [...alle.map(k => [k]), alle]) for (const [v, b] of [[1, 0], [2, 2], [4, 3]]) {
      const navn = kost + ' ' + S.join('+') + ' ' + v + '+' + b;
      try {
        stil(S, v, b, kost);
        const p = pool(S), k = simK(), plan = simPlan(k);
        for (const r of p) { antalRetterTjekket++; const x = brud(r, kost); if (x.length) fejl.push(navn + ': pulje-ret "' + r.navn + '" bryder kostvalget (' + x.join(', ') + ')');
          // også varen, der kan komme på indkøbslisten (tilbuddets tekst), må passe (krondyr → "DELUXE Vildtsalami")
          for (const i of r.ingredienser) for (const id of (i.tilbud || [])) { const t = (tilbudTekst(id) || '').toLowerCase(); if (t && !undtag(t) && (SVIN.test(t) || (kost === 'veg' && KOED.test(t)))) fejl.push(navn + ': "' + r.navn + '" har tilbuddet "' + t.slice(0, 40) + '", som bryder kostvalget'); } }
        for (const x of plan) if (!p.includes(x.r) && !p.some(q => q.navn === x.r.navn)) fejl.push(navn + ': madplanens ret "' + x.r.navn + '" er ikke i den filtrerede pulje');
        if (plan.length !== Math.min(7, p.length)) fejl.push(navn + ': madplanen har ' + plan.length + ' retter, forventede ' + Math.min(7, p.length));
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
    const ok = [['svin', 'remoulade'], ['svin', 'mayonnaise'], ['svin', 'pesto'], ['svin', 'pastinakker'], ['svin', 'hakket oksekød'], ['svin', 'kyllingebrystfilet'], ['svin', 'laksefilet'], ['svin', 'æg'], ['veg', 'mayonnaise'], ['veg', 'remoulade'], ['veg', 'pesto'], ['veg', 'pastinakker'], ['veg', 'æg'], ['veg', 'feta'], ['veg', 'mozzarella'], ['veg', 'grøntsagsbouillon'], ['veg', 'tofu'], ['veg', 'kikærter'], ['veg', 'creme fraiche'], ['veg', 'alexandra kartofler'], ['veg', 'mandler'], ['veg', 'Änglamark havregryn'], ['veg', 'Lammefjordskartofler'], ['veg', 'lampe-olie'], ['veg', 'lambrusco'], ['veg', 'kødfri bouillon'], ['svin', 'Lammefjordskartofler'], ['svin', 'Änglamark pasta']];
    for (const [kost, ing] of ok) if (!kostPasser(R('Test', ing, 'løg'), kost)) fejl.push('"' + ing + '" fjernes ved ' + kost + ' ved en fejl');
    const skal = [['svin', 'bacon i tern'], ['svin', 'svinekoteletter'], ['svin', 'hakket grise- og kalvekød'], ['svin', 'medister'], ['svin', 'leverpostej'], ['svin', 'grillpølser'], ['svin', 'skinkeculotte'], ['svin', 'flæskesteg'], ['svin', 'nakkefilet'], ['svin', 'chorizo'], ['svin', 'salami'], ['svin', 'prosciutto'], ['svin', 'gelatine'], ['svin', 'frilandsgris'],
      ['veg', 'hakket oksekød'], ['veg', 'kyllingebryst'], ['veg', 'berberiand'], ['veg', 'hel and'], ['veg', 'laksefilet'], ['veg', 'tun i vand'], ['veg', 'rejer'], ['veg', 'torskefilet'], ['veg', 'bouillonterning'], ['veg', 'fiskebouillon eller hønsebouillon'], ['veg', 'ansjos'], ['veg', 'worcestershiresauce'], ['veg', 'bacon'], ['veg', 'oksefond'], ['veg', 'lam'], ['veg', 'hakket lam'], ['veg', 'Lammekølle'], ['veg', 'lammekød i tern'], ['veg', 'lammeskank'], ['veg', 'gelatin'], ['veg', 'ansjovis'], ['veg', 'bacon-bits'], ['veg', 'Worcestershire-sauce'], ['veg', 'fiskesauce'], ['veg', 'kødbouillon'], ['svin', 'bacon-bits'], ['svin', 'gelatin']];
    for (const [kost, ing] of skal) if (kostPasser(R('Test', ing, 'løg'), kost)) fejl.push('"' + ing + '" fjernes IKKE ved ' + kost);
    // 3b) ordlisten mod ALLE tilbudstekster (forsøg 6: "lam" ramte "Änglamark" og "Lammefjordskartofler"): at fjerne ord med "lam" i, som ikke er lammekød, må ikke ændre udfaldet
    { const lamKoed = w => /^(lam|lamme(kød|kølle|steg|kotelet|skank|fars|bov|rack))$/.test(w) || /^lamme(kød|kølle|steg|kotelet|skank|fars|bov|rack)/.test(w);
      let antalTekster = 0;
      for (const b of Object.values(data.butikker)) for (const [id, t] of Object.entries(b.tilbud || {})) { const tekst = ((t.navn || '') + ' ' + (t.beskrivelse || '')).replace(/-/g, ' ').toLowerCase(); antalTekster++;
        if (!/lam/.test(tekst)) continue;
        const uden = tekst.replace(/[a-zæøå]*lam[a-zæøå]*/g, w => lamKoed(w) ? w : '');
        for (const kost of ['svin', 'veg']) if (kostPasser(R('Test', tekst), kost) !== kostPasser(R('Test', uden), kost)) fejl.push('tilbuddet "' + tekst.slice(0, 60) + '" (' + id + ') rammes forkert af et ord med "lam" ved ' + kost); }
      info.push('Tilbudstekster tjekket mod ordlisten: ' + antalTekster); }
    if (!kostPasser(R('Pølseret', 'kartofler'), 'alt') || !kostPasser(R('X', 'bacon'), undefined) || !kostPasser(R('X', 'bacon'), 'ugyldig')) fejl.push('uden kostvalg (eller et ugyldigt) skal alt passere');
    if (kostPasser(R('Pølseret med kartofler', 'kartofler'), 'svin')) fejl.push('rettens navn tæller ikke med');
    // 4) ingen retter i puljen overhovedet: ingen undtagelse, og siden siger det ærligt
    { const gem = kostPasser; kostPasser = () => false; POOLHUKOMMELSE.clear();
      try { stil([alle[0]], 2, 2, 'veg'); const plan = simPlan(simK()); if (plan.length !== 0) fejl.push('tom pulje gav ' + plan.length + ' retter'); const h = kostHtml(plan); if (!/Ingen retter hos/.test(h) || !/Fjern kostvalg/.test(h)) fejl.push('tom pulje: ærlig besked mangler'); simuleringHtml(); }
      catch (e) { fejl.push('tom pulje: undtagelse ' + String(e && e.stack || e).slice(0, 300)); }
      finally { kostPasser = gem; POOLHUKOMMELSE.clear(); nulstilSim(); } }
    // 5) besked ved under 5 retter og ingen besked ved nok retter
    stil(['bilka'], 2, 2, 'veg'); { const h = kostHtml(simPlan(simK())); if (!/Kun \\d+ retter hos/.test(h) || !/Fjern kostvalg/.test(h) || !/Prøv en anden butik/.test(h)) fejl.push('besked ved få retter mangler: ' + h.slice(0, 200)); if (!/Ret</.test(h)) fejl.push('"Ret"-knappen mangler'); }
    stil(['lidl'], 2, 2, 'veg'); { const h = kostHtml(simPlan(simK())); if (/kost-mangel/.test(h)) fejl.push('besked vises, selv om der er nok retter'); if (!/Ingen kød eller fisk/.test(h)) fejl.push('statuslinjen mangler'); }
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
    for (const [lokalt, sky] of [['svin', 'veg'], ['veg', 'svin'], ['alt', 'veg'], ['svin', 'alt']]) { stil(['lidl'], 2, 2, lokalt); anvendHusstand({ voksne: 2, boern: 2, butikker: ['lidl'], kost: sky }); if (kostValg !== lokalt) fejl.push('husstand med kost "' + sky + '" ændrede det lokale valg "' + lokalt + '" til "' + kostValg + '"'); }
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
    // 7) vegetarretter pr. butik (butikkens EGNE retter, optalt med kostvalgets ordliste): en kødfri uge kræver mindst 12 – advarsel, ikke fejl
    const advar = alle.map(k => [k, data.butikker[k].retter.filter(r => kostPasser(r, 'veg')).length]).filter(([, n]) => n < 12).map(([k, n]) => 'ADVARSEL: ' + k + ': kun ' + n + ' egne retter passer til "Ingen kød eller fisk" (mål: mindst 12, så en kødfri uge kan laves)');
    return { fejl, info, antalRetterTjekket, advar };
  })()`, 'regn');
  // statiske tjek af siden: kostvalget ligger kun i sin egen nøgle
  { const m = html.match(/function gemHusstand[\s\S]*?\n\}/); if (!m || /kost/.test(m[0])) ud.fejl.push('gemHusstand nævner kostvalget'); }
  { const m = html.match(/function anvendHusstand[\s\S]*?\n\}/); if (!m || /kost/.test(m[0])) ud.fejl.push('anvendHusstand rører kostvalget'); }
  { const m = html.match(/async function start\(\)[\s\S]*?\n\}/); if (m && /kost/i.test(m[0])) ud.fejl.push('start() rører kostvalget'); }
  if (/state\.kost|kost: *s\.kost|kost: *kostValg/.test(html)) ud.fejl.push('kostvalget ligger i state eller en husstand');
  // 8) ALLE ingrediensnavne i retter.json og opskrifter.json mod en uafhængig liste over kendte kødvarer (forsøg 5: pepperoni slap igennem, fordi kun tilbuddets tekst tilfældigvis fangede den)
  { const KENDT_SVIN = ['svinekød', 'grisekød', 'flæsk', 'bacon', 'skinke', 'parmaskinke', 'serrano', 'prosciutto', 'medister', 'pølse', 'frikadelle', 'leverpostej', 'spegepølse', 'chorizo', 'salami', 'pepperoni', 'gyros', 'salsiccia', 'pancetta', 'mortadella', 'kassler', 'hamburgerryg', 'ribben', 'spareribs', 'nakkekotelet', 'mørbrad', 'gelatine', 'nduja'];
    const KENDT_KOED = ['hakket oksekød', 'oksefilet', 'kalvekød', 'lammekølle', 'kyllingebryst', 'kalkunbryst', 'and', 'andebryst', 'fasan', 'krondyr', 'hjortebøf', 'bøf', 'entrecote', 'roastbeef', 'kebab', 'laksefilet', 'torskefilet', 'rødspætte', 'tun i vand', 'sej', 'rejer', 'scampi', 'kammuslinger', 'muslinger', 'krabbe', 'hummer', 'ansjos', 'sild', 'makrel', 'fiskefrikadeller', 'blæksprutte', 'bouillonterning', 'oksefond', 'worcestershiresauce'];
    const R2 = n => ({ navn: 'Test', ingredienser: [{ navn: n }, { navn: 'løg' }] });
    for (const n of KENDT_SVIN) { if (sb.kostPasser(R2(n), 'svin')) ud.fejl.push('kendt svinekødsvare "' + n + '" fanges ikke ved "Uden svinekød"'); if (sb.kostPasser(R2(n), 'veg')) ud.fejl.push('kendt svinekødsvare "' + n + '" fanges ikke ved "Ingen kød eller fisk"'); }
    for (const n of KENDT_KOED) if (sb.kostPasser(R2(n), 'veg')) ud.fejl.push('kendt kød/fisk-vare "' + n + '" fanges ikke ved "Ingen kød eller fisk"');
    const re = l => new RegExp(l.map(w => w === 'and' || w === 'sej' ? '(?<![a-zæøå])' + w + '(?![a-zæøå])' : w).join('|'), 'i');
    const reS = re(KENDT_SVIN), reK = re(KENDT_KOED.concat(KENDT_SVIN));
    const levende = [];
    for (const fil of ['retter.json', 'opskrifter.json']) { const sti = path.join(rod, fil); if (!fs.existsSync(sti)) continue; const j = JSON.parse(fs.readFileSync(sti, 'utf8'));
      const lister = fil === 'retter.json' ? Object.values(j.butikker || {}).flatMap(b => b.retter || []) : (j.opskrifter || []);
      for (const r of lister) for (const i of (r.ingredienser || [])) levende.push([r.navn, typeof i === 'string' ? i : (i.navn || '')]); }
    const set = new Set(); let antal = 0;
    for (const [rn, n] of levende) { const t = n.toLowerCase(); if (!t || set.has(t)) continue; set.add(t); antal++;
      if (/pastinak|grøntsagsbouillon|grøntsagsfrikadel|grøntsagsfond|vegetar|svampebouillon/.test(t)) continue;
      if (reS.test(t) && sb.kostPasser(R2(n), 'svin')) ud.fejl.push('ingrediensen "' + n + '" (i "' + rn + '") er en kendt svinekødsvare, men fanges ikke ved "Uden svinekød"');
      if (reK.test(t) && sb.kostPasser(R2(n), 'veg')) ud.fejl.push('ingrediensen "' + n + '" (i "' + rn + '") er en kendt kød/fisk-vare, men fanges ikke ved "Ingen kød eller fisk"'); }
    console.log('Kendt-kødvare-test: ' + KENDT_SVIN.length + ' svine- og ' + KENDT_KOED.length + ' kød/fisk-ord, ' + antal + ' forskellige ingrediensnavne i retter.json og opskrifter.json.'); }
  for (const l of ud.info) console.log('  ' + l);
  for (const l of ud.advar) console.log(l);
  console.log('Tjekkede ' + ud.antalRetterTjekket + ' retter i puljerne (uafhængig kontrolliste).');
  if (ud.fejl.length) { for (const f of ud.fejl.slice(0, 40)) console.log('FEJL: ' + f); console.log('KOST: FEJL (' + ud.fejl.length + ')'); process.exit(1); }
  console.log('KOST: BESTÅET');
})().catch(e => { console.error('FEJL: ' + (e && e.stack || e)); process.exit(2); });
