// walks straight at every public building (civic.js) from eight sides: you must stop outside its walls, never end up inside one,
// and be able to turn round and walk away again.      node evalpage.js q_civic.js      ("inside" and "caught" must be 0)
module.exports = () => { const A = ASBURY, T = A.town, out = [], bad = [];
  const SITES = [['Municipal Complex', -541, -531], ['train station', -547.5, -630.5], ['Post Office', -524, -419], ['firehouse', -453, -87], ['library', -118, -41], ['Trinity', -132, -82], ['Methodist', -59, 45], ['First Baptist', -135, 204], ['Atonement', 88, -38], ['United Fellowship', -262, 277], ['French Baptist', -24.5, -152.5], ['La Senda', -50, -183], ['Cathedral Assembly', -49, 397.5], ['Holy Spirit', -393, 165]];
  const inPoly = (u, v, p) => { let c = false; for (let i = 0, n = p.length, j = n - 2; i < n; j = i, i += 2) if ((p[i + 1] > v) !== (p[j + 1] > v) && u < (p[j] - p[i]) * (v - p[i + 1]) / (p[j + 1] - p[i + 1]) + p[i]) c = !c; return c; };
  const within = (u, v) => { for (const i of T.near(u, v, 1, [])) { const o = T.obstacles[i]; if (!o.off && o.pts.length >= 6 && (o.kind === 'h' || o.kind === 'b') && inPoly(u, v, o.pts)) return true; } return false; };
  for (const [name, cu, cv] of SITES) { let tried = 0, stopped = 0, passed = 0;
    for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4 + 0.07, du = Math.sin(a), dv = Math.cos(a), su = cu - du * 42, sv = cv - dv * 42; if (within(su, sv) || T.clearance(su, sv, 2) < 0.6 || T.inLake(su, sv)) continue; tried++;
      const yaw = Math.atan2(du, -dv); A.spawn(su, sv, yaw); A.cam.yaw = yaw; A.cam.lastLook = 1e9; A.sim('KeyW', 9); const u = A.pos.x, v = -A.pos.z, went = Math.hypot(u - su, v - sv);
      if (within(u, v)) { bad.push('INSIDE a wall at ' + u.toFixed(1) + ',' + v.toFixed(1) + ' walking at ' + name + ' from ' + su.toFixed(0) + ',' + sv.toFixed(0)); continue; }
      if (went > 52) { passed++; continue; }     // slid round the corner and went on: fine
      A.spawn(u, v, yaw + Math.PI); A.cam.yaw = yaw + Math.PI; A.cam.lastLook = 1e9; A.sim('KeyW', 1.5); const back = Math.hypot(A.pos.x - u, -A.pos.z - v);
      if (back < 4) bad.push('CAUGHT at ' + u.toFixed(1) + ',' + v.toFixed(1) + ' by ' + name + ' (walked back only ' + back.toFixed(1) + ' m)'); else stopped++; }
    out.push(name.padEnd(20) + tried + ' walks at it: ' + stopped + ' stopped at a wall and walked away, ' + passed + ' slid past'); }
  out.push(bad.length ? bad.length + ' FAILED' : 'all OK: 0 inside, 0 caught'); return out.concat(bad.slice(0, 20)).join('\n'); };
