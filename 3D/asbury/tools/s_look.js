// how it looks: the real walking camera at a few spots, then two views from the air
module.exports = async (p, shot, errs) => {
  const tap = async s => { try { await p.tap(s); } catch (e) { await p.click(s); } };
  await tap('#goWalk'); await p.waitForTimeout(2400);
  const at = async (u, v, yaw, name, pitch) => { await p.evaluate(([u, v, yaw, pitch]) => { ASBURY.spawn(u, v, yaw); if (pitch != null) ASBURY.cam.pitch = pitch; ASBURY.sim('KeyW', 0.05); }, [u, v, yaw, pitch]); await p.waitForTimeout(900); await shot(name); };
  const only = (process.env.ONLY || '').split(',').filter(Boolean), want = n => !only.length || only.includes(n);
  if (want('1')) await at(509, 262, Math.PI, '1-walk-north');
  if (want('2')) await at(509.5, 300, -Math.PI / 2, '2-shopfronts');
  if (want('3')) await at(512, 420, -2.2, '3-corner');
  if (want('4')) await at(460, 300, Math.PI / 2, '4-ocean-ave-side');
  const free = async (pp, l, name) => { await p.evaluate(([pp, l]) => { ASBURY.free = { p: pp, l }; }, [pp, l]); await p.waitForTimeout(700); await shot(name); };
  if (want('5')) await free([560, 34, -250], [488, 6, -300], '5-air');
  if (want('6')) await free([530, 9, -362], [490, 5, -420], '6-low-air');
  if (want('7')) await free([330, 16, 560], [250, 4, 600], '7-downtown');
  await p.evaluate(() => { ASBURY.free = null; });
};
