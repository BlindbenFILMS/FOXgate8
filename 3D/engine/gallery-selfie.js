// (24 Nov, Ben) SELFIE SNAPSHOT: the SELFIE move takes a real photo of your fox in the gallery, puts it on a card that says
// "I LOVE the Blind Canvas Project Online Art Gallery!", and offers SHARE (the phone's own share sheet: Instagram, messages …)
// and SAVE (download to the phone / computer).
//   const S = setupSelfie({ G, logo: 'gallery/img/bcp_logo_white.webp', back: () => focusSomething() });
//   S.take()   call it at the "click" of the SELFIE move
const LINE = 'I LOVE the Blind Canvas Project Online Art Gallery!';
const SITE = 'https://blindbenfilms.github.io/FOXgate8/3D/gallery.html';   // always the public gallery (never a private ?admin link)
const W = 1080, H = 1350;

export function setupSelfie({ G, logo, back }) {
  const css = document.createElement('style');
  css.textContent = `
  #snapFlash { position:fixed; inset:0; z-index:60; background:#fff; opacity:0; pointer-events:none; transition:opacity .45s ease-out; }
  #snapPop { position:fixed; inset:0; z-index:61; display:none; align-items:center; justify-content:center; background:rgba(10,9,9,.78); padding:16px; }
  #snapPop .box { width:100%; max-width:420px; max-height:100%; overflow:auto; background:#201e1d; border:2px solid var(--ink); padding:14px; text-align:center; }
  #snapPop h2 { margin:0 0 10px; font:900 20px/1.1 var(--font); letter-spacing:.08em; text-transform:uppercase; color:var(--ink); }
  #snapPop img { display:block; width:100%; max-height:58vh; object-fit:contain; margin:0 auto 12px; background:#000; }
  #snapPop .row { display:grid; grid-template-columns:1fr 1fr; gap:8px; }
  #snapPop button { text-align:center; min-height:52px; border:2px solid var(--ink); background:transparent; color:var(--ink); font:800 14px/1 var(--font); letter-spacing:.08em; text-transform:uppercase; border-radius:0; cursor:pointer; }
  #snapPop button.go { background:var(--accent); border-color:var(--accent); color:#fff; }
  #snapPop button.close { grid-column:1 / -1; min-height:44px; font-size:12px; }
  #snapPop button:focus-visible { outline:2px solid var(--teal); outline-offset:2px; }
  #snapPop .tip { margin:10px 0 0; font:600 12px/1.35 var(--font); color:#b9b4b2; }`;
  document.head.appendChild(css);
  const flash = document.createElement('div'); flash.id = 'snapFlash'; flash.setAttribute('aria-hidden', 'true');
  const pop = document.createElement('div'); pop.id = 'snapPop'; pop.setAttribute('role', 'dialog'); pop.setAttribute('aria-modal', 'true'); pop.setAttribute('aria-label', 'Your selfie');
  pop.innerHTML = '<div class="box"><h2>Your selfie!</h2><img alt=""><div class="row"><button type="button" class="go" data-a="share">Share</button><button type="button" data-a="save">Save</button><button type="button" class="close" data-a="close">Close</button></div><p class="tip"></p></div>';
  document.body.append(flash, pop);
  const img = pop.querySelector('img'), shareB = pop.querySelector('[data-a=share]'), tip = pop.querySelector('.tip');
  let blob = null, url = null, busy = false;
  const logoImg = new Image(); logoImg.src = logo;

  function click() {   // a little camera shutter
    try { const A = window.__snapAC || (window.__snapAC = new (window.AudioContext || window.webkitAudioContext)()); const n = A.sampleRate * 0.09, b = A.createBuffer(1, n, A.sampleRate), d = b.getChannelData(0);
      for (let i = 0; i < n; i++) { const t = i / n; d[i] = (Math.random() * 2 - 1) * (t < 0.25 ? 1 : 0.35) * (1 - t); }
      const s = A.createBufferSource(), g = A.createGain(); g.gain.value = 0.35; s.buffer = b; s.connect(g).connect(A.destination); s.start(); } catch (e) {}
  }
  function wrap(c, text, max) { const out = []; let cur = ''; for (const w of text.split(' ')) { const t = cur ? cur + ' ' + w : w; if (c.measureText(t).width > max && cur) { out.push(cur); cur = w; } else cur = t; } if (cur) out.push(cur); return out; }

  async function card(shot) {
    try { await document.fonts.load('900 70px Archivo'); await document.fonts.load('700 30px Archivo'); } catch (e) {}
    const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const c = cv.getContext('2d');
    c.fillStyle = '#141312'; c.fillRect(0, 0, W, H);
    const s = Math.max(W / shot.width, H / shot.height); c.drawImage(shot, (W - shot.width * s) / 2, (H - shot.height * s) / 2, shot.width * s, shot.height * s);
    const g = c.createLinearGradient(0, H * 0.56, 0, H); g.addColorStop(0, 'rgba(20,19,18,0)'); g.addColorStop(0.42, 'rgba(20,19,18,.82)'); g.addColorStop(1, 'rgba(20,19,18,.96)');
    c.fillStyle = g; c.fillRect(0, H * 0.56, W, H * 0.44);
    // the words: "I LOVE the" / "Blind Canvas Project" (red) / "Online Art Gallery!"
    const F = '"Archivo", system-ui, sans-serif', X = 64, MAX = W - 2 * X;
    c.textBaseline = 'alphabetic'; c.shadowColor = 'rgba(0,0,0,.55)'; c.shadowBlur = 14;
    const parts = [['I LOVE the', '#ffffff', 74], ['Blind Canvas Project', '#ff4a2e', 88], ['Online Art Gallery!', '#ffffff', 74]];
    const lines = []; for (const [t, col, px] of parts) { c.font = '900 ' + px + 'px ' + F; let p = px; while (c.measureText(t).width > MAX && p > 40) { p -= 2; c.font = '900 ' + p + 'px ' + F; } lines.push([t, col, p]); }
    let y = H - 118 - lines.reduce((a, l) => a + l[2] * 1.06, 0) + lines[0][2];
    for (const [t, col, p] of lines) { c.font = '900 ' + p + 'px ' + F; c.fillStyle = col; c.fillText(t, X, y); y += p * 1.06; }
    c.shadowBlur = 0; c.font = '700 28px ' + F; c.fillStyle = '#d8d3d1'; c.fillText(SITE.replace('https://', ''), X, H - 58);
    c.fillStyle = '#ec3013'; c.fillRect(X, H - 40, 120, 6);   // a red underline, like the site
    // the Blind Canvas Project logo, top left on a dark plate
    if (logoImg.complete && logoImg.naturalWidth) { const L = 150, P = 18; c.fillStyle = 'rgba(20,19,18,.82)'; c.fillRect(40, 40, L + 2 * P, L + 2 * P); c.drawImage(logoImg, 40 + P, 40 + P, L, L); }
    return new Promise(res => cv.toBlob(b => res(b), 'image/jpeg', 0.9));
  }

  function open(b) {
    blob = b; if (url) URL.revokeObjectURL(url); url = URL.createObjectURL(b); img.src = url;
    img.alt = 'Your fox taking a selfie in the gallery, with the words: ' + LINE;
    const file = new File([b], 'blind-canvas-selfie.jpg', { type: 'image/jpeg' });
    const canFile = !!(navigator.canShare && navigator.canShare({ files: [file] }));
    shareB.style.display = canFile || navigator.share ? '' : 'none'; pop.querySelector('[data-a=save]').style.gridColumn = shareB.style.display === 'none' ? '1 / -1' : '';
    tip.textContent = /iPhone|iPad|iPod/.test(navigator.userAgent) ? 'To put it in your Photos: SHARE, then Save Image (or press and hold the picture).' : 'SAVE puts it in your downloads.';
    pop.style.display = 'flex'; (shareB.style.display === 'none' ? pop.querySelector('[data-a=save]') : shareB).focus();
    const live = document.getElementById('live'); if (live) live.textContent = 'Selfie taken! Share it or save it.';
  }
  function close() { pop.style.display = 'none'; if (back) back(); }

  pop.addEventListener('click', async e => {
    const a = e.target.closest('button') && e.target.closest('button').dataset.a; if (e.target === pop) return close(); if (!a || !blob) return;
    if (a === 'close') return close();
    if (a === 'save') { const l = document.createElement('a'); l.href = url; l.download = 'blind-canvas-selfie.jpg'; document.body.appendChild(l); l.click(); l.remove(); return; }
    if (a === 'share') {
      const file = new File([blob], 'blind-canvas-selfie.jpg', { type: 'image/jpeg' });
      try { if (navigator.canShare && navigator.canShare({ files: [file] })) await navigator.share({ files: [file], title: 'Blind Canvas Project', text: LINE + ' ' + SITE });
        else await navigator.share({ title: 'Blind Canvas Project', text: LINE, url: SITE }); } catch (err) { /* closed the share sheet */ }
    }
  });
  addEventListener('keydown', e => { if (e.key === 'Escape' && pop.style.display === 'flex') { e.stopPropagation(); close(); } }, true);

  async function take() {
    if (busy) return; busy = true;
    try { const shot = G.selfie(); if (!shot) return;
      click(); flash.style.transition = 'none'; flash.style.opacity = '0.9'; requestAnimationFrame(() => { flash.style.transition = ''; flash.style.opacity = '0'; });
      const b = await card(shot); if (!b) return;
      setTimeout(() => open(b), 900);   // let the fox finish the move (looks at the phone and laughs) first
    } finally { setTimeout(() => { busy = false; }, 1000); }
  }
  return { take, open, close };
}
