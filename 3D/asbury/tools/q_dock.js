// The swan boat dock on Wesley Lake: can a visitor walk down from Lake Avenue and out to the end, and can they walk off the boards into the water? (must be: yes, and no)
//   node evalpage.js q_dock.js        every line should start with OK
module.exports = () => { const A = ASBURY, D = A.props.dock, T = A.town, out = []; if (!D) return 'no dock'; let fails = 0;
  const at = (o, d) => [D.u + D.nu * o + D.tu * d, D.v + D.nv * o + D.tv * d], od = () => { const du = A.pos.x - D.u, dv = -A.pos.z - D.v; return [du * D.nu + dv * D.nv, du * D.tu + dv * D.tv, A.pos.y]; };
  const walk = (o, d, ho, hd, secs) => { const [u, v] = at(o, d), hu = D.nu * ho + D.tu * hd, hv = D.nv * ho + D.tv * hd; A.spawn(u, v, Math.atan2(hu, -hv)); for (let i = 0; i < secs * 4; i++) A.sim('KeyW', 0.25); return od(); };   // set down at (o, d), walk the way (ho, hd) for secs
  const say = (label, ok, r) => { if (!ok) fails++; out.push((ok ? 'OK    ' : 'FAIL  ') + label + '   ended ' + r[0].toFixed(1) + ' m out, ' + r[1].toFixed(1) + ' m along, ' + r[2].toFixed(2) + ' m up'); };
  const wet = r => { const [u, v] = at(r[0], r[1]); return T.inLake(u, v); }, onBoards = r => (r[0] >= 1.25 && r[0] <= 7.75 && Math.abs(r[1]) <= 1.1) || (r[0] >= 7.65 && r[0] <= 9.6 && Math.abs(r[1]) <= 4.4);
  let r = walk(D.back - 1.5, 0, 1, 0, 14); say('from the Lake Avenue sidewalk straight out: reaches the head of the dock, standing on the boards', r[0] > 8.6 && onBoards(r) && Math.abs(r[2] - 0.3) < 0.02, r);
  r = walk(8.65, 0, 1, 0, 4); say('off the far end: stops on the boards', onBoards(r), r);
  r = walk(8.65, 0, 0, 1, 5); say('along the head one way: stops on the boards', onBoards(r) && r[1] > 3, r); r = walk(8.65, 0, 0, -1, 5); say('along the head the other way: stops on the boards', onBoards(r) && r[1] < -3, r);
  r = walk(4.5, 0, 0, 1, 4); say('off the side of the stem: stops on the boards', onBoards(r), r); r = walk(4.5, 0, 0, -1, 4); say('off the other side: stops on the boards', onBoards(r), r);
  r = walk(4.5, 0.6, 0.7, 0.7, 6); say('slantwise up the stem: stays on the boards', onBoards(r), r);
  r = walk(8.65, 3, -1, 0, 5); say('back toward the shore from the head, beside the stem: stays on the boards', onBoards(r), r);
  r = walk(9, 0, -1, 0, 14); say('from the head back to land', r[0] < -3 && !wet(r) && r[2] < 0.02, r);
  r = walk(-2.5, 2, 1, 0, 4); say('from the quay straight at the water, beside the dock: stays on land', !wet(r) && r[0] < 0.6, r); r = walk(-2.5, -6, 1, 0, 4); say('and at the end of the quay: stays on land', !wet(r) && r[0] < 0.6, r);
  r = walk(-2.5, -8, 0, 1, 8); say('along the quay past both tables: gets through', r[1] > 6, r);
  out.push(fails ? fails + ' FAILED' : 'all OK'); return out.join('\n'); };
