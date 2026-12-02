// the swan boat ride (2 Dec 2026): walk onto the dock, board, pedal out, turn, a minute of pedalling into whatever is ahead (must stay on the water), back to the dock.
// First the carousel, to be sure its ride still works beside the new one.   node play.js /tmp/x 900 560 "" s_swan.js
module.exports = async (p, shot, errs) => {
  const st = () => p.evaluate(() => { const r = ASBURY.riding, act = document.getElementById('act'); return { act: act.classList.contains('on') ? act.textContent.trim() : '-', riding: r ? (r.boat ? 'boat' : 'horse') : null, u: +(r && r.boat ? r.u : ASBURY.pos.x).toFixed(1), v: +(r && r.boat ? r.v : -ASBURY.pos.z).toFixed(1), sp: r && r.boat ? +r.sp.toFixed(2) : 0, inLake: ASBURY.town.inLake(r && r.boat ? r.u : ASBURY.pos.x, r && r.boat ? r.v : -ASBURY.pos.z) }; });
  await p.click('#goWalk'); await p.waitForTimeout(1500);
  await p.evaluate(() => { const c = ASBURY.marks.carouselAt; ASBURY.spawn(c.u + 9.8, c.v, -Math.PI / 2); ASBURY.sim('KeyW', 0.03); }); await p.waitForTimeout(800); console.log('beside the carousel:', JSON.stringify(await st()));
  await p.click('#act'); await p.waitForTimeout(800); console.log('on the carousel:', JSON.stringify(await st())); await p.click('#act'); await p.waitForTimeout(600); console.log('hopped off:', JSON.stringify(await st()));
  const D = await p.evaluate(() => ASBURY.props.dock); console.log('dock', JSON.stringify(D));
  await p.evaluate(D => { const u = D.u + D.nu * 8, v = D.v + D.nv * 8; ASBURY.spawn(u, v, Math.atan2(D.nu, -D.nv)); ASBURY.sim('KeyW', 0.03); }, D); await p.waitForTimeout(800);
  console.log('on the dock:', JSON.stringify(await st()));
  await p.click('#act'); await p.waitForTimeout(600); console.log('boarded:', JSON.stringify(await st())); await shot('1-boarded');
  await p.evaluate(() => ASBURY.sim('KeyW', 8)); console.log('pedalled 8 s out:', JSON.stringify(await st())); await shot('2-out');
  await p.evaluate(() => ASBURY.sim('KeyA', 4)); await p.evaluate(() => ASBURY.sim('KeyW', 6)); console.log('turned and on:', JSON.stringify(await st())); await shot('3-turned');
  let minIn = 1, n = 0; for (let i = 0; i < 12; i++) { await p.evaluate(k => ASBURY.sim(k, 5), i % 3 === 2 ? 'KeyD' : 'KeyW'); const s = await st(); n++; if (!s.inLake) minIn = 0; }
  console.log('a minute of pedalling into whatever is ahead: always on the water?', minIn ? 'yes' : 'NO', JSON.stringify(await st())); await shot('4-later');
  await p.click('#act'); await p.waitForTimeout(600); console.log('back to the dock:', JSON.stringify(await st())); await shot('5-back');
};
