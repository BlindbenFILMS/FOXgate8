module.exports = () => { const F = ASBURY.forest, T = ASBURY.town, cam = ASBURY.camera.clone(), out = [];
  const pts = []; for (const t of T.trees) if ((pts.length + 1) * 9 < T.trees.indexOf(t) + 9) pts.push([t.u + 3, t.v + 2]);   // a place beside every ninth tree: where trees are, which is the worst case
  const run = (label, n, m, y) => { F.lod(n, m); let sum = 0, mx = 0, mxAt = null, nearMx = 0, midMx = 0; const all = [];
    for (const [u, v] of pts) { cam.position.set(u, y, -v); cam.updateMatrixWorld(); F.tick(cam); const s = F.stats(); sum += s.triangles; all.push(s.triangles); if (s.triangles > mx) { mx = s.triangles; mxAt = [Math.round(u), Math.round(v), s.near, s.mid]; } nearMx = Math.max(nearMx, s.near); midMx = Math.max(midMx, s.mid); }
    all.sort((a, b) => a - b); out.push(label.padEnd(26) + ' mean ' + Math.round(sum / pts.length) + '  median ' + all[all.length >> 1] + '  95% ' + all[Math.floor(all.length * 0.95)] + '  worst ' + mx + ' at ' + JSON.stringify(mxAt) + '  most near ' + nearMx + ' most mid ' + midMx); };
  run('phone 30/140', 30, 140, 1.9); run('desktop 70/250', 70, 250, 1.9); run('poor 0/60', 0, 60, 1.9); run('map view (300 m up)', 30, 140, 300);
  cam.position.set(509, 1.9, 292); cam.updateMatrixWorld(); F.lod(30, 140); F.tick(cam); out.push('boardwalk start: ' + JSON.stringify(F.stats()) + '  samples ' + pts.length);
  return out.join('\n'); };
