// a desktop walkthrough (mouse, no touch)
module.exports = async (p, shot, errs) => {
  await shot('1-start'); await p.click('#goWalk'); await p.waitForTimeout(2400);
  await p.evaluate(() => ASBURY.openCard(ASBURY.PLACES.find(x => x.id === 'convention-hall'))); await p.waitForTimeout(500); await shot('2-card-walk');
  await p.click('#cardX'); await p.click('#mapBtn'); await p.waitForTimeout(1600); await shot('3-map');
  await p.evaluate(() => ASBURY.PLACES.find(x => x.id === 'stone-pony').pin.el.click()); await p.waitForTimeout(700); await shot('4-card-map');
  await p.click('#cardX'); await p.click('#menuBtn'); await p.waitForTimeout(300); await p.click('#mPass'); await p.waitForTimeout(300); await shot('5-pass');
  await p.keyboard.press('Escape'); await p.keyboard.press('KeyM'); await p.waitForTimeout(1400); await p.keyboard.down('KeyW'); await p.waitForTimeout(1500); await p.keyboard.up('KeyW'); await shot('6-walked');
  console.log('where:', await p.evaluate(() => document.getElementById('locA').textContent + ' | ' + document.getElementById('locB').textContent + ' | mode ' + ASBURY.mode));
};
