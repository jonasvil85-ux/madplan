// Browsertest (Chromium, 390 px) af favoritter i "Vælg selv": stjerne ≥ 44 px, ét tryk, huskes efter genindlæsning,
// "Mine favoritter" filtrerer, tom tilstand, gemte retter uden for ugen, blokeret localStorage, valg/ugeforslag uændret.
// Kør:  node scripts/tests/favoritter_browser.js [rodmappe]   (0 bestået, 1 fejl, 3 ikke kørt)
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
(async () => {
  await new Promise(r => srv.listen(0, '127.0.0.1', r));
  const U = `http://127.0.0.1:${srv.address().port}/`;
  let b;
  for (const o of [{}, ...(process.env.PW_CHROMIUM ? [{ executablePath: process.env.PW_CHROMIUM }] : []), { executablePath: '/opt/pw-browsers/chromium' }]) { try { b = await chromium.launch(o); break; } catch (e) { /* næste */ } }
  if (!b) { console.error('IKKE KØRT: Chromium kunne ikke startes'); process.exitCode = 3; srv.close(); return; }
  const aabn = async (ctx, blokeret) => {
    const p = await ctx.newPage();
    p.on('pageerror', e => jsFejl.push(String(e).slice(0, 200)));
    // Hele lageret blokeret får sidens egen gem() til at gå ned (kendt, uden for dette krav); her blokeres kun favoritternes nøgle, både læsning og skrivning.
    if (blokeret) await p.addInitScript(() => { const g = Storage.prototype.getItem, s = Storage.prototype.setItem; Storage.prototype.getItem = function (k) { if (k === 'madplan-favoritter') throw new DOMException('blokeret', 'SecurityError'); return g.call(this, k); }; Storage.prototype.setItem = function (k, v) { if (k === 'madplan-favoritter') throw new DOMException('blokeret', 'SecurityError'); return s.call(this, k, v); }; });
    await p.route('**/*', r => r.request().url().startsWith(U) ? r.continue() : r.abort());
    await p.goto(U); await p.waitForFunction("typeof data!=='undefined'&&data&&data.butikker&&typeof renderRetter==='function'", null, { timeout: 60000 });
    const f = await p.evaluate(() => { try { try { document.querySelector('[data-intro-luk]')?.click(); } catch (e) {} const k = Object.keys(data.butikker)[0]; state.butikker = [k]; state.butik = k; state.butikValgt = true; state.trin = 'retter'; render(); return ''; } catch (e) { return String(e.message); } });
    if (f) throw new Error('siden gik ned' + (blokeret ? ' med blokeret localStorage' : '') + ': ' + f);
    await p.waitForSelector('#ret-indhold .grid .ret', { timeout: 10000 });
    return p;
  };
  const antal = p => p.$$eval('#ret-indhold .grid .ret', e => e.length);
  try {
    const c = await b.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, serviceWorkers: 'block' });
    let p = await aabn(c);
    await p.evaluate(() => localStorage.removeItem('madplan-favoritter'));
    const foer = await p.evaluate(() => JSON.stringify([state.valgte, state.dagPlads]));
    const navne = await p.$$eval('#ret-indhold .grid .ret', ks => ks.slice(0, 3).map(k => k.querySelector('.fav-knap')?.dataset.fav));
    if (navne.some(n => !n)) fejl.push('hvert retkort skal have en stjerne');
    // 1. tryk-flade ≥ 44 px (synlig 32 + usynlig udvidelse) og ingen overlap med ingrediens-knappen
    const m = await p.evaluate(() => { const k = document.querySelector('.fav-knap'), i = document.querySelector('.bil .ing-knap'), cs = getComputedStyle(k, '::after'), r = k.getBoundingClientRect(), ri = i.getBoundingClientRect();
      const udv = -parseFloat(cs.top); return { w: r.width + 2 * udv, h: r.height + 2 * udv, hoejreKant: r.right + udv, ingVenstre: ri.left - udv, ov: !(r.right + udv < ri.left - 0 || r.left > ri.right) }; });
    if (m.w < 44 || m.h < 44) fejl.push(`stjernens tryk-flade er ${m.w}×${m.h} px (kræver mindst 44×44)`);
    if (m.hoejreKant >= m.ingVenstre) fejl.push('stjernens tryk-flade overlapper ingrediens-knappen');
    // 2. ét tryk gemmer, vælger ikke retten, viser første-gangs-linjen
    await p.locator('.fav-knap').nth(0).click();
    if ((await p.locator('.fav-knap').nth(0).getAttribute('aria-pressed')) !== 'true') fejl.push('ét tryk skal gemme favoritten');
    if (await p.evaluate(() => JSON.stringify([state.valgte, state.dagPlads])) !== foer) fejl.push('et tryk på stjernen ændrede de valgte retter');
    if (!/Gemt på denne enhed/.test(await p.textContent('#fav-status'))) fejl.push('første-gangs-linjen mangler');
    await p.locator('.fav-knap').nth(1).click();
    // 3. chip + filter
    if (!/Mine favoritter \(2\)/.test(await p.textContent('.fav-chip'))) fejl.push('chippen skal vise (2): ' + await p.textContent('.fav-chip'));
    await p.click('.fav-chip');
    if (await antal(p) !== 2) fejl.push('"Mine favoritter" skal vise præcis 2 retter, ikke ' + await antal(p));
    // 4. fjern i favorit-visning: kortet forsvinder
    await p.locator('.grid .fav-knap').nth(0).click(); await p.waitForTimeout(400);
    if (await antal(p) !== 1) fejl.push('en fjernet favorit skal forsvinde fra favoritlisten');
    // 5. genindlæsning: huskes, gemt under navn
    await p.reload(); await p.waitForFunction("typeof data!=='undefined'&&data&&data.butikker&&typeof renderRetter==='function'", null, { timeout: 60000 });
    const gemt = await p.evaluate(() => JSON.parse(localStorage.getItem('madplan-favoritter')));
    if (gemt.length !== 1 || gemt[0] !== navne[1]) fejl.push('favoritter skal gemmes som rettens navn: ' + JSON.stringify(gemt));
    // 6. gemt ret, der ikke er med denne uge: tælles i én linje, ikke slettet
    await p.evaluate(() => { localStorage.setItem('madplan-favoritter', JSON.stringify([...JSON.parse(localStorage.getItem('madplan-favoritter')), 'En ret der ikke findes', 'Endnu en'])); });
    await p.reload(); await p.waitForFunction("typeof data!=='undefined'&&data&&data.butikker&&typeof renderRetter==='function'", null, { timeout: 60000 });
    await p.evaluate(() => { try { document.querySelector('[data-intro-luk]')?.click(); } catch (e) {} const k = Object.keys(data.butikker)[0]; state.butikker = [k]; state.butik = k; state.butikValgt = true; state.trin = 'retter'; render(); });
    await p.waitForSelector('.fav-chip'); await p.click('.fav-chip');
    if (!/2 gemte retter er ikke med denne uge\. De glemmes ikke\./.test(await p.textContent('#ret-indhold'))) fejl.push('linjen om gemte retter uden for ugen mangler');
    if (await antal(p) !== 1) fejl.push('kun favoritter, der findes denne uge, skal vises');
    // 7. tom tilstand
    await p.evaluate(() => { localStorage.setItem('madplan-favoritter', '[]'); });
    await p.reload(); await p.waitForFunction("typeof data!=='undefined'&&data&&data.butikker&&typeof renderRetter==='function'", null, { timeout: 60000 });
    await p.evaluate(() => { try { document.querySelector('[data-intro-luk]')?.click(); } catch (e) {} const k = Object.keys(data.butikker)[0]; state.butikker = [k]; state.butik = k; state.butikValgt = true; state.trin = 'retter'; render(); });
    await p.waitForSelector('.fav-chip'); await p.click('.fav-chip');
    if (!/Du har ingen favoritter endnu/.test(await p.textContent('#ret-indhold')) || !/Tryk på stjernen/.test(await p.textContent('#ret-indhold'))) fejl.push('tom favoritliste skal sige, hvordan man får favoritter');
    await p.click('#ret-indhold [data-favfilter]');
    if (await antal(p) < 5) fejl.push('"Vis alle retter" skal vise alle retter igen');
    // 8. intet vandret scroll ved 390 px
    if (await p.evaluate(() => document.documentElement.scrollWidth > innerWidth)) fejl.push('vandret scroll ved 390 px');
    await c.close();
    // 9. blokeret localStorage: ingen fejl, stjernen virker i sessionen, ærlig besked
    const c2 = await b.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' });
    const q = await aabn(c2, true);
    await q.locator('.fav-knap').nth(0).click();
    if ((await q.locator('.fav-knap').nth(0).getAttribute('aria-pressed')) !== 'true') fejl.push('blokeret lager: stjernen skal virke i sessionen');
    if (!/huskes ikke/.test(await q.textContent('#fav-status'))) fejl.push('blokeret lager: besked mangler');
    await c2.close();
  } catch (e) { fejl.push('testen gik ned: ' + (e.stack || String(e)).split('\n').slice(0, 12).join(' | ')); }
  await b.close(); srv.close();
  for (const e of jsFejl) fejl.push('JavaScript-fejl: ' + e);
  for (const f of fejl.slice(0, 30)) console.log('FEJL:', f);
  console.log('FAVORITTER I BROWSER:', fejl.length ? `FEJLET (${fejl.length} fejl)` : 'BESTÅET');
  process.exitCode = fejl.length ? 1 : 0;
})();
