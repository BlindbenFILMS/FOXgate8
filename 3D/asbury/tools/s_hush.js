// Does the sound stop when the map is not on the screen, and come back when it is? Checks the four guards in sound.js one at a time.
//   NODE_PATH=/opt/npm-tools/node_modules node play.js /tmp/x 390 844 "" s_hush.js        every line should start with OK
// It cannot hide a real window, so it puts a gate on the frames (hold = the page is not being drawn), a gate on the timers, can tell the page it is hidden, and can jump the page's clock forward.
module.exports = async (p, shot, errs) => {
  await p.addInitScript(() => {
    const conn = AudioNode.prototype.connect; AudioNode.prototype.connect = function (dest, ...r) { if (dest instanceof AudioDestinationNode) { window.__ctx = this.context; if (this.gain) window.__out = this; } else if (dest instanceof DynamicsCompressorNode && this.gain) window.__out = this; return conn.call(this, dest, ...r); };   // the master volume: the last gain before the speakers (or before the limiter in front of them)
    const raf = window.requestAnimationFrame.bind(window); let q = []; window.__hold = sessionStorage.getItem('hold') === '1';
    window.requestAnimationFrame = cb => { if (window.__hold) { q.push(cb); return 0; } return raf(cb); };
    window.__frames = n => { const a = q.splice(0, n == null ? q.length : n); a.forEach(cb => raf(cb)); return a.length; };   // let n held frames through (all of them if no n)
    const si = window.setInterval.bind(window); window.__noTimers = false; window.setInterval = (fn, ms, ...a) => si(() => { if (!window.__noTimers) fn(); }, ms, ...a);
    const pn = performance.now.bind(performance); let skew = 0; performance.now = () => pn() + skew; window.__skip = ms => { skew += ms; };   // jump the page's clock forward
    window.__hide = h => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => h }); Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => h ? 'hidden' : 'visible' }); document.dispatchEvent(new Event('visibilitychange')); };
  });
  const load = async () => { await p.reload({ waitUntil: 'load' }); await p.waitForFunction(() => window.ASBURY, null, { timeout: 120000, polling: 250 }); await p.waitForTimeout(1200); };   // (polling by timer: the usual frame polling would be caught by the gate)
  const S = () => p.evaluate(() => ({ st: ASBURY.snd.state, t: window.__ctx ? +window.__ctx.currentTime.toFixed(2) : -1, g: window.__out ? +window.__out.gain.value.toFixed(3) : -1 }));
  const watch = async (secs) => { const out = []; for (let i = 0; i < secs * 4; i++) { await p.waitForTimeout(250); out.push(await S()); } return out; };
  let fails = 0; const say = (label, ok, extra) => { if (!ok) fails++; console.log((ok ? 'OK    ' : 'FAIL  ') + label + (extra ? '   ' + (typeof extra === 'string' ? extra : JSON.stringify(extra)) : '')); };
  const where = async sel => { const b = await p.locator(sel).boundingBox(); return [b.x + b.width / 2, b.y + b.height / 2]; };

  await load(); say('before the first tap there is no sound engine', (await S()).st === 'none');
  await p.tap('#goWalk'); await p.waitForTimeout(2500); let a = await S(); say('after the tap: playing, volume open', a.st === 'running' && a.g > 0.9, a);

  // guard 1: the page is told it is hidden
  await p.evaluate(() => window.__hide(true)); await p.waitForTimeout(400); let b = await S(); await p.waitForTimeout(1500); let c = await S();
  say('page hidden: asleep inside 0.4 s, and the sound clock stands still', b.st === 'suspended' && c.st === 'suspended' && c.t === b.t, [b, c]);
  await p.evaluate(() => window.__hide(false)); const back = await watch(2); a = back[back.length - 1];
  say('page shown again: playing again, and the volume swells back in', a.st === 'running' && a.g > 0.9 && back.some(s => s.st === 'running' && s.g < 0.8), back.map(s => s.g).join(' '));

  // guard 2: no frames and no timers either. Only the sound clock is left: the volume must close by itself
  await p.evaluate(() => { window.__noTimers = true; window.__hold = true; }); let tr = await watch(4.5); const at = s => tr[Math.round(s * 4) - 1];
  say('no frames, timers held: volume still open after 1 s (a short hitch does not dip the sound)', at(1).g > 0.9, at(1));
  say('no frames, timers held: volume closed by itself by 3.5 s', at(3.5).g < 0.02 && at(4.5).g < 0.001, tr.map(s => s.g).join(' '));
  await p.evaluate(() => { window.__hold = false; window.__frames(); }); await p.waitForTimeout(1600); a = await S(); say('frames back: volume open again', a.st === 'running' && a.g > 0.9, a);

  // guard 3: no frames, timers running: the whole engine goes to sleep
  await p.evaluate(() => { window.__noTimers = false; window.__hold = true; }); tr = await watch(3.5); const i = tr.findIndex(s => s.st === 'suspended');
  say('no frames: engine asleep inside 2.5 s', i >= 0 && (i + 1) / 4 <= 2.5, i < 0 ? tr : 'asleep after ' + ((i + 1) / 4) + ' s');
  await p.evaluate(() => window.__frames(1)); await p.waitForTimeout(900); a = await S(); say('one stray frame does not wake it', a.st === 'suspended', a);
  await p.evaluate(() => { window.__hold = false; window.__frames(); }); await p.waitForTimeout(1600); a = await S(); say('frames back: playing again', a.st === 'running' && a.g > 0.9, a);

  // the sound switch still rules: off stays off through a hide and a show
  await p.tap('#menuBtn'); await p.waitForTimeout(250); await p.tap('#mSound'); await p.waitForTimeout(500); a = await S(); say('sound switched off: asleep', a.st === 'suspended', a);
  await p.evaluate(() => window.__hide(true)); await p.waitForTimeout(300); await p.evaluate(() => window.__hide(false)); await p.waitForTimeout(1200); a = await S(); say('hidden and shown while switched off: still asleep', a.st === 'suspended', a);
  await p.tap('#mSound'); await p.waitForTimeout(1500); a = await S(); say('switched back on: playing', a.st === 'running' && a.g > 0.9, a); await p.tap('#menu [data-close]'); await p.waitForTimeout(400);

  // guard 4: nobody at the map for ten minutes
  await p.evaluate(() => window.__skip(9 * 60e3)); await p.waitForTimeout(1500); a = await S(); say('nine minutes with no touch: still playing', a.st === 'running' && a.g > 0.9, a);
  await p.evaluate(() => window.__skip(2 * 60e3)); tr = await watch(8); const j = tr.findIndex(s => s.st === 'suspended');
  say('eleven minutes with no touch: fades out slowly, then asleep', tr[3].st === 'running' && tr[3].g < 0.75 && tr[3].g > 0.15 && j >= 0, tr.map(s => s.st === 'running' ? s.g : 'z').join(' '));
  await p.touchscreen.tap(200, 420); await p.waitForTimeout(1600); a = await S(); say('one touch: playing again', a.st === 'running' && a.g > 0.9, a);

  // a page that is never drawn at all (a hidden pane): a tap must not let any sound out
  await p.evaluate(() => sessionStorage.setItem('hold', '1')); await load(); const [x, y] = await where('#goWalk'); await p.touchscreen.tap(x, y); await p.waitForTimeout(1500); a = await S(); await p.waitForTimeout(1500); b = await S();
  say('never drawn, then tapped: no sound comes out (engine asleep, volume shut)', a.st === 'suspended' && b.st === 'suspended' && b.t === a.t && a.g === 0, [a, b]);
  await p.evaluate(() => { sessionStorage.removeItem('hold'); window.__hold = false; window.__frames(); }); await p.waitForTimeout(1800); a = await S(); say('then it is shown: the sound starts', a.st === 'running' && a.g > 0.9, a);
  console.log(fails ? fails + ' FAILED' : 'all OK');
};
