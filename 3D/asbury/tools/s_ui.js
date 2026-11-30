module.exports = async (p, shot, errs) => {
  await shot('1-start');
  await p.tap('#goWalk'); await p.waitForTimeout(2400); await shot('2-walk');
  await p.evaluate(() => ASBURY.openCard(ASBURY.PLACES.find(x => x.id === 'convention-hall'))); await p.waitForTimeout(400); await shot('3-card-walk');
  await p.tap('#cardX'); await p.tap('#nearBtn'); await p.waitForTimeout(400); await shot('4-near'); await p.tap('#nearX');
  await p.tap('#mapBtn'); await p.waitForTimeout(1500); await shot('5-map');
  await p.evaluate(() => ASBURY.PLACES.find(x => x.id === 'stone-pony').pin.el.click()); await p.waitForTimeout(700); await shot('6-card-map');
  await p.tap('#cardX'); await p.tap('#menuBtn'); await p.waitForTimeout(300); await shot('7-menu');
  await p.tap('#mList'); await p.waitForTimeout(300); await shot('8-list'); await p.tap('#list .x');
  await p.tap('#mapBtn'); await p.waitForTimeout(1200);
  await p.evaluate(() => { ASBURY.spawn(505.5, 30, -Math.PI / 2); ASBURY.sim('KeyW', 0.05); }); await p.waitForTimeout(700); await shot('9-booth');
  if (await p.isVisible('#act')) { await p.tap('#act'); await p.waitForTimeout(400); await shot('10-game-card'); }
  await p.evaluate(() => { ASBURY.spawn(523.6, 545.5, Math.PI / 2); ASBURY.sim('KeyW', 0.05); }); await p.waitForTimeout(600); if (await p.isVisible('#act')) { await p.tap('#act'); await p.waitForTimeout(400); await shot('11-ideas'); await p.tap('#ideasX'); }
  console.log('overlaps:', JSON.stringify(await p.evaluate(() => { const ids = ['loc', 'menuBtn', 'stick', 'side', 'mapbar']; const r = {}; for (const i of ids) { const e = document.getElementById(i), b = e.getBoundingClientRect(); r[i] = getComputedStyle(e).display === 'none' ? null : [Math.round(b.left), Math.round(b.top), Math.round(b.right), Math.round(b.bottom)]; } return r; })));
};
