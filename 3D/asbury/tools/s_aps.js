// the crossing signal (2 Dec 2026): stand at the first traffic light pole, facing along its first street, and count the ticks each second (W = the walk sign is on for the way you face).
//   node play.js /tmp/x 900 560 "" s_aps.js        one tick a second; fast ticks for 6 s in every 24
module.exports = async (p, shot, errs) => {
  await p.addInitScript(() => { const st = AudioBufferSourceNode.prototype.start; window.__ticks = 0; AudioBufferSourceNode.prototype.start = function (...a) { if (this.buffer && this.buffer.duration < 0.02) window.__ticks++; return st.apply(this, a); }; });
  await p.reload({ waitUntil: 'load' }); await p.waitForFunction(() => window.ASBURY); await p.waitForTimeout(1200); await p.click('#goWalk'); await p.waitForTimeout(2500);
  const L = await p.evaluate(() => { const o = ASBURY.traffic._dbg.lit[0]; return { u: o.u, v: o.v, ta: o.x.ta }; });
  await p.evaluate(L => { ASBURY.spawn(L.u, L.v - 1.2, Math.atan2(L.ta[0], -L.ta[1])); }, L); await p.waitForTimeout(400);
  const out = []; for (let i = 0; i < 26; i++) { const a = await p.evaluate(() => { const t0 = window.__ticks; return [ASBURY.aps(), t0]; }); await p.waitForTimeout(1000); const t1 = await p.evaluate(() => window.__ticks); out.push((a[0] && a[0].walk ? 'W' : '-') + (t1 - a[1])); }
  console.log('ticks per second (W = walk sign on for the way you face):', out.join(' '), ' near', JSON.stringify(await p.evaluate(() => ASBURY.aps())));
};
