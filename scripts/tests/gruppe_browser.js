// Browsertest af "Nye tilbud siden sidst" (index.html) i Chromium (node-Playwright) mod en LOKAL kopi af repoet.
// Kør:  node scripts/tests/nyt_browser.js [rodmappe]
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
// Browsertest (Chromium, 390 px) af "Gode tilbud"-grupperne på indkøbslisten: rækkefølgen i en åben gruppe ændres ikke ved afkrydsning.
// Kør:  node scripts/tests/gruppe_browser.js [rodmappe]   (0 bestået, 1 fejl, 3 ikke kørt)
(async () => {
  await new Promise(r => srv.listen(0, '127.0.0.1', r));
  const U = `http://127.0.0.1:${srv.address().port}/`;
  let b;
  for (const o of [{}, ...(process.env.PW_CHROMIUM ? [{ executablePath: process.env.PW_CHROMIUM }] : []), { executablePath: '/opt/pw-browsers/chromium' }]) { try { b = await chromium.launch(o); break; } catch (e) { /* næste */ } }
  if (!b) { console.error('IKKE KØRT: Chromium kunne ikke startes'); process.exitCode = 3; srv.close(); return; }
  try {
    for (const butik of ['bilka', 'rema', 'netto', 'minkoebmand']) {
      const c = await b.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' });
      const p = await c.newPage();
      p.on('pageerror', e => jsFejl.push(String(e).slice(0, 200)));
      await p.route('**/*', r => r.request().url().startsWith(U) ? r.continue() : r.abort());
      await p.goto(U); await p.waitForFunction("typeof data!=='undefined'&&data&&data.butikker&&typeof render==='function'", null, { timeout: 60000 });
      await p.evaluate(bk => { state.butikker = [bk]; state.butik = bk; state.koebButikker = [bk]; state.butikValgt = true; nulstilSim(); const plan = simPlan(simK());
        state.valgte = plan.map(x => x.r.id); state.mult = planMult(plan); state.valgtVare = {}; state.ekstra = []; standardValg(); state.trin = 'liste'; render(); }, butik);
      const rk = id => p.$$eval('#ekstra-' + id + ' input[data-vaelg]', es => es.map(e => e.dataset.vaelg).join(','));
      const ider = await p.$$eval('button.ekstra-flere', bs => bs.map(x => x.dataset.ekstra));
      if (!ider.length) { fejl.push(butik + ': ingen foldede grupper at teste'); continue; }
      for (const id of ider) {
        const knap = () => p.locator('button.ekstra-flere[data-ekstra="' + id + '"]');
        await knap().scrollIntoViewIfNeeded(); await knap().click(); await p.waitForTimeout(150);
        const foer = await rk(id), n = foer.split(',').length;
        if (n < 7) continue;  // for få rækker til at teste række 7
        const raekke = p.locator('[id="ekstra-' + id + '"] input[data-vaelg]').nth(6); if (!(await raekke.count())) { fejl.push(butik + ' ' + id + ': række findes ikke (n=' + n + ', foer=' + foer.length + '): ' + (await p.evaluate(i => { const e = document.getElementById('ekstra-' + i); return e ? e.querySelectorAll('input').length + ' inputs; ' + e.innerHTML.slice(0, 300) : 'intet element'; }, id))); continue; }
        await raekke.scrollIntoViewIfNeeded(); await raekke.click(); await p.waitForTimeout(150);
        const efter = await rk(id);
        if (efter !== foer) fejl.push(butik + ' ' + id + ': rækkefølgen ændredes ved afkrydsning af række 7');
        await knap().click(); await p.waitForTimeout(150); await knap().click(); await p.waitForTimeout(150);
        const igen = await rk(id);
        if (igen.split(',').length !== n) fejl.push(butik + ' ' + id + ': antal rækker ændret efter fold ind/ud');
        if (await p.evaluate(() => document.documentElement.scrollWidth > innerWidth)) fejl.push(butik + ': vandret scroll ved 390 px');
        await p.evaluate(() => { state.valgtVare = {}; standardValg(); render(); }); await p.waitForTimeout(150);
      }
      await c.close();
    }
  } finally { await b.close(); srv.close(); }
  if (jsFejl.length) fejl.push('JS-fejl: ' + jsFejl.join(' / '));
  if (fejl.length) { console.log('FEJL:\n' + fejl.join('\n')); process.exitCode = 1; } else console.log('GRUPPE-BROWSER: BESTÅET (bilka, rema, netto, minkoebmand ved 390 px)');
})();
