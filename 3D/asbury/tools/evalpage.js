// node evalpage.js <file.js exporting a function run in the page> [query]  — loads the map headless and prints what the function returns
const { chromium } = require('/opt/npm-tools/node_modules/playwright');
(async () => {
  const [file, query = 'walk=1'] = process.argv.slice(2);
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await (await b.newContext(process.env.MOBILE ? { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true } : { viewport: { width: 800, height: 600 } })).newPage(); const errs = [];   // MOBILE=1: as a phone
  p.on('pageerror', e => errs.push('PAGEERROR: ' + e.message)); p.on('console', m => { if (m.type() === 'error') errs.push('error: ' + m.text()); });
  await p.goto((process.env.BASE || 'http://127.0.0.1:8765') + '/3D/asbury.html?' + query, { waitUntil: 'load' });
  await p.waitForFunction(() => window.ASBURY, null, { timeout: 120000 }).catch(e => errs.push('no ASBURY: ' + e.message));
  const fn = require(require('path').resolve(file)); const out = await p.evaluate(fn);
  console.log(typeof out === 'string' ? out : JSON.stringify(out, null, 1)); if (errs.length) console.log(errs.slice(0, 20).join('\n')); await b.close();
})();
