// the public places: the two filters on the map, a card, GO THERE to each one, and that you stand in the open when you get there
//   node tools/play.js /tmp/out 390 844 "" tools/s_civic.js
module.exports = async (p, shot, errs) => {
  await p.tap('#goMap'); await p.waitForTimeout(2000); await p.evaluate(() => { ASBURY.mapv.u = -250; ASBURY.mapv.v = -60; ASBURY.mapv.d = 1500; });   // the whole town west of the boardwalk on the screen
  const chip = t => p.evaluate(t => [...document.querySelectorAll('#mapbar .chip')].find(c => c.textContent === t).click(), t), shown = () => p.$$eval('#pins .pin.place:not([hidden])', e => e.length);
  await chip('Town services'); await p.waitForTimeout(900); const a = await shown(); await shot('1-town-services');
  await chip('Places of worship'); await p.waitForTimeout(900); const b = await shown(); await shot('2-places-of-worship');
  const want = await p.evaluate(() => ['civic', 'worship'].map(c => ASBURY.PLACES.filter(q => q.c === c).length));
  console.log((a === want[0] && b === want[1] ? 'OK    ' : 'FAIL  ') + 'pins on the map: ' + a + ' town services (' + want[0] + '), ' + b + ' places of worship (' + want[1] + ')');
  await p.evaluate(() => ASBURY.openCard(ASBURY.PLACES.find(q => q.id === 'post-office'))); await p.waitForTimeout(500); await shot('3-card');
  console.log('card: ' + (await p.$eval('#card', e => e.innerText)).replace(/\s*\n\s*/g, ' | ').slice(0, 260));
  await p.evaluate(() => { document.getElementById('cardX').click(); [...document.querySelectorAll('#mapbar .chip')].find(c => c.textContent === 'Everything').click(); });
  const res = await p.evaluate(async () => { const A = ASBURY, out = [], wait = ms => new Promise(r => setTimeout(r, ms)); let bad = 0;
    for (const q of A.PLACES.filter(q => q.c === 'civic' || q.c === 'worship')) { A.goTo(q); await wait(350); const u = A.pos.x, v = -A.pos.z, d = Math.hypot(u - q.spot.u, v - q.spot.v), stuck = A.town.blocked(u, v, 0.35), ok = A.mode === 'walk' && !stuck && d < 12; if (!ok) bad++;
      out.push((ok ? 'OK    ' : 'FAIL  ') + q.id.padEnd(20) + ' you stand ' + d.toFixed(1) + ' m from its sign' + (stuck ? ', INSIDE SOMETHING' : '')); } out.push(bad ? bad + ' FAILED' : 'all OK'); return out.join('\n'); });
  console.log(res); await p.waitForTimeout(900); await shot('4-arrived');
};
