// node shoot.js <out-prefix> <w> <h> <views.json | inline JSON> [query]
// views: [{ name, p:[u,y,v], l:[u,y,v] }]  (u,v in the town frame; converted to world x=u, z=-v)   or { name, at:[u,v,yawDeg], pitch } for the real walking camera
const { chromium } = require('/opt/npm-tools/node_modules/playwright');
const fs = require('fs');
(async () => {
  const [prefix, w = '390', h = '844', viewsArg = '[]', query = 'walk=1'] = process.argv.slice(2);
  const views = JSON.parse(fs.existsSync(viewsArg) ? fs.readFileSync(viewsArg, 'utf8') : viewsArg);
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const mobile = +w < 900 && !process.env.NOMOBILE;
  const ctx = await b.newContext({ viewport: { width: +w, height: +h }, deviceScaleFactor: +(process.env.DSF || 1), hasTouch: mobile, isMobile: mobile });
  const p = await ctx.newPage(); const errs = [];
  p.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') errs.push(m.type() + ': ' + m.text()); }); p.on('pageerror', e => errs.push('PAGEERROR: ' + e.message)); p.on('requestfailed', r => errs.push('REQFAIL: ' + r.url()));
  await ctx.route(/fonts\.(googleapis|gstatic)\.com/, r => r.fulfill({ body: '', contentType: 'text/css' }));
  const t0 = Date.now();
  await p.goto((process.env.BASE || 'http://127.0.0.1:8765') + (process.env.PAGE || '/3D/asbury.html') + (query ? '?' + query : ''), { waitUntil: 'load' });
  await p.waitForFunction(() => window.ASBURY, null, { timeout: 120000 }).catch(e => errs.push('no ASBURY: ' + e.message));
  await p.addStyleTag({ content: '.box,.drawer,.sheet,#game,.btn,.chip,.pin .lab{opacity:.999}' }); await p.waitForTimeout(1200);
  console.log('loaded in', Date.now() - t0, 'ms; build times', JSON.stringify(await p.evaluate(() => window.ASBURY && ASBURY.times)));
  if (!process.env.UI) await p.evaluate(() => { document.querySelectorAll('#loc,#menuBtn,#side,#stick,#keys,#pins,#act,#toast,#mapBtn,#nearBtn').forEach(e => e.style.visibility = 'hidden'); });
  for (const v of views) {
    if (v.keep) { /* shoot the page as it is */ } else if (v.at) await p.evaluate(v => { ASBURY.free = null; ASBURY.spawn(v.at[0], v.at[1], (v.at[2] || 0) * Math.PI / 180); if (v.pitch != null) ASBURY.cam.pitch = v.pitch; ASBURY.sim('KeyW', 0.05); }, v);
    else await p.evaluate(v => { ASBURY.free = { p: [v.p[0], v.p[1], -v.p[2]], l: [v.l[0], v.l[1], -v.l[2]] }; }, v);
    await p.waitForTimeout(+(process.env.WAIT || 900)); await p.screenshot({ path: prefix + '-' + v.name + '.png' });
  }
  if (process.env.INFO) console.log('render info', JSON.stringify(await p.evaluate(() => { const i = ASBURY.renderer.info; let meshes = 0, tris = 0; ASBURY.scene.traverse(o => { if (o.isMesh && o.visible) { meshes++; const g = o.geometry, n = (g.index ? g.index.count : g.attributes.position.count) / 3; tris += n * (o.isInstancedMesh ? o.count : 1); } }); return { calls: i.render.calls, triangles: i.render.triangles, meshes, sceneTris: Math.round(tris), textures: i.memory.textures, geometries: i.memory.geometries }; })));
  console.log(errs.length ? errs.slice(0, 30).join('\n') : 'no errors'); await b.close();
})();
