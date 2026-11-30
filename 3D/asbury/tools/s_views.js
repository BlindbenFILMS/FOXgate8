const VIEWS = {
  conv: [[509, 9, -440], [507, 9, -520]], convAir: [[650, 70, -430], [530, 8, -545]], arcade: [[507, 3.2, -512], [507, 6, -560]], hall: [[522, 5, -545.5], [575, 7, -545.5]], hall2: [[566, 9, -520], [522, 4, -560]],
  paramount: [[428, 8, -544], [465, 9, -544]], casino: [[509, 6, 95], [509, 7, 150]], casinoIn: [[509.5, 4, 142], [492, 5, 185]], carousel: [[446, 9, 118], [456.5, 6, 165]], carouselIn: [[456.5, 3.2, 153.5], [456.5, 3.4, 170]],
  pav: [[513, 3, -288], [498, 3.6, -312]], hojo: [[516, 7, -500], [487, 4, -472]], pony: [[468, 5, -62], [432, 3, -80]], wonder: [[432, 6, -497], [427, 2.5, -468]], kiosk: [[512, 2.8, -262], [501, 2.4, -250]], marie: [[509, 2.6, -374], [497.5, 2, -386]],
  casinoAir: [[560, 60, 80], [480, 5, 170]], jetty: [[560, 14, -975], [600, 0, -996]], stage: [[402, 6, -66], [402, 4, -40]], bwNorth: [[509, 14, -140], [505, 4, -330]],
};
module.exports = async (p, shot, errs) => {
  const which = (process.env.VIEWS || Object.keys(VIEWS).join(',')).split(',');
  await p.evaluate(() => { document.querySelectorAll('#loc,#menuBtn,#side,#stick,#keys,#pins').forEach(e => e.style.visibility = 'hidden'); });
  for (const k of which) { const v = VIEWS[k]; await p.evaluate(v => { ASBURY.free = { p: v[0], l: v[1] }; }, v); await p.waitForTimeout(450); await shot(k); }
};
Object.assign(VIEWS, { booths: [[516, 3.2, -44], [501, 2.2, -18]], booths2: [[514, 5, -205], [500, 2, -235]], court: [[532, 4, -62], [556, 0, -86]], casinoBooths: [[492, 3, 186], [478, 2, 183]], surfFlag: [[588, 3, -288], [604, 0.5, -302]], beachAir: [[600, 45, -40], [540, 0, -110]] });
Object.assign(VIEWS, { lanes: [[262, 9, -352], [247, 6, -390]] });
