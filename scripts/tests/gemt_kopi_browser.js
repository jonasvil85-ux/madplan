// Browsertest af banneret "Du ser en gemt kopi" (Chromium, node-Playwright) mod en LOKAL kopi af repoet.
// 1) Første besøg og normal onlinebrug: banneret vises aldrig. 2) Uden net efter at service workeren har gemt siden: banneret vises med "Prøv igen" (44 px), ingen vandret scroll ved 390 px. Ved normal onlinebrug ventes 7,5 s (længere end service workerens 5 s-grænse), så en timer, der ikke ryddes, fanges.
// 3) Uden net giver "Prøv igen" fejllinjen; med nettet tilbage skjules banneret. Kør:  node scripts/tests/gemt_kopi_browser.js [rodmappe]
// Afslutter med 0 (bestået), 1 (fejl) eller 3 (Playwright findes ikke: IKKE kørt).
const http = require('http'), fs = require('fs'), path = require('path');
let chromium; try { ({ chromium } = require('playwright')); } catch (e) { try { ({ chromium } = require('/opt/node-tools/node_modules/playwright')); } catch (e2) { console.log('IKKE KØRT: node-Playwright findes ikke her'); process.exit(3); } }
const ROD = path.resolve(process.argv[2] || path.join(__dirname, '..', '..'));
const TYPER = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.webmanifest': 'application/manifest+json' };
const srv = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
  const f = path.join(ROD, p);
  if (!f.startsWith(ROD) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': TYPER[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res);
});
const fejl = [], tjek = (ok, t) => { if (!ok) fejl.push(t); };
const SYN = () => { const e = document.getElementById('gemt-kopi'); return !!e && !e.hidden && e.getBoundingClientRect().height > 0; };
const SKJULT = () => { const e = document.getElementById('gemt-kopi'); return !e || e.hidden; };
srv.listen(0, async () => {
  const url = `http://localhost:${srv.address().port}/`;
  let b;
  try { b = await chromium.launch(); } catch (e) { console.log('IKKE KØRT: Chromium kunne ikke startes: ' + String(e.message).split('\n')[0]); srv.close(); process.exit(3); }
  try {
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 } }), side = await ctx.newPage(), js = [];
    await side.addInitScript(() => { try { localStorage.setItem('madplan-intro', '1'); } catch (e) {} });  // rundvisningen dækker ellers siden
    side.on('pageerror', e => js.push(String(e)));
    await side.goto(url, { waitUntil: 'load' });
    await side.evaluate(() => navigator.serviceWorker.ready); await side.waitForTimeout(2000);
    tjek(!(await side.evaluate(SYN)), 'banneret vises ved første besøg');
    await side.reload({ waitUntil: 'load' }); await side.waitForTimeout(7500);
    tjek(await side.evaluate(() => !!navigator.serviceWorker.controller), 'service workeren styrer ikke siden efter genindlæsning');
    tjek(!(await side.evaluate(SYN)), 'banneret vises ved normal onlinebrug');
    await ctx.setOffline(true);
    await side.reload({ waitUntil: 'load' });
    try { await side.waitForFunction(SYN, null, { timeout: 15000 }); } catch (e) { fejl.push('banneret vises ikke, når siden er hentet fra den gemte kopi uden net'); }
    if (await side.evaluate(SYN)) {
      tjek((await side.innerText('#gemt-kopi')).includes('gemt kopi'), 'bannerets tekst mangler');
      tjek(!(await side.evaluate(() => document.documentElement.scrollWidth > innerWidth)), 'banneret giver vandret scroll ved 390 px');
      tjek(await side.evaluate(() => document.querySelector('#gemt-kopi button').getBoundingClientRect().height >= 44), '"Prøv igen" er under 44 px');
      await side.click('#gemt-kopi button'); await side.waitForTimeout(1500);
      tjek((await side.evaluate(SYN)) && (await side.innerText('#gemt-kopi')).includes('Ingen forbindelse'), 'uden net skal banneret blive og vise fejllinjen efter "Prøv igen"');
      await ctx.setOffline(false);
      await side.click('#gemt-kopi button');
      try { await side.waitForFunction(SKJULT, null, { timeout: 15000 }); } catch (e) { fejl.push('banneret forsvinder ikke efter "Prøv igen" med net'); }
    }
    tjek(js.length === 0, 'JavaScript-fejl: ' + js.join('; '));
  } catch (e) { fejl.push('testen gik ned: ' + e.message); }
  await b.close(); srv.close();
  if (fejl.length) { console.log('FEJLET:'); fejl.forEach(f => console.log(' - ' + f)); process.exit(1); }
  console.log('BESTÅET: banneret "Du ser en gemt kopi" vises kun ved gemt kopi, giver ingen vandret scroll og skjules efter "Prøv igen"');
});
