// the Boardwalk Pass: a game reports a result and its Back button, a stamp is earned, the pass shows it
module.exports = async (p, shot, errs) => {
  await p.evaluate(() => { try { localStorage.removeItem('asbury.pass'); } catch (e) {} }); await p.reload({ waitUntil: 'load' }); await p.waitForFunction(() => window.ASBURY); await p.addStyleTag({ content: '.box,.drawer,.sheet,#game,.btn,.chip,.pin .lab{opacity:.999}' }); await p.waitForTimeout(1200);
  await p.tap('#goWalk'); await p.waitForTimeout(2200);
  await p.evaluate(() => { ASBURY.spawn(505.5, 30, -Math.PI / 2); ASBURY.sim('KeyW', 0.05); }); await p.waitForTimeout(600);
  await p.tap('#act'); await p.waitForTimeout(300); console.log('card stat before:', await p.$eval('#cardStat', e => e.textContent));
  await p.evaluate(() => [...document.querySelectorAll('#cardRow .btn')].find(b => /^Play/.test(b.textContent)).click());
  await p.waitForTimeout(7000); const fr = p.frames().find(f => /Whack/.test(f.url())); console.log('frame:', fr ? 'ok' : 'none');
  await fr.evaluate(() => parent.postMessage({ type: '8gates:minigame', game: 'tavernMoles', action: 'result', score: 1240, gold: 12, medal: 'silver' }, '*')); await p.waitForTimeout(200);
  console.log('still open after a result:', await p.evaluate(() => document.getElementById('game').classList.contains('on')));
  await fr.evaluate(() => parent.postMessage({ type: '8gates:minigame', game: 'tavernMoles', action: 'back' }, '*')); await p.waitForTimeout(900);
  console.log('open after Back:', await p.evaluate(() => document.getElementById('game').classList.contains('on')), '| toast:', await p.$eval('#toast', e => e.style.display + ' ' + e.textContent), '| card stat:', await p.$eval('#cardStat', e => e.textContent), '| saved:', await p.evaluate(() => localStorage.getItem('asbury.pass')));
  await shot('1-after-game');
  await p.tap('#cardX'); await p.tap('#menuBtn'); await p.waitForTimeout(300); await shot('2-menu'); await p.tap('#mPass'); await p.waitForTimeout(400); await shot('3-pass');
  console.log('pass:', await p.$eval('#passK', e => e.textContent), '|', await p.$eval('#reward', e => e.textContent), '| first stamp label:', await p.$eval('#stamps button.got', e => e.getAttribute('aria-label')));
  await p.evaluate(() => { const o = JSON.parse(localStorage.getItem('asbury.pass')); for (const id of ['balloon-pop', 'pinball', 'bowling', 'volleyball']) o[id] = { n: 1 }; o.pinball.best = 48200; localStorage.setItem('asbury.pass', JSON.stringify(o)); });
  await p.reload({ waitUntil: 'load' }); await p.waitForFunction(() => window.ASBURY); await p.addStyleTag({ content: '.box,.drawer,.sheet,#game,.btn,.chip,.pin .lab{opacity:.999}' }); await p.waitForTimeout(1200);
  await p.tap('#goWalk'); await p.waitForTimeout(2000); await p.tap('#menuBtn'); await p.waitForTimeout(300); await p.tap('#mPass'); await p.waitForTimeout(400); await shot('4-pass-won');
  console.log('pass:', await p.$eval('#passK', e => e.textContent), '|', await p.$eval('#reward', e => e.textContent));
  await p.evaluate(() => document.querySelector('#stamps button:nth-child(18)').click()); await p.waitForTimeout(500); console.log('tapped stamp 18 → card:', await p.$eval('#cardName', e => e.textContent), '| drawer open:', await p.evaluate(() => document.getElementById('pass').classList.contains('on'))); await shot('5-from-stamp');
};
