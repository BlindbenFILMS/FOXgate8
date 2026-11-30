module.exports = async (p, shot, errs) => {
  const st = async tag => { const s = await p.evaluate(() => ({ u: +ASBURY.pos.x.toFixed(1), v: +(-ASBURY.pos.z).toFixed(1), y: +ASBURY.pos.y.toFixed(2), loc: document.getElementById('locA').textContent + ' | ' + document.getElementById('locB').textContent, act: document.getElementById('act').classList.contains('on') ? document.getElementById('act').textContent : '-', mode: ASBURY.mode })); console.log(tag, JSON.stringify(s)); return s; };
  const go = async (u, v, yaw, secs, key = 'KeyW') => { await p.evaluate(([u, v, yaw, secs, key]) => { ASBURY.spawn(u, v, yaw); ASBURY.sim(key, secs); }, [u, v, yaw, secs, key]); await p.waitForTimeout(350); };
  const N = Math.PI, E = Math.PI / 2, Sd = 0, W = -Math.PI / 2;
  await go(509, 292, N, 3); await st('walk north 3 s from 3rd Ave (≈15 m)');
  await go(507, 500, N, 4); await st('into the arcade'); await shot('arcade');
  await go(512, 544.5, E, 2.5); await st('through a doorway into the hall'); await shot('hall');
  await go(510, 536, E, 3); await st('at the wall between doorways (stays u < 518)');
  await go(550, 520, Sd, 4); await st('hall south wall (stays v > 509.5)');
  await go(560, 545, E, 4); await st('the stage (stays u < 568)');
  await go(523, 545.5, E, 0.1); await st('idea stand');
  if (await p.isVisible('#act')) { await p.click('#act'); await p.waitForTimeout(300); await p.fill('#ideaIn', 'A summer camp for young musicians'); await p.click('#ideaGo'); await p.waitForTimeout(300); console.log('ideas:', await p.evaluate(() => [...document.querySelectorAll('#ideaList li')].map(l => l.textContent).join(' / '))); await shot('ideas'); await p.click('#ideasX'); }
  await go(540, 500, N, 3); await st('beach toward the hall wall from the south (stays v < 509.5)');
  await go(457, -128, Sd, 6); await st('into the Carousel House (stops at the carousel)'); await shot('carousel-in');
  if (/Ride/.test(await p.textContent('#act'))) { await p.click('#act'); await p.waitForTimeout(2500); await st('riding'); await shot('ride'); await p.click('#act'); await p.waitForTimeout(600); await st('hopped off'); } else console.log('NO RIDE BUTTON');
  await go(462, -168.5, E, 4); await st('carousel → link → casino'); await shot('casino-in');
  await go(509.5, -120, Sd, 14); await st('through the breezeway to the south side');
  await go(600, 300, E, 6); await st('into the sea (stops ~16 m past the shore)'); await shot('sea');
  await go(100, -330, Sd, 12); await st('toward Wesley Lake (must stop at the bank)'); await shot('lake');
  await go(116.5, -379.5, Sd, 12); await st('over the footbridge?');
  await go(509, 100, E, 4); await st('boardwalk rail (stays on deck unless at a gap)');
  await go(509, 119, E, 4); await st('rail gap at 2nd Ave → beach');
  await go(-300, -600, W, 6); await st('downtown walk west along Cookman'); await shot('downtown');
  await go(-750, 0, W, 6); await st('west edge of the map');
  const info = await p.evaluate(() => { const out = {}; ASBURY.scene.traverse(o => { if (o.isInstancedMesh) out['inst_' + o.count + '_' + o.geometry.attributes.position.count] = 1; }); return [Object.keys(out).join(' '), JSON.stringify(ASBURY.renderer.info.render)]; }); console.log(info.join('\n'));
};
