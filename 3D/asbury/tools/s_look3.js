// downtown and the streets: the real walking camera and two views from the air
module.exports = async (p, shot, errs) => {
  const tap = async s => { try { await p.tap(s); } catch (e) { await p.click(s); } };
  await tap('#goWalk'); await p.waitForTimeout(2200);
  const at = async (id, name) => { await p.evaluate(id => ASBURY.goTo(ASBURY.PLACES.find(x => x.id === id), true), id); await p.waitForTimeout(700); await p.evaluate(() => document.getElementById('cardX').click()); await p.waitForTimeout(500); await shot(name); };
  const only = (process.env.ONLY || '').split(',').filter(Boolean), want = n => !only.length || only.includes(n);
  if (want('1')) await at('taka', '1-taka'); if (want('2')) await at('parlor-gallery', '2-parlor');
  const free = async (pp, l, name) => { await p.evaluate(([pp, l]) => { ASBURY.free = { p: pp, l }; }, [pp, l]); await p.waitForTimeout(800); await shot(name); };
  if (want('3')) await free([-250, 30, 520], [-330, 4, 600], '3-cookman-air'); if (want('4')) await free([-300, 6, 596], [-360, 5, 604], '4-cookman-street'); if (want('5')) await free([120, 45, 330], [200, 0, 250], '5-houses'); if (want('6')) await free([420, 60, -150], [480, 0, -250], '6-front');
  await p.evaluate(() => { ASBURY.free = null; });
};
