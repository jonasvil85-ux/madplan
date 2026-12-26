// Browsertest (Chromium, 390 og 360 px): tryk-fladerne i madplanen og butiksvalget er mindst 44 px, med mindst 8 px luft,
// uden vandret scroll og uden at knapperne overlapper. Dækker Byt, Spis ude, Tilføj igen, liste-ikonet og butiksfelterne.
// Kør:  node scripts/tests/tryk_browser.js [rodmappe]   (0 bestået, 1 fejl, 3 ikke kørt)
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
const MAAL = () => {
  const f = [];
  const kasse = e => { const b = e.getBoundingClientRect(); return { l: b.left, r: b.right, t: b.top, b: b.bottom, w: b.width, h: b.height }; };
  const sim = document.querySelector('#simulering');
  if (!sim) return ['#simulering findes ikke'];
  const maal = [...sim.querySelectorAll('.dag-kort:not(.fravalgt) .dag-knapper .byt-knap, .dag-kort .ing-knap, .dag-fra .byt-knap'), ...document.querySelectorAll('.butik-chip')];
  if (maal.length < 12) f.push('for få tryk-flader målt: ' + maal.length);
  maal.forEach(e => { const k = kasse(e); if (k.w && (k.h < 43.5 || k.w < 43.5)) f.push((e.getAttribute('aria-label') || e.title || e.className) + ': ' + Math.round(k.w) + ' × ' + Math.round(k.h) + ' px'); });
  // Naboer på samme kort: ingen overlap og mindst 8 px imellem (Byt / Spis ude)
  sim.querySelectorAll('.dag-knapper').forEach(g => { const [a, b] = [...g.children].map(kasse); if (a && b && b.l - a.r < 7.5) f.push('Byt og Spis ude har under 8 px imellem: ' + Math.round(b.l - a.r)); });
  sim.querySelectorAll('.dag-kort:not(.fravalgt)').forEach(k => { const i = k.querySelector('.ing-knap'), g = k.querySelector('.dag-knapper'); if (i && g && kasse(i).b > kasse(g).t) f.push('liste-ikonet overlapper handlingsrækken'); });
  // Butiksfelter: mindst 8 px luft
  const ch = [...document.querySelectorAll('.butik-chip')].map(kasse);
  ch.forEach((a, i) => ch.slice(i + 1).forEach(b => { const vandret = Math.max(b.l - a.r, a.l - b.r), lodret = Math.max(b.t - a.b, a.t - b.b); if (Math.max(vandret, lodret) < 7.5) f.push('butiksfelter for tæt: ' + Math.round(Math.max(vandret, lodret)) + ' px'); }));
  // Knaptekst må ikke klippes
  maal.filter(e => e.classList.contains('byt-knap')).forEach(e => { if (e.scrollWidth > e.clientWidth + 1) f.push('tekst klippet i ' + (e.getAttribute('aria-label') || e.className)); });
  if (document.documentElement.scrollWidth > innerWidth) f.push('vandret scroll');
  return f;
};
(async () => {
  await new Promise(r => srv.listen(0, '127.0.0.1', r));
  const U = `http://127.0.0.1:${srv.address().port}/`;
  let b;
  for (const o of [{}, ...(process.env.PW_CHROMIUM ? [{ executablePath: process.env.PW_CHROMIUM }] : []), { executablePath: '/opt/pw-browsers/chromium' }]) { try { b = await chromium.launch(o); break; } catch (e) {} }
  if (!b) { console.error('IKKE KØRT: Chromium kunne ikke startes'); srv.close(); process.exit(3); }
  const fejl = [], jsFejl = [];
  for (const w of [390, 360]) {
    const p = await b.newPage({ viewport: { width: w, height: 844 }, hasTouch: true, isMobile: true });
    p.on('pageerror', e => jsFejl.push(String(e).slice(0, 200)));
    await p.route('**/*', r => r.request().url().startsWith(U) ? r.continue() : r.abort());
    await p.addInitScript(() => { try { localStorage.setItem('madplan-intro', '1'); } catch (e) {} });
    await p.goto(U); await p.waitForSelector('#simulering .dag-kort', { timeout: 60000 }); await p.waitForTimeout(600);
    (await p.evaluate(MAAL)).forEach(x => fejl.push(w + ' px: ' + x));
    // Efter "Spis ude" skal "Tilføj igen" også være stor, og tallet af kort må ikke ændre sig
    const antal = await p.locator('#simulering .kalender > .dag-kort').count();
    await p.click('[data-sim-fjern="1"]'); await p.waitForSelector('[data-sim-gendan="1"]', { timeout: 5000 });
    (await p.evaluate(MAAL)).forEach(x => fejl.push(w + ' px (fravalgt dag): ' + x));
    if (await p.locator('#simulering .kalender > .dag-kort').count() !== antal) fejl.push(w + ' px: antal dagkort ændret efter Spis ude');
    await p.click('[data-sim-gendan="1"]'); await p.waitForSelector('[data-sim-byt="1"]', { timeout: 5000 });
    await p.click('[data-sim-byt="0"]'); await p.waitForTimeout(300);
    await p.close();
  }
  // Knapperne under madplanen ("Brug forslaget →", "Vælg selv") må aldrig klippes, 320-400 px
  for (const w of [320, 340, 359, 360, 375, 378, 379, 380, 390, 400]) {
    const p = await b.newPage({ viewport: { width: w, height: 800 }, hasTouch: true, isMobile: true });
    p.on('pageerror', e => jsFejl.push(String(e).slice(0, 200)));
    await p.route('**/*', r => r.request().url().startsWith(U) ? r.continue() : r.abort());
    await p.addInitScript(() => { try { localStorage.setItem('madplan-intro', '1'); } catch (e) {} });
    await p.goto(U); await p.waitForSelector('#simulering .dag-kort', { timeout: 60000 }); await p.waitForTimeout(400);
    const r = await p.evaluate(() => {
      const k = [...document.querySelectorAll('.sim-valg .knap')];
      return { n: k.length, klip: k.filter(e => e.scrollWidth > e.clientWidth + 1).map(e => e.textContent.trim()), ud: k.filter(e => { const b = e.getBoundingClientRect(); return b.left < -0.5 || b.right > innerWidth + 0.5; }).map(e => e.textContent.trim()), scroll: document.documentElement.scrollWidth > innerWidth };
    });
    if (r.n < 2) fejl.push(w + ' px: .sim-valg-knapperne blev ikke fundet');
    if (r.klip.length) fejl.push(w + ' px: tekst klippet i ' + r.klip.join(', '));
    if (r.ud.length) fejl.push(w + ' px: knap uden for skærmen: ' + r.ud.join(', '));
    if (r.scroll) fejl.push(w + ' px: vandret scroll');
    await p.close();
  }
  await b.close(); srv.close();
  jsFejl.forEach(x => fejl.push('JS-fejl: ' + x));
  if (fejl.length) { console.log(fejl.slice(0, 20).join('\n')); process.exit(1); }
  console.log('tryk-flader OK (390 og 360 px; sim-valg 320-400 px)');
})().catch(e => { console.error(e); srv.close(); process.exit(1); });
