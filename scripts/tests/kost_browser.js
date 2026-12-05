// Browsertest af kostvalget ("Dine valg" > Kost) i index.html i Chromium (node-Playwright) mod en LOKAL kopi af repoet.
// Kør:  node scripts/tests/kost_browser.js [rodmappe]
// Afslutter med 0 (bestået), 1 (fejl) eller 3 (Playwright/Chromium findes ikke her: testen er IKKE kørt).
const http = require('http'), fs = require('fs'), path = require('path');
const ROD = path.resolve(process.argv[2] || path.join(__dirname, '..', '..'));
let chromium;
try { ({ chromium } = require('playwright')); } catch (e) { console.error('IKKE KØRT: Playwright findes ikke i node'); process.exit(3); }
const TYPER = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json', '.css': 'text/css', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml' };
const srv = http.createServer((q, s) => {
  let p = decodeURIComponent(q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
  const f = path.join(ROD, p);
  if (!f.startsWith(ROD) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { s.writeHead(404); return s.end(); }
  s.writeHead(200, { 'Content-Type': TYPER[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(s);
});
const fejl = [], jsFejl = [];
const t = (ok, tekst) => { if (!ok) fejl.push(tekst); };
(async () => {
  await new Promise(r => srv.listen(0, '127.0.0.1', r));
  const U = `http://127.0.0.1:${srv.address().port}/`;
  let b;
  try {
    for (const o of [{}, ...(process.env.PW_CHROMIUM ? [{ executablePath: process.env.PW_CHROMIUM }] : []), { executablePath: '/opt/pw-browsers/chromium' }]) { try { b = await chromium.launch(o); break; } catch (e) { /* prøv næste */ } }
    if (!b) { console.error('IKKE KØRT: Chromium kunne ikke startes'); process.exitCode = 3; return; }
    const ny = async (bredde = 390) => {
      const c = await b.newContext({ viewport: { width: bredde, height: 844 }, serviceWorkers: 'block' });
      const p = await c.newPage();
      p.on('pageerror', e => jsFejl.push(String(e).slice(0, 200)));
      await p.route('**/*', r => r.request().url().startsWith(U) ? r.continue() : r.abort());
      await p.addInitScript(() => { try { localStorage.setItem('madplan-intro', '1'); } catch (e) { /* blokeret */ } });  // rundvisningen er set
      return p;
    };
    const klar = p => p.waitForFunction("typeof data!=='undefined'&&data&&data.butikker&&typeof render==='function'", null, { timeout: 60000 });
    const vaelg = async (p, k) => { await p.evaluate(k => { state.trin = 'butik'; state.butikker = [k]; state.butik = k; state.butikValgt = true; render(); }, k); await p.waitForTimeout(1500); };
    const aabn = async p => { if (!(await p.$('.kost-valg'))) await p.click('.hl-chip'); await p.waitForSelector('.kost-valg'); };
    // Butikkerne vælges ud fra de LIVE data: den med flest og den med færrest kødfri retter (testen må ikke hænge på et bestemt tal)
    const poolStr = async () => { const p = await ny(); await p.goto(U); await klar(p); const r = await p.evaluate(() => Object.keys(data.butikker).map(k => { kostValg = 'veg'; return [k, pool([k]).length, data.butikker[k].navn]; }).sort((a, b) => a[1] - b[1])); await p.context().close(); return r; };
    const PS = await poolStr(), FA = PS[0], MANGE = PS[PS.length - 1];
    t(MANGE[1] >= 7, 'ingen butik har 7 kødfri retter (flest: ' + MANGE + ')');
    const hs = p => p.evaluate(() => document.documentElement.scrollWidth > innerWidth);
    const kortNavne = p => p.$$eval('#sim-plads .dag-ret', es => es.map(e => e.childNodes[0].textContent.trim()));
    for (const bredde of [390, 360]) {
      const hv = bredde + ' px: ';
      // (1) Lidl: nok retter til begge valg
      let p = await ny(bredde); await p.goto(U); await klar(p); await vaelg(p, MANGE[0]);
      t(!(await p.$('.kost-linje')), hv + 'uden kostvalg findes der en statuslinje');
      t(!(await p.$('.kost-prik:visible')), hv + 'uden kostvalg findes en prik på ikonet');
      await aabn(p);
      const raekker = await p.$$eval('.kost-valg', es => es.map(e => ({ t: e.innerText.replace(/\s+/g, ' '), h: e.getBoundingClientRect().height, w: e.getBoundingClientRect().width, c: e.getAttribute('aria-checked') })));
      t(raekker.length === 3, hv + 'forventede tre kostrækker: ' + raekker.length);
      t(raekker.every(r => r.h >= 44), hv + 'kostrække under 44 px: ' + JSON.stringify(raekker.map(r => r.h)));
      t(raekker[0].c === 'true' && raekker[1].c === 'false' && raekker[2].c === 'false', hv + 'Alt er ikke valgt som standard');
      t(/Uden svinekød/.test(raekker[1].t) && /Ingen kød eller fisk/.test(raekker[2].t) && /ikke en allergigaranti/.test(await p.innerText('.hl-pop')), hv + 'tekster mangler');
      t(await p.$eval('.kost-gruppe', e => e.getAttribute('role') === 'radiogroup' && !!document.getElementById(e.getAttribute('aria-labelledby'))), hv + 'radiogruppen mangler role/aria-labelledby');
      t(!(await hs(p)), hv + 'vandret scroll i "Dine valg"');
      // rækkefølge: Kost står efter "Hvem skal spise med?" og før "Budget"
      const rk = await p.$eval('.hl-pop', e => e.innerText); t(rk.indexOf('Hvem skal spise med?') < rk.indexOf('Kost') && rk.indexOf('Kost') < rk.indexOf('Budget'), hv + 'forkert rækkefølge i boksen');
      const alt7 = await kortNavne(p);
      // (2) Uden svinekød
      await p.click('.kost-valg[data-kost="svin"]'); await p.waitForTimeout(2500);
      t(await p.evaluate(() => kostValg === 'svin' && localStorage.getItem('madplan-kost') === 'svin' && !('kost' in state) && !('kost' in (JSON.parse(localStorage.getItem('madplan-husstand')) || {}))), hv + 'valget gemmes ikke i sin egen nøgle (eller ligger i state/husstanden)');
      t(!!(await p.$('.hl-pop')), hv + 'boksen lukkede ved valget');
      t(await p.$eval('.kost-valg[data-kost="svin"]', e => e.getAttribute('aria-checked') === 'true' && /✓/.test(e.innerText)), hv + 'valgt række viser ikke valget');
      t(/Uden svinekød/.test(await p.innerText('.kost-linje')) && !(await p.$('.kost-mangel')), hv + 'statuslinjen mangler (eller en besked vises uden grund)');
      t(/Madplanen er opdateret: uden svinekød/.test(await p.innerText('#kost-live')), hv + 'oplæsningen mangler');
      const navne = await kortNavne(p), brudt = await p.evaluate(n => n.filter(x => !kostPasser(pool(aktivS()).find(r => r.navn === x) || { navn: x, ingredienser: [] }, 'svin')), navne);
      t(navne.length === 7 && brudt.length === 0, hv + 'madplanen bryder valget eller har ikke 7 retter: ' + JSON.stringify({ navne, brudt }));
      t(await p.evaluate(() => [...document.querySelectorAll('#sim-plads .dag-ret')].every(e => !/svin|bacon|pølse|frikadelle|medister|flæsk/i.test(e.childNodes[0].textContent))), hv + 'en svinekødsret står på kortene');
      // "Vælg selv" respekterer valget
      await p.click('[data-sim-vaelg]'); await p.waitForTimeout(800);
      const vs = await p.evaluate(() => [...document.querySelectorAll('.ret-kort, .ret-kort-navn, [data-ret]')].map(e => (e.innerText || '').split('\n')[0]).filter(Boolean));
      t(!vs.some(x => /svinekød|bacon|medister|frikadelle|flæsk/i.test(x)), hv + 'Vælg selv viser en svinekødsret: ' + vs.filter(x => /svinekød|bacon|medister|frikadelle|flæsk/i.test(x)).slice(0, 3));
      t(!(await hs(p)), hv + 'vandret scroll');
      // (3) huskes efter genindlæsning; chip og prik
      await p.reload(); await klar(p); await vaelg(p, MANGE[0]);
      t(await p.evaluate(() => kostValg) === 'svin', hv + 'valget huskes ikke efter genindlæsning');
      t(/svinekød/i.test(await p.getAttribute('.hl-chip', 'aria-label')), hv + 'chippens aria-label nævner ikke kostvalget');
      if (bredde <= 700) t(await p.$eval('.hl-chip .kost-prik', e => getComputedStyle(e).display !== 'none'), hv + 'prikken vises ikke på mobil');
      // "Ret" åbner Dine valg
      await p.click('.kost-linje button'); await p.waitForSelector('.kost-valg'); t(true, '');
      // (4) Ingen kød eller fisk: Lidl har nok; vælg med pil ned
      await p.focus('.kost-valg[data-kost="svin"]'); await p.keyboard.press('ArrowDown'); await p.waitForTimeout(2500);
      t(await p.evaluate(() => kostValg) === 'veg', hv + 'pil ned flytter ikke til næste valg');
      const veg = await kortNavne(p); t(veg.length === 7, hv + MANGE[0] + ' skal have 7 kødfri retter, fik ' + veg.length);
      t(await p.evaluate(n => n.every(x => kostPasser(pool(aktivS()).find(r => r.navn === x) || { navn: x, ingredienser: [] }, 'veg')), veg), hv + 'en ret bryder "Ingen kød eller fisk"');
      t(!(await p.$('.kost-mangel')), hv + 'besked vises, selv om butikken har nok retter');
      // (5) En butik med under 5 kødfri retter: ærlig besked, knapper ≥ 44 px, aldrig opfyldt med retter, der ikke passer
      if (FA[1] < 5) {
        await vaelg(p, FA[0]); await p.waitForTimeout(1500);
        const m = await p.$eval('.kost-mangel', e => ({ t: e.innerText.replace(/\s+/g, ' '), knap: [...e.querySelectorAll('button')].map(k => [k.getBoundingClientRect().width, k.getBoundingClientRect().height]) })).catch(() => null);
        t(m && new RegExp('(Kun \\d+ (ret|retter)|Ingen retter) hos ' + FA[2].replace(/[()]/g, '.') + '.* ').test(m.t + ' ') && /Ingen kød eller fisk/.test(m.t), hv + 'ærlig besked mangler/forkert: ' + (m && m.t));
        t(m && m.knap.length >= 1 && m.knap.every(([w, h]) => w >= 44 && h >= 44), hv + 'beskedens knapper under 44 px: ' + JSON.stringify(m && m.knap));
        const bn = await kortNavne(p); t(bn.length === FA[1], hv + FA[0] + ' viser ' + bn.length + ' retter, forventede ' + FA[1] + ' (ikke opfyldt med retter, der ikke passer)');
        t(!(await hs(p)), hv + 'vandret scroll med beskeden');
      } else console.log('NOTE: ingen butik har under 5 kødfri retter i de live data – beskeden er kun testet i kost.js');
      // (6) Fjern kostvalg
      if (await p.$('[data-kost-ryd]')) await p.click('[data-kost-ryd]'); else { await aabn(p); await p.click('.kost-valg[data-kost="alt"]'); } await p.waitForTimeout(2500);
      t(await p.evaluate(() => kostValg) === 'alt' && !(await p.$('.kost-linje')) && !(await p.$('.kost-mangel')), hv + 'Fjern kostvalg virkede ikke');
      t((await kortNavne(p)).length === 7, hv + 'efter Fjern kostvalg er der ikke 7 retter');
      // (7) ugyldig gemt værdi = Alt
      await p.evaluate(() => { localStorage.setItem('madplan-kost', 'vegan'); });
      await p.reload(); await klar(p); t(await p.evaluate(() => kostValg) === 'alt', hv + 'ugyldig gemt værdi blev ikke til Alt');
      await p.context().close();
    }
    // (8) logget ind med en falsk Supabase: valget på enheden vinder over en husstand med kost i skyen (begge retninger), og intet kost sendes nogen steder
    for (const [lokalt, sky] of [['svin', 'veg'], ['veg', 'svin'], ['svin', 'alt']]) {
      const hv = '[logget ind, lokalt ' + lokalt + ', sky ' + sky + '] ';
      const p = await ny(390);
      await p.route(/supabase-js/, r => r.fulfill({ contentType: 'text/javascript', body: `window.__sendt = [];
        const fakeBruger = { id: 'u1', email: 'a@b.dk', user_metadata: { husstand: { voksne: 2, boern: 2, butikker: ['lidl'], kost: ${JSON.stringify(sky)} } } };
        window.supabase = { createClient: () => ({ auth: { onAuthStateChange() {}, getSession: async () => ({ data: { session: { user: fakeBruger } } }), updateUser: async o => { window.__sendt.push(JSON.stringify(o)); return {}; } },
          from: () => ({ select: () => ({ eq: () => ({ maybeSingle: async () => ({ data: null }) }) }), upsert: async o => { window.__sendt.push(JSON.stringify(o)); return { error: null }; } }) }) };` }));
      await p.addInitScript(k => { try { localStorage.setItem('madplan-kost', k); } catch (e) { /* blokeret */ } }, lokalt);
      await p.goto(U); await klar(p).catch(async e => { throw new Error(hv + 'siden startede ikke med falsk Supabase: ' + jsFejl.slice(-2).join(' | ')); }); await p.waitForTimeout(1500);
      t(await p.evaluate(() => kostValg) === lokalt, hv + 'start() tog kostvalget fra skyen: ' + await p.evaluate(() => kostValg));
      await p.evaluate(() => { saetHusstand(3, 1); gemHusstand(); state.valgte = [data.butikker.lidl.retter[0].id]; return gemSky(); }); await p.waitForTimeout(2000);
      const sendt = await p.evaluate(() => window.__sendt.map(j => j.replace(/"navn":"[^"]*"/g, '')));
      t(sendt.length > 0, hv + 'testen sendte intet til den falske Supabase');
      t(!sendt.some(j => /"kost"|svin|veg/.test(j)), hv + 'kostvalget blev sendt til Supabase: ' + sendt.find(j => /"kost"|svin|veg/.test(j)));
      t(await p.evaluate(() => kostValg) === lokalt && await p.evaluate(() => localStorage.getItem('madplan-kost')) === lokalt, hv + 'valget ændrede sig efter gemning');
      await p.reload(); await klar(p); await p.waitForTimeout(1000);
      t(await p.evaluate(() => kostValg) === lokalt, hv + 'valget blev ikke husket efter genindlæsning');
      await p.context().close();
    }
  } finally { if (b) await b.close(); srv.close(); }
  if (process.exitCode === 3) return;
  if (jsFejl.length) fejl.push('JS-fejl: ' + jsFejl.slice(0, 3).join(' | '));
  if (fejl.length) { console.log(fejl.join('\n')); process.exitCode = 1; } else console.log('kostvalg i Chromium: bestået');
})().catch(e => { console.error(e); process.exitCode = 1; srv.close(); });
