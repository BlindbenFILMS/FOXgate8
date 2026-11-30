// "Start where I am": the phone's location drops you in the town (here: in front of the Stone Pony), then out of town
module.exports = async (p, shot, errs) => {
  const ctx = p.context(); await ctx.grantPermissions(['geolocation']); await ctx.setGeolocation({ latitude: 40.219905, longitude: -74.000772 });
  await shot('1-start'); await p.tap('#goHere'); await p.waitForTimeout(2500); await shot('2-here');
  console.log('in town →', await p.evaluate(() => JSON.stringify({ mode: ASBURY.mode, u: Math.round(ASBURY.pos.x), v: Math.round(-ASBURY.pos.z), intro: document.getElementById('intro').style.display, near: document.getElementById('near').classList.contains('on'), first: document.querySelector('#nearList button span').textContent, loc: document.getElementById('locA').textContent + ' | ' + document.getElementById('locB').textContent })));
  await ctx.setGeolocation({ latitude: 40.7128, longitude: -74.006 }); await p.reload({ waitUntil: 'load' }); await p.waitForFunction(() => window.ASBURY); await p.waitForTimeout(1500); await p.tap('#goHere'); await p.waitForTimeout(1500);
  console.log('out of town →', await p.evaluate(() => JSON.stringify({ mode: ASBURY.mode, intro: document.getElementById('intro').style.display, toast: document.getElementById('toast').textContent })));
};
