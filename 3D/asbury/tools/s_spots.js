// the places you hear as you pass (2 Dec 2026): stand at each and listen (levels from a tap on the speakers, one-shots from snd.played); ends with the church bells (ASBURY.ring(3)) at Trinity Church
//   node play.js /tmp/x 900 560 "" s_spots.js
module.exports = async (p, shot, errs) => {
  await p.addInitScript(() => { const orig = AudioNode.prototype.connect; AudioNode.prototype.connect = function (dest, ...r) { if (dest instanceof AudioDestinationNode && !this.__tapped) { this.__tapped = true; const c = this.context; const T = window.__tap = window.__tap || (() => { const sp = c.createChannelSplitter(2), L = c.createAnalyser(), R = c.createAnalyser(); L.fftSize = R.fftSize = 4096; orig.call(sp, L, 0); orig.call(sp, R, 1); const mix = c.createGain(); mix.channelCount = 2; mix.channelCountMode = 'explicit'; orig.call(mix, sp); return { mix, L, R }; })(); orig.call(this, T.mix); } return orig.call(this, dest, ...r); };
    window.__lv = () => { const T = window.__tap; if (!T) return null; const m = a => { const b = new Float32Array(a.fftSize); a.getFloatTimeDomainData(b); let s = 0; for (const x of b) s += x * x; return Math.sqrt(s / b.length); }; return [m(T.L), m(T.R)]; }; });
  await p.reload({ waitUntil: 'load' }); await p.waitForFunction(() => window.ASBURY); await p.waitForTimeout(1200); await p.click('#goWalk'); await p.waitForTimeout(2500);
  await p.waitForFunction(() => ASBURY.snd.recorded.length >= 17, null, { timeout: 20000 }).catch(() => console.log('recordings loaded:', 'timeout'));
  console.log('recordings:', await p.evaluate(() => ASBURY.snd.recorded.join(' ')));
  const at = async (label, u, v, yaw, secs = 20, ex = '') => { await p.evaluate(([u, v, yaw]) => { if (typeof u === 'string') { const pl = ASBURY.PLACES.find(q => q.id === u); ASBURY.goTo(pl, true); } else { ASBURY.spawn(u, v, yaw); ASBURY.sim('KeyW', 0.03); } }, [u, v, yaw]); await p.waitForTimeout(400); const t0 = await p.evaluate(() => ASBURY.snd.played.length ? ASBURY.snd.played.slice(-1)[0][3] : 0); let sumL = 0, sumR = 0, k = 0;
    for (let i = 0; i < secs * 4; i++) { const l = await p.evaluate(() => window.__lv()); if (l) { sumL += l[0]; sumR += l[1]; k++; } await p.waitForTimeout(250); }
    const got = await p.evaluate(t0 => ASBURY.snd.played.filter(x => x[3] > t0 + 0.05).map(x => x[0] + '@' + x[1] + (x[2] ? (x[2] > 0 ? 'R' : 'L') + Math.abs(x[2]) : '')), t0);
    const heard = await p.evaluate(() => { const u = ASBURY.pos.x, v = -ASBURY.pos.z, h = ASBURY.heard(u, v); return Object.fromEntries(Object.entries(h).filter(([k, x]) => /Dist|cicada|crowd|park/.test(k) && x < 900).map(([k, x]) => [k, +x.toFixed(2)])); });
    console.log(label, JSON.stringify({ L: +(sumL / k).toFixed(4), R: +(sumR / k).toFixed(4), heard, played: got.join(' ') }), ex); };
  await at('Silverball (arcade):', 'silverball', 0, 0, 16);
  await at('Asbury Lanes (bowling):', 'asbury-lanes', 0, 0, 16);
  await at('Cafe Volan (espresso):', 'cafe-volan', 0, 0, 16);
  await at('Mayfair Boardwalk Grill:', 'mayfair-boardwalk-grill', 0, 0, 6);
  await at('Little Andys Burgers:', 'little-andys-burgers', 0, 0, 6);
  await at('a shady street (6th Ave, west of Grand):', -150, 640, Math.PI / 2, 16);
  await at('Bond Street, a house street:', -10, 300, Math.PI, 12);
  await p.evaluate(() => { ASBURY.spawn(-128, -93, Math.PI / 2); ASBURY.sim('KeyW', 0.03); ASBURY.ring(3); });
  await at('Trinity Church, bells ring 3:', -128, -93, Math.PI / 2, 9);
};
