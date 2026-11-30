// node tools/play.js <out-prefix> <w> <h> <query> [script.js]   — opens the Asbury page headless, runs an optional script, saves screenshots
const { chromium } = require('playwright');
(async () => {
  const [prefix, w = '390', h = '844', query = '', scriptFile] = process.argv.slice(2);
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const ctx = await b.newContext({ viewport: { width: +w, height: +h }, deviceScaleFactor: +(process.env.DSF || 1), hasTouch: +w < 900 && !process.env.NOMOBILE, isMobile: +w < 900 && !process.env.NOMOBILE });
  const p = await ctx.newPage(); const errs = [];
  p.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') errs.push(m.type() + ': ' + m.text()); }); p.on('pageerror', e => errs.push('PAGEERROR: ' + e.message)); p.on('requestfailed', r => errs.push('REQFAIL: ' + r.url()));
  await ctx.route(/unpkg\.com/, r => { const u = r.request().url(); const f = /react-dom/.test(u) ? 'react-dom/umd/react-dom.production.min.js' : /babel/.test(u) ? '@babel/standalone/babel.min.js' : 'react/umd/react.production.min.js'; r.fulfill({ path: '/home/claude/ap/npm/node_modules/' + f, contentType: 'text/javascript' }); }); await ctx.route(/fonts\.(googleapis|gstatic)\.com/, r => r.fulfill({ body: '', contentType: 'text/css' }));
  await p.goto((process.env.BASE || 'http://127.0.0.1:8765') + (process.env.PAGE || '/3D/asbury.html') + (query ? '?' + query : ''), { waitUntil: 'load' });
  await p.waitForFunction(() => window.ASBURY, null, { timeout: 60000 }).catch(e => errs.push('no ASBURY: ' + e.message));
  await p.addStyleTag({ content: '.box,.drawer,.sheet,#game,.btn,.chip,.pin .lab{opacity:.999}' }); await p.waitForTimeout(1500);
  const shot = async (name) => { await p.screenshot({ path: prefix + (name ? '-' + name : '') + '.png' }); };
  if (scriptFile) { const fn = require(require('path').resolve(scriptFile)); await fn(p, shot, errs); } else await shot('');
  console.log(errs.length ? errs.slice(0, 30).join('\n') : 'no errors'); await b.close();
})();
