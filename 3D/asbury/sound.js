// ASBURY PARK · sound you can steer by, made in the browser (no audio files):
// the ocean (a low rumble plus the wash of the waves, which a phone speaker can play), louder as you near the water and always on the
// side the water is on, and a fairground waltz round the carousel.
//   const snd = makeSound();  snd.start() from a tap;  every frame snd.tick({ shoreDist, oceanPan, carouselDist });  snd.on(false) to hush
export function makeSound() {
  let ctx = null, sea = null, pan = null, organ = null, want = true, next = 0, step = 0, swell = null;
  // an original little waltz in C (melody notes as semitones from middle C, one per beat; null = rest)
  const TUNE = [4, 7, 12, 11, 7, 4, 2, 5, 9, 7, 5, 2, 0, 4, 7, 12, 16, 12, 11, 14, 11, 7, null, 7, 9, 12, 9, 7, 4, 7, 5, 2, -1, 0, null, null], BASS = [0, 7, 7, -5, 2, 2, 2, 9, 9, -5, 2, 2, 0, 7, 7, 0, 7, 7, -5, 2, 2, -5, 2, 2, 5, 12, 12, 0, 7, 7, -5, 2, 2, 0, 7, 7], BEAT = 0.3;   // oom-pah-pah under each bar of the tune
  function start() { if (ctx) { if (want) ctx.resume(); return; } const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return; ctx = new AC();
    const n = ctx.sampleRate * 4, buf = ctx.createBuffer(1, n, ctx.sampleRate), d = buf.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;   // plain noise; the filters below make the sea out of it
    const src = ctx.createBufferSource(); src.buffer = buf; src.loop = true; swell = ctx.createGain(); swell.gain.value = 0.55; sea = ctx.createGain(); sea.gain.value = 0; pan = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
    // the deep rumble (headphones, big speakers) …
    const low = ctx.createBiquadFilter(); low.type = 'lowpass'; low.frequency.value = 320; const lowG = ctx.createGain(); lowG.gain.value = 1.2; src.connect(low); low.connect(lowG); lowG.connect(swell);
    // … and the wash of the waves, in the range a phone's small speaker can play
    const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 450; const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2600; const wash = ctx.createGain(); wash.gain.value = 1.3; src.connect(hp); hp.connect(lp); lp.connect(wash); wash.connect(swell);
    // two slow swells that drift in and out of step, so the waves do not arrive like a metronome
    for (const [f, depth] of [[0.11, 0.32], [0.173, 0.13]]) { const lfo = ctx.createOscillator(), lg = ctx.createGain(); lfo.frequency.value = f; lg.gain.value = depth; lfo.connect(lg); lg.connect(swell.gain); lfo.start(); }
    swell.connect(sea); if (pan) { sea.connect(pan); pan.connect(ctx.destination); } else sea.connect(ctx.destination); src.start();
    organ = ctx.createGain(); organ.gain.value = 0; organ.connect(ctx.destination); if (!want) ctx.suspend(); }
  const note = (semi, t, len, type, vol) => { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.value = 261.63 * Math.pow(2, semi / 12); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.02); g.gain.exponentialRampToValueAtTime(0.001, t + len); o.connect(g); g.connect(organ); o.start(t); o.stop(t + len + 0.02); };
  function tick({ shoreDist = 999, oceanPan = 0, carouselDist = 999 } = {}) { if (!ctx || ctx.state !== 'running') return; const t = ctx.currentTime;
    const near = Math.max(0, Math.min(1, 1 - (shoreDist - 15) / 420)), c = Math.max(0, Math.min(1, 1 - (carouselDist - 6) / 38));
    sea.gain.setTargetAtTime((0.05 + near * near * 0.6) * (1 - 0.6 * c), t, 0.4); if (pan) pan.pan.setTargetAtTime(Math.max(-0.85, Math.min(0.85, oceanPan)), t, 0.25);   // quieter indoors by the carousel, so the music carries
    organ.gain.setTargetAtTime(c * c * 0.3, t, 0.3);
    if (c > 0) { if (next < t) next = t + 0.05; while (next < t + 0.25) { const m = TUNE[step % TUNE.length]; if (m != null) { note(m + 12, next, BEAT * 1.6, 'triangle', 0.5); note(m + 24, next, BEAT * 0.9, 'sine', 0.16); } note(BASS[step % BASS.length] - 12, next, BEAT * (step % 3 ? 0.5 : 1.4), 'square', step % 3 ? 0.07 : 0.13); next += BEAT; step++; } } else step = 0; }
  return { start, tick, on(v) { want = v; if (!ctx) return; if (v) ctx.resume(); else ctx.suspend(); }, get wanted() { return want; } };
}
