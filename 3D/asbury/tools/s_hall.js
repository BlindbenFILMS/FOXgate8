// the echo in a big hall (2 Dec 2026): the level just after you stop walking, against the level standing still, inside the Casino breezeway and outside on the boardwalk. Inside, the steps ring on above the hall's own sound; outside they do not.
//   node play.js /tmp/x 900 560 "" s_hall.js
module.exports = async (p, shot, errs) => {
  await p.addInitScript(() => { const orig = AudioNode.prototype.connect; AudioNode.prototype.connect = function (dest, ...r) { if (dest instanceof AudioDestinationNode && !this.__tapped) { this.__tapped = true; const c = this.context; const T = window.__tap = window.__tap || (() => { const a = c.createAnalyser(); a.fftSize = 2048; return a; })(); orig.call(this, T); } return orig.call(this, dest, ...r); };
    window.__lv = () => { const a = window.__tap; if (!a) return 0; const b = new Float32Array(a.fftSize); a.getFloatTimeDomainData(b); let s = 0; for (const x of b) s += x * x; return Math.sqrt(s / b.length); }; });
  await p.reload({ waitUntil: 'load' }); await p.waitForFunction(() => window.ASBURY); await p.waitForTimeout(1200); await p.click('#goWalk'); await p.waitForTimeout(3000);
  const trial = async (label, u, v, yaw) => { await p.evaluate(([u, v, yaw]) => { ASBURY.spawn(u, v, yaw); }, [u, v, yaw]); await p.waitForTimeout(1500);
    let floor = 0; for (let i = 0; i < 8; i++) { floor += await p.evaluate(() => window.__lv()); await p.waitForTimeout(60); } floor /= 8;
    const tails = []; for (let k = 0; k < 4; k++) { await p.evaluate(() => { ASBURY.held = true; }); for (let f = 0; f < 18; f++) await p.evaluate(() => { ASBURY.sim('KeyW', 1 / 30); ASBURY.film(1 / 30); }); await p.evaluate(() => { ASBURY.held = false; }); await p.waitForTimeout(250); let t = 0; for (let i = 0; i < 5; i++) { t += await p.evaluate(() => window.__lv()); await p.waitForTimeout(50); } tails.push(t / 5); await p.waitForTimeout(700); }
    const z = await p.evaluate(() => ASBURY.heard(ASBURY.pos.x, -ASBURY.pos.z).hall); console.log(label, JSON.stringify({ hall: z, floor: +floor.toFixed(4), afterSteps: tails.map(x => +x.toFixed(4)) })); };
  await trial('inside the Casino breezeway:', 497, -160, 0);
  await trial('outside on the boardwalk:', 505, 60, 0);
};
