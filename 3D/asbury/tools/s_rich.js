// the "Shadows and fine detail" switch
module.exports = async (p, shot, errs) => {
  await p.tap('#goWalk'); await p.waitForTimeout(2400); await p.evaluate(() => { ASBURY.spawn(509, 392, Math.PI); ASBURY.sim('KeyW', 0.1); }); await p.waitForTimeout(800); await shot('on');
  await p.tap('#menuBtn'); await p.waitForTimeout(250); await p.tap('#mRich'); await p.waitForTimeout(300); console.log('menu says:', await p.$eval('#mRichS', e => e.textContent), '| toast:', await p.$eval('#toast', e => e.textContent), '| webdriver:', await p.evaluate(() => navigator.webdriver));
  await p.evaluate(() => document.querySelector('#menu .x').click()); await p.waitForTimeout(700); await shot('off');
  await p.reload({ waitUntil: 'load' }); await p.waitForFunction(() => window.ASBURY); await p.waitForTimeout(1200); console.log('after reload, menu says:', await p.$eval('#mRichS', e => e.textContent));
  await p.tap('#menuBtn'); await p.waitForTimeout(250); await shot('menu-on-start'); await p.tap('#mRich'); await p.waitForTimeout(300); console.log('switched back:', await p.$eval('#mRichS', e => e.textContent));
};
