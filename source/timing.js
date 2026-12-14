/* ===== Jyotish Saathi – event timing from the Kundli =====
 * Finds the months when a life event is most likely, the way a Jyotishi does it:
 *  1. Vimshottari dasha: Mahadasha, Antardasha and Pratyantar lords that rule or sit in the houses of the event
 *  2. Transit of Jupiter (and Saturn: the "double transit") over those houses, from Lagna and from the Moon
 * Same chart + same question = same answer (no randomness).
 */
const Timing = (function () {
  const E = AstroEngine;
  const YRS = { Ketu: 7, Venus: 20, Sun: 6, Moon: 10, Mars: 7, Rahu: 18, Jupiter: 16, Saturn: 19, Mercury: 17 };
  const ORDER = E.DASHA_ORDER;
  const JUP_ASP = [1, 5, 7, 9], SAT_ASP = [1, 3, 7, 10];

  // houses: [main, ...supporting]; kar: natural significators; ok: dusthana houses that HELP this event
  const TOPICS = {
    promotion: { h: [10, 11], kar: ['Sun', 'Saturn'], ok: [6], months: 24 },
    jobchange: { h: [10, 6, 3, 11], kar: ['Saturn', 'Mercury'], ok: [6, 12], months: 24 },
    govtjob: { h: [10, 6, 11], kar: ['Sun', 'Mars'], ok: [6], months: 30 },
    business: { h: [7, 10, 11], kar: ['Mercury', 'Jupiter'], ok: [], months: 24 },
    marriage: { h: [7, 2, 11], kar: ['Venus', 'Jupiter'], ok: [], months: 36 },
    children: { h: [5, 9, 2, 11], kar: ['Jupiter'], ok: [], months: 36 },
    money: { h: [11, 2, 9], kar: ['Jupiter', 'Venus'], ok: [], months: 24 },
    property: { h: [4, 11, 2], kar: ['Mars', 'Venus'], ok: [], months: 30 },
    vehicle: { h: [4, 11], kar: ['Venus'], ok: [], months: 24 },
    abroad: { h: [12, 9, 3, 7], kar: ['Rahu', 'Moon'], ok: [12], months: 36 },
    education: { h: [5, 4, 9, 6], kar: ['Mercury', 'Jupiter'], ok: [6], months: 24 },
    health: { h: [1, 6, 8], kar: ['Sun', 'Moon'], ok: [6, 8], months: 18, care: true }
  };

  const lordOf = (ch, h) => E.SIGN_LORD[(ch.lagnaSign + h - 1) % 12];
  const houseOfSign = (ref, sign) => ((sign - ref + 12) % 12) + 1;
  const signOf = lon => Math.floor(lon / 30);

  /** How strongly a planet "speaks for" this event in this chart */
  function relevance(ch, T, gender) {
    const rel = {}, why = {};
    const add = (p, v, w) => { rel[p] = (rel[p] || 0) + v; if (w) (why[p] = why[p] || []).push(w); };
    T.h.forEach((h, i) => { add(lordOf(ch, h), i === 0 ? 1.2 : 0.6, { lord: h }); });
    ch.planets.forEach(p => { const i = T.h.indexOf(p.house); if (i >= 0) add(p.name, i === 0 ? 0.8 : 0.35, { inH: p.house }); });
    T.kar.forEach(k => { let w = 0.5; if (k === 'Venus' && T === TOPICS.marriage && gender === 'f') w = 0.3; if (k === 'Jupiter' && T === TOPICS.marriage && gender !== 'f') w = 0.25; add(k, w, { kar: 1 }); });
    if (T === TOPICS.marriage && gender === 'f') add('Jupiter', 0.25);
    // Rahu / Ketu give the results of their sign lord
    ['Rahu', 'Ketu'].forEach(n => { const p = ch.planets.find(x => x.name === n), disp = E.SIGN_LORD[p.sign]; if (rel[disp] > 0.5) add(n, 0.3); });
    // lords of 6, 8, 12 obstruct (unless that house helps this event)
    [6, 8, 12].forEach(h => { if (!T.ok.includes(h) && !T.h.includes(h)) add(lordOf(ch, h), h === 6 ? -0.3 : -0.5); });
    // dignity of each planet colours its period
    ch.planets.forEach(p => {
      const d = p.dignity, k = (d === 'ex' ? 0.35 : d === 'own' ? 0.25 : d === 'deb' ? -0.35 : 0) + (p.combust ? -0.2 : 0) + (p.vargottama ? 0.15 : 0);
      if (rel[p.name]) rel[p.name] += k * Math.sign(rel[p.name] || 1);
    });
    return { rel, why };
  }

  function periodsAt(ch, jd) {
    const md = ch.dasha.find(x => x.start <= jd && x.end > jd); if (!md) return null;
    const ad = md.sub.find(x => x.start <= jd && x.end > jd) || md.sub[0];
    // pratyantar: same sequence inside the antardasha, starting from its lord
    let s = ad.start, pd = null; const len = ad.end - ad.start, i0 = ORDER.indexOf(ad.lord);
    for (let j = 0; j < 9; j++) { const l = ORDER[(i0 + j) % 9], e = s + len * YRS[l] / 120; if (jd >= s && jd < e) { pd = { lord: l, start: s, end: e }; break; } s = e; }
    return { md, ad, pd: pd || { lord: ad.lord, start: ad.start, end: ad.end } };
  }

  const jupOn = (jHouse, target) => JUP_ASP.some(a => ((jHouse + a - 2) % 12) + 1 === target);
  const satOn = (sHouse, target) => SAT_ASP.some(a => ((sHouse + a - 2) % 12) + 1 === target);

  /** month samples (15th of each month) from this month */
  function months(nowJd, n) {
    const d = E.jdToLocal(nowJd, 5.5), out = [];
    for (let i = 0; i < n; i++) { const m0 = d.m - 1 + i, y = d.y + Math.floor(m0 / 12), m = (m0 % 12) + 1; out.push({ y, m, jd: E.jdFromLocal(y, m, 15, 12, 0, 5.5) }); }
    return out;
  }

  /**
   * topic: key of TOPICS. Returns { months:[{y,m,score,md,ad,pd,jup,sat}], windows:[{a,b,peak,score}], slow, rel, now }
   */
  function analyse(ch, topic, nowJd, gender) {
    const T = TOPICS[topic]; if (!T) return null;
    const { rel, why } = relevance(ch, T, gender), main = T.h[0];
    const R = p => rel[p] || 0;
    const ms = months(nowJd, T.months).map(o => {
      const per = periodsAt(ch, o.jd); if (!per) return null;
      const sp = E.sidereal(o.jd), jS = signOf(sp.Jupiter), sS = signOf(sp.Saturn);
      const jL = houseOfSign(ch.lagnaSign, jS), jM = houseOfSign(ch.moonSign, jS), sL = houseOfSign(ch.lagnaSign, sS), sM = houseOfSign(ch.moonSign, sS);
      let dasha = 1.0 * R(per.ad.lord) + 0.55 * R(per.md.lord) + 0.45 * R(per.pd.lord);
      if (per.ad.lord === per.md.lord) dasha += 0.1;
      let tr = 0; const jupHit = jupOn(jL, main), jupHitM = jupOn(jM, main), satHit = satOn(sL, main);
      if (jupHit) tr += 0.9; if (jupHitM) tr += 0.45;
      if (T.h.slice(1).some(h => jupOn(jL, h))) tr += 0.25;
      const lordSign = ch.planets.find(x => x.name === lordOf(ch, main)).sign;
      if (jS === lordSign) tr += 0.3;
      if (satHit && (jupHit || jupHitM)) tr += 0.5; else if (satHit) tr += T.care ? -0.3 : 0.15;
      if ([6, 8, 12].includes(jM) && !T.care) tr -= 0.3;
      const sade = [12, 1, 2].includes(sM);
      if (sade && !T.care) tr -= 0.2;
      let score = dasha + tr;
      if (T.care) {   // health: we look for periods that need care (6/8 activated, Saturn over Moon), score = need for care
        const careLords = [lordOf(ch, 6), lordOf(ch, 8), 'Saturn', 'Rahu'];
        score = [per.ad.lord, per.md.lord, per.pd.lord].reduce((a, l, i) => a + (careLords.includes(l) ? [1, 0.5, 0.4][i] : 0), 0) + (sade ? 0.6 : 0) + ([1, 8].includes(sL) ? 0.4 : 0) - (jupOn(jL, 1) ? 0.5 : 0);
      }
      return { ...o, score, md: per.md.lord, ad: per.ad.lord, pd: per.pd.lord, adEnd: per.ad.end, adStart: per.ad.start, jL, jM, sL, sM, jupHit: jupHit || jupHitM, satHit, sade };
    }).filter(Boolean);
    if (!ms.length) return null;
    // windows: months at or above 82% of the best (and above a floor), grouped; long runs trimmed around the peak
    const vals = ms.map(x => x.score), max = Math.max(...vals), min = Math.min(...vals);
    const cut = Math.max(max - (max - min) * 0.3, min + (max - min) * 0.55);
    const wins = []; let cur = null;
    ms.forEach((x, i) => {
      if (x.score >= cut) { if (cur && i - cur.bi <= 2) { cur.bi = i; } else { cur = { ai: i, bi: i }; wins.push(cur); } }
    });
    wins.forEach(w => {
      let pk = w.ai; for (let i = w.ai; i <= w.bi; i++) if (ms[i].score > ms[pk].score) pk = i;
      while (w.bi - w.ai > 4) { if (ms[w.ai].score <= ms[w.bi].score && w.ai < pk) w.ai++; else if (w.bi > pk) w.bi--; else w.ai++; }
      w.pk = pk; w.score = ms.slice(w.ai, w.bi + 1).reduce((a, x) => a + x.score, 0) / (w.bi - w.ai + 1);
    });
    wins.sort((a, b) => b.score - a.score || a.ai - b.ai);
    if (wins.length > 1 && wins[0].ai > 15) { const near = wins.find(w => w.ai <= 12 && w.score >= wins[0].score * 0.85); if (near) wins.splice(wins.indexOf(near), 1), wins.unshift(near); }
    const top = wins.slice(0, 3).map(w => ({ a: ms[w.ai], b: ms[w.bi], peak: ms[w.pk], score: w.score, ai: w.ai, bi: w.bi }));
    // slowest stretch (for advice), only if clearly lower
    let lo = 0; ms.forEach((x, i) => { if (x.score < ms[lo].score) lo = i; });
    const slowA = Math.max(0, lo - 1), slowB = Math.min(ms.length - 1, lo + 1);
    const k = T.care ? 1 : 1 + 0.2 * (T.h.length - 2), level = s => (s /= k) >= 2.5 ? 5 : s >= 1.9 ? 4 : s >= 1.3 ? 3 : s >= 0.7 ? 2 : 1;
    return { topic, T, months: ms, windows: top, level: top.length ? level(top[0].score) : 1, slow: max - ms[lo].score > 0.8 ? { a: ms[slowA], b: ms[slowB] } : null,
      now: ms[0], nowGood: ms[0].score >= cut, rel, why, lordMain: lordOf(ch, main), main, cut, max, min };
  }

  /** dates when Jupiter changes sign over the next n months (sidereal) */
  function jupiterIngresses(nowJd, n) {
    const out = []; let prev = signOf(E.sidereal(nowJd).Jupiter);
    for (let d = 1; d <= n * 30.5; d += 1) { const s = signOf(E.sidereal(nowJd + d).Jupiter); if (s !== prev) { out.push({ jd: nowJd + d, sign: s }); prev = s; } }
    return out;
  }

  return { TOPICS, analyse, periodsAt, lordOf, jupiterIngresses };
})();
