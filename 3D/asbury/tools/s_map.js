// the map with the Games filter, the list with games, Near Me with the closest game
module.exports = async (p, shot, errs) => {
  await p.tap('#goMap'); await p.waitForTimeout(2200); await shot('1-map');
  const chips = await p.$$eval('#mapbar .chip', els => els.map(e => e.textContent)); console.log('chips:', chips.join(' | '));
  await p.evaluate(() => [...document.querySelectorAll('#mapbar .chip')].find(c => c.textContent === 'Games').click()); await p.waitForTimeout(700); await shot('2-games');
  await p.evaluate(() => ASBURY.PLACES.length && [...document.querySelectorAll('.pin.game')].filter(e => !e.hidden)[0].click()); await p.waitForTimeout(600); await shot('3-game-card');
  await p.evaluate(() => { document.getElementById('cardX').click(); [...document.querySelectorAll('#mapbar .chip')].find(c => c.textContent === 'Everything').click(); }); 
  await p.evaluate(() => { ASBURY.mapv.d = 300; ASBURY.mapv.u = 500; ASBURY.mapv.v = 30; }); await p.waitForTimeout(900); await shot('4-zoomed');
  await p.tap('#menuBtn'); await p.waitForTimeout(250); await p.tap('#mList'); await p.waitForTimeout(300); await p.fill('#q', 'game'); await p.waitForTimeout(300); await shot('5-list');
  console.log('list:', await p.$eval('#listK', e => e.textContent), '| tiny now:', await p.$$eval('.pin.tiny', e => e.length));
  await p.tap('#list .x'); await p.tap('#mapBtn'); await p.waitForTimeout(1300); await p.evaluate(() => { ASBURY.spawn(505.5, 60, Math.PI); ASBURY.sim('KeyW', 0.05); }); await p.waitForTimeout(500); await p.tap('#nearBtn'); await p.waitForTimeout(400); await shot('6-near');
  console.log('near:', (await p.$eval('#live', e => e.textContent)).slice(0, 600));
};
