  /* ======================= GEMSTONES + "WHAT IS" KNOWLEDGE (all offline: no AI call, no cost) ======================= */
  const GEM = {
    Sun: { n: ['Ruby', 'माणिक्य (माणिक)'], c: '#C8102E', re: /ruby|manik|manek|माणिक|मानिक/,
      fin: ['Ring finger', 'अनामिका (रिंग फ़िंगर)'], met: ['Gold or copper', 'सोना या तांबा'], day: ['Sunday, around sunrise', 'रविवार, सूर्योदय के समय'], wt: ['3 – 5 ratti', '3 – 5 रत्ती'],
      mantra: 'ॐ घृणि सूर्याय नमः', sub: ['Red Garnet or Sunstone', 'लाल गार्नेट (तामड़ा) या सूर्यकांत मणि'],
      ben: ['Confidence, leadership, respect, support from government and seniors, and a good bond with the father.', 'आत्मविश्वास, नेतृत्व, मान-सम्मान, सरकार और वरिष्ठों से सहयोग, और पिता से अच्छे संबंध।'] },
    Moon: { n: ['Pearl', 'मोती'], c: '#EDE6DA', re: /pearl|\bmoti\b|मोती/,
      fin: ['Little finger', 'कनिष्ठा (छोटी उंगली)'], met: ['Silver', 'चाँदी'], day: ['Monday morning', 'सोमवार सुबह'], wt: ['4 – 6 ratti', '4 – 6 रत्ती'],
      mantra: 'ॐ सों सोमाय नमः', sub: ['Moonstone', 'चंद्रकांत मणि (मूनस्टोन)'],
      ben: ['A calm mind, better sleep, emotional balance and a close bond with the mother.', 'शांत मन, अच्छी नींद, भावनात्मक संतुलन और माँ से गहरा रिश्ता।'] },
    Mars: { n: ['Red Coral', 'मूंगा'], c: '#E0533D', re: /coral|moonga|munga|मूंगा|मूँगा/,
      fin: ['Ring finger', 'अनामिका (रिंग फ़िंगर)'], met: ['Gold or copper', 'सोना या तांबा'], day: ['Tuesday morning', 'मंगलवार सुबह'], wt: ['6 – 9 ratti', '6 – 9 रत्ती'],
      mantra: 'ॐ अं अंगारकाय नमः', sub: ['Carnelian (red agate)', 'कार्नेलियन (लाल अकीक)'],
      ben: ['Courage, energy, quick decisions, success with land and property, and support from siblings.', 'साहस, ऊर्जा, जल्दी निर्णय, ज़मीन-जायदाद में सफलता और भाई-बहनों का साथ।'] },
    Mercury: { n: ['Emerald', 'पन्ना'], c: '#1F9D55', re: /emerald|panna|पन्ना/,
      fin: ['Little finger', 'कनिष्ठा (छोटी उंगली)'], met: ['Gold or silver', 'सोना या चाँदी'], day: ['Wednesday morning', 'बुधवार सुबह'], wt: ['3 – 6 ratti', '3 – 6 रत्ती'],
      mantra: 'ॐ बुं बुधाय नमः', sub: ['Peridot or Green Onyx', 'पेरिडॉट या हरा ओनिक्स'],
      ben: ['Sharp mind, clear speech, success in business, accounts, writing and studies.', 'तेज़ बुद्धि, साफ़ वाणी, व्यापार, हिसाब-किताब, लेखन और पढ़ाई में सफलता।'] },
    Jupiter: { n: ['Yellow Sapphire', 'पुखराज'], c: '#F2C230', re: /yellow sapphire|pukhraj|pukhraaj|पुखराज|topaz/,
      fin: ['Index finger', 'तर्जनी (पहली उंगली)'], met: ['Gold', 'सोना'], day: ['Thursday morning', 'गुरुवार सुबह'], wt: ['3 – 5 ratti', '3 – 5 रत्ती'],
      mantra: 'ॐ बृं बृहस्पतये नमः', sub: ['Citrine (Sunela)', 'सुनैला (सिट्रीन)'],
      ben: ['Wisdom, respect, growth in wealth, blessings of children, and a happy marriage (especially for women).', 'ज्ञान, सम्मान, धन में वृद्धि, संतान सुख, और सुखी विवाह (विशेषकर महिलाओं के लिए)।'] },
    Venus: { n: ['Diamond or Opal', 'हीरा या ओपल'], c: '#DCE8F2', re: /diamond|heera|\bhira\b|opal|हीरा|ओपल|zircon|जरकन|white sapphire/,
      fin: ['Middle finger', 'मध्यमा (बीच की उंगली)'], met: ['Silver, platinum or white gold', 'चाँदी, प्लैटिनम या व्हाइट गोल्ड'], day: ['Friday morning', 'शुक्रवार सुबह'], wt: ['Diamond ½ – 1 carat, or Opal 3 – 6 carat', 'हीरा ½ – 1 कैरेट, या ओपल 3 – 6 कैरेट'],
      mantra: 'ॐ शुं शुक्राय नमः', sub: ['White Zircon or White Sapphire', 'सफ़ेद जरकन या सफ़ेद पुखराज'],
      ben: ['Love and harmony in marriage, comfort, beauty, art, vehicles and a good lifestyle.', 'विवाह में प्रेम और तालमेल, सुख-सुविधा, सुंदरता, कला, वाहन और अच्छी जीवनशैली।'] },
    Saturn: { n: ['Blue Sapphire', 'नीलम'], c: '#1E4FA8', re: /blue sapphire|sapphire|neelam|nilam|नीलम|amethyst|jamuniya|जामुनिया|katela|कटैला/,
      fin: ['Middle finger', 'मध्यमा (बीच की उंगली)'], met: ['Silver or panchdhatu', 'चाँदी या पंचधातु'], day: ['Saturday evening', 'शनिवार शाम'], wt: ['3 – 5 ratti', '3 – 5 रत्ती'],
      mantra: 'ॐ शं शनैश्चराय नमः', sub: ['Amethyst (Jamuniya / Katela)', 'जामुनिया (कटैला / एमेथिस्ट)'],
      ben: ['Discipline, steady career growth, success through hard work, and relief in Saturn periods.', 'अनुशासन, करियर में स्थिर उन्नति, मेहनत का पूरा फल, और शनि के समय में राहत।'],
      warn: ['Neelam is the fastest-acting gemstone. It suits some charts very well and others badly, so it is traditionally worn for a 3-day trial first.', 'नीलम सबसे तेज़ असर करने वाला रत्न है। किसी कुंडली में बहुत शुभ और किसी में नुकसानदायक होता है, इसलिए परंपरा में पहले 3 दिन परख कर पहना जाता है।'] },
    Rahu: { n: ['Hessonite', 'गोमेद'], c: '#B5651D', re: /hessonite|gomed|गोमेद/,
      fin: ['Middle finger', 'मध्यमा (बीच की उंगली)'], met: ['Silver or panchdhatu', 'चाँदी या पंचधातु'], day: ['Saturday evening', 'शनिवार शाम'], wt: ['5 – 7 ratti', '5 – 7 रत्ती'],
      mantra: 'ॐ रां राहवे नमः', sub: ['Orange Zircon', 'नारंगी जरकन'],
      ben: ['Clear thinking, protection from confusion and hidden enemies, and success in foreign, tech and politics.', 'स्पष्ट सोच, भ्रम और गुप्त शत्रुओं से रक्षा, और विदेश, तकनीक व राजनीति में सफलता।'] },
    Ketu: { n: ["Cat's Eye", 'लहसुनिया'], c: '#9C9A5C', re: /cat'?s ?eye|lehsuniya|lahsuniya|lehsunia|लहसुनिया|vaidurya|वैदूर्य/,
      fin: ['Little finger', 'कनिष्ठा (छोटी उंगली)'], met: ['Silver or panchdhatu', 'चाँदी या पंचधातु'], day: ['Tuesday', 'मंगलवार'], wt: ['3 – 5 ratti', '3 – 5 रत्ती'],
      mantra: 'ॐ कें केतवे नमः', sub: ["Tiger's Eye", 'टाइगर आई'],
      ben: ['Intuition, spiritual growth, protection from sudden troubles and focus in research.', 'अंतर्ज्ञान, आध्यात्मिक उन्नति, अचानक परेशानियों से रक्षा और शोध में एकाग्रता।'] }
  };
  const GT_ = {
    title: ['Your gemstone', 'आपका रत्न'], sub: ['Chosen from your Lagna and house lords', 'आपके लग्न और भाव स्वामियों से चुना गया'],
    yours: ['Your main gemstone', 'आपका मुख्य रत्न'], support: ['Also helpful', 'यह भी शुभ'], avoid: ['Avoid', 'न पहनें'],
    why1: ['{p} is your Lagna lord, the planet of your whole life. Its stone is your life-stone.', '{p} आपके लग्नेश हैं, यानी पूरे जीवन के ग्रह। इनका रत्न आपका जीवन रत्न है।'],
    why5: ['{p} rules your {h}, a lucky house.', '{p} आपके {h} के स्वामी हैं, जो शुभ भाव है।'],
    whyBad: ['{p} rules your {h}, a difficult house, so its stone can increase trouble.', '{p} आपके {h} के स्वामी हैं, जो कठिन भाव है, इसलिए इसका रत्न परेशानी बढ़ा सकता है।'],
    whyNode: ['Rahu and Ketu stones are worn only after an astrologer studies the full chart.', 'राहु-केतु के रत्न पूरी कुंडली देखकर ज्योतिषी की सलाह से ही पहने जाते हैं।'],
    whyMid: ['{p} rules your {h}. Its stone is neutral for you: wear only if an astrologer advises.', '{p} आपके {h} के स्वामी हैं। इनका रत्न आपके लिए सामान्य है: ज्योतिषी कहें तभी पहनें।'],
    weak: ['{p} is weak in your chart ({d}), so its stone gives it strength.', 'आपकी कुंडली में {p} कमज़ोर हैं ({d}), इसलिए इनका रत्न उन्हें बल देता है।'],
    deb: ['debilitated', 'नीच'], comb: ['close to the Sun', 'अस्त'],
    vBest: ['✅ Very good for you', '✅ आपके लिए बहुत शुभ'], vGood: ['✅ Good for you', '✅ आपके लिए शुभ'], vMid: ['⚖️ Neutral for you', '⚖️ आपके लिए सामान्य'],
    vNode: ['⚠️ Only with an astrologer\'s advice', '⚠️ केवल ज्योतिषी की सलाह से'], vBad: ['❌ Not advised for your kundli', '❌ आपकी कुंडली के लिए सलाह नहीं'],
    planet: ['Planet', 'ग्रह'], finger: ['Finger', 'उंगली'], metal: ['Metal', 'धातु'], day: ['Day', 'दिन'], weight: ['Weight', 'वज़न'], mantra: ['Mantra (108 times)', 'मंत्र (108 बार)'], subst: ['Lower-cost option', 'कम क़ीमत वाला विकल्प'],
    what: ['What is {g}?', '{g} क्या है?'], isGem: ['{g} is the gemstone of {p}.', '{g} {p} ग्रह का रत्न है।'], gives: ['It is worn for', 'इसे पहनने से'],
    forYou: ['For your kundli', 'आपकी कुंडली के लिए'], howWear: ['How to wear', 'कैसे पहनें'],
    care: ['Buy only a natural, untreated stone with a lab certificate. It should touch the skin. Before wearing, wash it in raw milk and Ganga jal and chant the mantra. A gemstone supports your effort; it does not replace a doctor or hard work.', 'केवल प्राकृतिक, बिना ट्रीटमेंट वाला, लैब सर्टिफ़िकेट वाला रत्न लें। रत्न त्वचा को छूना चाहिए। पहनने से पहले कच्चे दूध और गंगाजल से धोकर मंत्र जाप करें। रत्न आपकी मेहनत का साथ देता है, डॉक्टर या मेहनत की जगह नहीं लेता।'],
    insteadTry: ['Instead, your safe gemstone is {g} ({p}).', 'इसके बजाय आपका सुरक्षित रत्न {g} ({p}) है।'],
    forArea: ['For {a}, the planet to strengthen is {p}', '{a} के लिए {p} को बल देना है'],
    areaN: { career: ['career', 'करियर'], money: ['money', 'धन'], marriage: ['marriage', 'विवाह'], children: ['children', 'संतान'], study: ['studies', 'पढ़ाई'], health: ['health', 'सेहत'] },
    askMore: ['Know more', 'और जानें'], askNeelam: ['Neelam for me?', 'नीलम शुभ है?'],
    allGems: ['Other gemstones', 'दूसरे रत्न'], know9: ['Tap any gem to know if it suits you', 'कोई भी रत्न दबाएँ और जानें कि वह आपके लिए शुभ है या नहीं']
  };
  const gq = k => pick(GT_[k]);
  const HOUSE_ORD = h => pick(P_.ord[h - 1]) + ' ' + pick(['house', 'भाव']);

  // how good each planet's stone is for this chart
  function gemVerdict(ch, n) {
    const lordOf = h => E.SIGN_LORD[(ch.lagnaSign + h - 1) % 12];
    const rules = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].filter(h => lordOf(h) === n);
    const pl = (ch.planets || []).find(x => x.name === n) || {};
    const hs = hh => hh.map(HOUSE_ORD).join(pick([' and ', ' और ']));
    let v, why;
    if (n === 'Rahu' || n === 'Ketu') { v = 'node'; why = gq('whyNode'); }
    else if (rules.includes(1)) { v = 'best'; why = gq('why1').replace('{p}', pName(n)); }
    else if (rules.includes(5) || rules.includes(9)) { v = 'good'; why = gq('why5').replace('{p}', pName(n)).replace('{h}', hs(rules.filter(h => h === 5 || h === 9))); }
    else if (rules.some(h => h === 6 || h === 8 || h === 12)) { v = 'bad'; why = gq('whyBad').replace('{p}', pName(n)).replace('{h}', hs(rules.filter(h => h === 6 || h === 8 || h === 12))); }
    else { v = 'mid'; why = gq('whyMid').replace('{p}', pName(n)).replace('{h}', hs(rules)); }
    if ((v === 'best' || v === 'good') && (pl.dignity === 'deb' || pl.combust)) why += ' ' + gq('weak').replace('{p}', pName(n)).replace('{d}', gq(pl.dignity === 'deb' ? 'deb' : 'comb'));
    return { v, why, rank: { best: 0, good: 1, mid: 2, node: 3, bad: 4 }[v] };
  }
  const vLabel = v => gq({ best: 'vBest', good: 'vGood', mid: 'vMid', node: 'vNode', bad: 'vBad' }[v]);
  function gemSet(ch) {
    const all = Object.keys(GEM).map(n => Object.assign({ n }, gemVerdict(ch, n)));
    const main = all.find(x => x.v === 'best');
    const sup = all.filter(x => x.v === 'good');
    const bad = all.filter(x => x.v === 'bad');
    return { main, sup, bad, all };
  }
  const gemName = n => pick(GEM[n].n);
  const gemDot = n => `<span class="gdot" style="background:${GEM[n].c}"></span>`;
  function wearHTML(n) {
    const G = GEM[n];
    return `<div class="gwear"><div><span>${gq('finger')}</span><b>${pick(G.fin)}</b></div><div><span>${gq('metal')}</span><b>${pick(G.met)}</b></div><div><span>${gq('day')}</span><b>${pick(G.day)}</b></div><div><span>${gq('weight')}</span><b>${pick(G.wt)}</b></div></div>
      <div class="gmantra"><span>${gq('mantra')}</span><b>${G.mantra}</b></div><div class="small">💡 ${gq('subst')}: <b>${pick(G.sub)}</b></div>`;
  }
  function gemFind(s) { return Object.keys(GEM).find(n => GEM[n].re.test(s)); }

  // one gemstone explained + checked against the chart
  function gemAbout(p, n) {
    const ch = chartOf(p), G = GEM[n], vd = gemVerdict(ch, n);
    let h = `<div class="gem-ans"><div class="gh">${gemDot(n)}<div><b>${pick(G.n)}</b><small>${gq('isGem').replace('{g}', pick(G.n)).replace('{p}', pName(n))}</small></div></div>
      <p><b>${gq('gives')}:</b> ${pick(G.ben)}</p>${G.warn ? `<p class="gwarn">⚠️ ${pick(G.warn)}</p>` : ''}
      <div class="gverd v-${vd.v}"><span>${gq('forYou')}</span><b>${vLabel(vd.v)}</b><small>${vd.why}</small></div>`;
    if (vd.v === 'bad' || vd.v === 'node') { const m = gemSet(ch).main; if (m && m.n !== n) h += `<p>👉 ${gq('insteadTry').replace('{g}', '<b>' + gemName(m.n) + '</b>').replace('{p}', pName(m.n))}</p>`; }
    else h += `<h4>💍 ${gq('howWear')}</h4>${wearHTML(n)}`;
    h += `<p class="muted small">${gq('care')}</p></div>`;
    return { html: h, wide: true, chips: [['💎 ' + pick(['My gemstone', 'मेरा रत्न']), pick(['Which gemstone suits my kundli?', 'मेरी कुंडली के अनुसार कौन सा रत्न?'])]] };
  }
  // the personal set: main stone, helpful stones, stones to avoid
  function gemMine(p, area) {
    const ch = chartOf(p), set = gemSet(ch);
    const lordOf = h => E.SIGN_LORD[(ch.lagnaSign + h - 1) % 12];
    let lead = '';
    if (area) {
      const pl = { career: lordOf(10), money: lordOf(11), marriage: lordOf(7), children: lordOf(5), study: 'Mercury', health: lordOf(1) }[area];
      const vd = gemVerdict(ch, pl), ok = vd.v === 'best' || vd.v === 'good';
      lead = `<div class="gverd v-${vd.v}"><span>${gq('forArea').replace('{a}', pick(GT_.areaN[area])).replace('{p}', pName(pl))}</span><b>${gemDot(pl)} ${gemName(pl)} · ${vLabel(vd.v)}</b><small>${vd.why}</small></div>`;
      if (ok && set.main && pl !== set.main.n) lead += `<h4>💍 ${gq('howWear')}: ${gemName(pl)}</h4>${wearHTML(pl)}`;
      else if (!ok && set.main) lead += `<p>👉 ${pick(['For {a} too, your main gemstone works best:', '{a} के लिए भी आपका मुख्य रत्न ही सबसे अच्छा है:']).replace('{a}', pick(GT_.areaN[area]))}</p>`;
    }
    const m = set.main;
    let h = `<div class="gem-ans">${lead}<div class="gh">${gemDot(m.n)}<div><span class="tl">${gq('yours')}</span><b>${gemName(m.n)}</b><small>${pName(m.n)}</small></div></div><p class="small">${m.why}</p>
      <h4>💍 ${gq('howWear')}</h4>${wearHTML(m.n)}`;
    if (set.sup.length) h += `<p>🟢 <b>${gq('support')}:</b> ${set.sup.map(x => `${gemDot(x.n)}${gemName(x.n)} (${pName(x.n)})`).join(', ')}</p>`;
    if (set.bad.length) h += `<p>🔴 <b>${gq('avoid')}:</b> ${set.bad.map(x => `${gemDot(x.n)}${gemName(x.n)} (${pName(x.n)})`).join(', ')}</p>`;
    h += `<p class="muted small">${gq('care')}</p></div>`;
    const chips = ['Saturn', 'Jupiter', 'Venus', 'Moon', 'Mars', 'Mercury', 'Sun'].filter(n => n !== m.n).slice(0, 4).map(n => [gemName(n).split(' (')[0], pick(['What is ', '']) + gemName(n).split(' (')[0] + pick(['?', ' क्या है?'])]);
    return { html: h, wide: true, chips };
  }
  // home card
  function gemCard(p) {
    try {
      const ch = chartOf(p), set = gemSet(ch), m = set.main; if (!m) return '';
      const others = set.all.filter(x => x.n !== m.n).sort((a, b) => a.rank - b.rank).slice(0, 8);
      return `<section class="card gem-card"><div class="gc-top"><div class="gstone" style="--g:${GEM[m.n].c}"></div><div><div class="tl">💎 ${gq('title')}</div><h3>${gemName(m.n)}</h3><small>${pName(m.n)} · ${pick(GEM[m.n].fin)} · ${pick(GEM[m.n].day)}</small></div></div>
        <p class="small">${m.why}</p>
        <div class="row2"><button class="btn gold" data-a="askQ" data-v="${esc(pick(['Which gemstone suits my kundli?', 'मेरी कुंडली के अनुसार कौन सा रत्न?']))}">💍 ${gq('askMore')}</button><button class="btn ghost" data-a="askQ" data-v="${esc(pick(['Can I wear Neelam (Blue Sapphire)?', 'क्या मैं नीलम पहन सकता हूँ?']))}">🔵 ${gq('askNeelam')}</button></div>
        <div class="tl" style="margin-top:10px">${gq('allGems')} <small class="muted">· ${gq('know9')}</small></div>
        <div class="g9">${others.map(x => `<button data-a="askQ" data-v="${esc(pick(['What is ', '']) + gemName(x.n) + pick(['?', ' क्या है?']))}" class="v-${x.v}">${gemDot(x.n)}${esc(pick(GEM[x.n].n).split(' (')[0])}</button>`).join('')}</div></section>`;
    } catch (e) { return ''; }
  }

  /* ---------- "what is ..." glossary ---------- */
  const GLOSS = [
    [/kundli|kundali|horoscope chart|birth chart|janam ?patri|कुंडली|जन्मपत्री|जन्म पत्री/, ['A Kundli is a map of the sky at the exact moment and place you were born. It shows where the 9 planets sat in the 12 houses, and astrologers read your nature and the timing of life events from it.', 'कुंडली आपके जन्म के समय और स्थान पर आकाश का नक्शा है। इसमें 9 ग्रह 12 भावों में कहाँ थे, यह दिखता है, और इसी से स्वभाव और जीवन की घटनाओं का समय देखा जाता है।'], 'kundli'],
    [/lagna|ascendant|लग्न/, ['Lagna (ascendant) is the zodiac sign rising in the east when you were born. It is the 1st house: your body, nature and the lens for the whole chart.', 'लग्न वह राशि है जो आपके जन्म के समय पूर्व दिशा में उदय हो रही थी। यह पहला भाव है: आपका शरीर, स्वभाव और पूरी कुंडली का आधार।'], 'lagna'],
    [/nakshatra|नक्षत्र/, ['A Nakshatra is one of 27 star groups the Moon passes through. Your birth Nakshatra decides your dasha order, baby-name letters and guna milan.', 'नक्षत्र 27 तारा-समूह हैं जिनसे चंद्रमा गुज़रता है। जन्म नक्षत्र से दशा का क्रम, नाम का अक्षर और गुण मिलान तय होता है।'], 'nak'],
    [/rashi|moon sign|zodiac|राशि/, ['Rashi is your Moon sign: the zodiac sign the Moon was in at birth. Daily rashifal is read from it.', 'राशि आपकी चंद्र राशि है: जन्म के समय चंद्रमा जिस राशि में था। रोज़ का राशिफल इसी से देखा जाता है।'], 'rashi'],
    [/dasha|dasa|दशा/, ['Dasha is the planetary period running in your life. In the Vimshottari system each planet rules a span of years (Mahadasha), divided into smaller Antardashas. Events happen when the dasha and transits agree.', 'दशा आपके जीवन में चल रहा ग्रहों का समय है। विंशोत्तरी पद्धति में हर ग्रह कुछ वर्षों तक राज करता है (महादशा), जो छोटी अंतर्दशाओं में बँटती है। दशा और गोचर मिलें तब घटना होती है।'], 'dasha'],
    [/sade ?sati|sadesati|साढ़े ?साती|साढे ?साती/, ['Sade Sati is the 7½ years when Saturn passes over the sign before your Moon, your Moon sign and the one after. It brings hard work and lessons, and often stability after.', 'साढ़े साती वह 7½ साल का समय है जब शनि आपकी चंद्र राशि से पहले, उसी पर और उसके बाद की राशि से गुज़रते हैं। यह मेहनत और सीख का समय है, जिसके बाद अक्सर स्थिरता आती है।'], 'sade'],
    [/manglik|mangal dosh|kuja|मांगलिक|मंगल दोष/, ['A person is Manglik when Mars sits in the 1st, 2nd, 4th, 7th, 8th or 12th house. It is checked in marriage matching and often cancels by other factors.', 'जब मंगल पहले, दूसरे, चौथे, सातवें, आठवें या बारहवें भाव में हों तो व्यक्ति मांगलिक होता है। विवाह मिलान में यह देखा जाता है और कई बार दूसरे योगों से इसका दोष कट जाता है।'], 'manglik'],
    [/rahu ?kaa?l|राहु ?काल/, ['Rahu Kaal is a daily window of about 1½ hours ruled by Rahu. New work is avoided in it. It changes with sunrise and weekday.', 'राहु काल रोज़ लगभग डेढ़ घंटे का समय है जिस पर राहु का प्रभाव होता है। इसमें नया काम शुरू नहीं किया जाता। यह सूर्योदय और वार के साथ बदलता है।'], 'rahukaal'],
    [/panchang|पंचांग/, ['Panchang is the Hindu almanac with five parts of each day: tithi, vaar (weekday), nakshatra, yoga and karana. Muhurat and vrat dates come from it.', 'पंचांग हिंदू कैलेंडर है जिसमें हर दिन के पाँच अंग होते हैं: तिथि, वार, नक्षत्र, योग और करण। मुहूर्त और व्रत की तिथियाँ इसी से निकलती हैं।'], null],
    [/muhurat|muhurt|मुहूर्त/, ['A Muhurat is an auspicious time chosen from the Panchang to start important work: marriage, griha pravesh, buying a vehicle and more.', 'मुहूर्त पंचांग से चुना गया शुभ समय है, जिसमें विवाह, गृह प्रवेश, वाहन ख़रीद जैसे ज़रूरी काम शुरू किए जाते हैं।'], null],
    [/tithi|तिथि/, ['A Tithi is a lunar day, based on the angle between the Sun and Moon. There are 30 tithis in a lunar month, 15 in each paksha.', 'तिथि चंद्र दिवस है, जो सूर्य और चंद्रमा के बीच की दूरी से बनती है। एक चंद्र मास में 30 तिथियाँ होती हैं, हर पक्ष में 15।'], null],
    [/gochar|transit|गोचर/, ['Gochar (transit) is where the planets are moving today, compared with your birth chart. Jupiter and Saturn transits matter most for big events.', 'गोचर यह है कि आज ग्रह कहाँ चल रहे हैं, आपकी जन्म कुंडली की तुलना में। बड़ी घटनाओं के लिए गुरु और शनि का गोचर सबसे ज़रूरी है।'], null],
    [/navamsa|navamsha|d9|नवांश/, ['Navamsa (D9) is the chart made by dividing each sign into nine parts. It shows the strength of planets and is read closely for marriage.', 'नवांश (D9) हर राशि को नौ भागों में बाँटकर बनी कुंडली है। इससे ग्रहों का असली बल दिखता है और विवाह के लिए इसे ध्यान से देखा जाता है।'], null],
    [/rudraksh|रुद्राक्ष/, ['Rudraksha is the sacred seed of the Rudraksha tree, linked to Lord Shiva. It is worn for peace of mind and protection, and unlike gemstones it suits almost everyone. 5-mukhi Rudraksha is the most common and safe for all.', 'रुद्राक्ष रुद्राक्ष वृक्ष का पवित्र बीज है, जो भगवान शिव से जुड़ा है। इसे मन की शांति और रक्षा के लिए पहना जाता है, और रत्नों के विपरीत यह लगभग सभी को सूट करता है। पंचमुखी रुद्राक्ष सबसे आम है और सभी के लिए सुरक्षित है।'], null],
    [/\byoga\b|\byog\b|raj ?yog|योग/, ['In astrology a Yoga is a special combination of planets, like Raj Yoga (power and status) or Gajakesari Yoga (wisdom and respect).', 'ज्योतिष में योग ग्रहों का विशेष मेल है, जैसे राज योग (पद और प्रतिष्ठा) या गजकेसरी योग (ज्ञान और सम्मान)।'], 'yoga']
  ];
  const PL_RE = { Sun: /\bsun\b|surya|suraj|सूर्य|सूरज/, Moon: /\bmoon\b|chandra|chand|चंद्र|चाँद|चंद्रमा/, Mars: /\bmars\b|mangal|मंगल/, Mercury: /mercury|\bbudh\b|बुध/, Jupiter: /jupiter|\bguru\b|brihaspati|गुरु|बृहस्पति/, Venus: /venus|shukra|शुक्र/, Saturn: /saturn|shani|शनि/, Rahu: /\brahu\b|राहु/, Ketu: /\bketu\b|केतु/ };
  const ASK_WHAT = /what is|what's|what are|whats|meaning of|means|\bmeaning\b|explain|tell me about|kya hai|kya hota|kya hoti|kya he\b|kise kehte|matlab|क्या है|क्या होता|क्या होती|किसे कहते|मतलब|अर्थ|के बारे में/;
  function glossAnswer(p, s) {
    if (!ASK_WHAT.test(s)) return null;
    const ch = chartOf(p);
    for (const [re, txt, k] of GLOSS) if (re.test(s)) {
      let you = '';
      if (k === 'lagna') you = `${t('lagna')}: <b>${pick(C.rashi[ch.lagnaSign])}</b>`;
      else if (k === 'rashi') you = `${t('rashi')}: <b>${pick(C.rashi[ch.moonSign])}</b>`;
      else if (k === 'nak') you = `${t('nakshatra')}: <b>${pick(C.nak[ch.moonNak])}</b>`;
      else if (k === 'manglik') { const m = ch.manglik; you = `${t('manglik')}: <b>${(m.fromLagna || m.fromMoon) ? t('isManglik') : t('notManglik')}</b>`; }
      else if (k === 'dasha') { const now = jdNow(), md = ch.dasha.find(x => x.start <= now && x.end > now) || ch.dasha[0]; you = `${t('curMaha')}: <b>${pName(md.lord)}</b> (${t('till')} ${fmtMonthYear(md.end)})`; }
      else if (k === 'sade') { const ss = sadeSati(ch); you = `<b>${pick(ss.cur ? (ss.cur.type === 'sade' ? P_.sadeNow : P_.dhaiyaNow) : P_.sadeFree)}</b>`; }
      else if (k === 'rahukaal') { const r = prediction(p, 0); you = `${t('todayFor')}: <b>${fmtTime(r.pc.rahu.start, r.pl.tz)} – ${fmtTime(r.pc.rahu.end, r.pl.tz)}</b>`; }
      return { html: `📖 ${pick(txt)}${you ? `<div class="gverd v-good"><span>${gq('forYou')}</span><b>${you}</b></div>` : ''}`, wide: !!you };
    }
    const pn = Object.keys(PL_RE).find(n => PL_RE[n].test(s));
    if (pn) {
      const pl = ch.planets.find(x => x.name === pn), vd = gemVerdict(ch, pn);
      return { html: `🪐 <b>${pName(pn)}</b>: ${pick(C.dashaMeaning[pn])}<br>${pick(['In your kundli it sits in your', 'आपकी कुंडली में यह'])} <b>${HOUSE_ORD(pl.house)}</b>${pick([' in ', ' में, '])}<b>${pick(C.rashi[pl.sign])}</b>${pick(['.', ' राशि में है।'])}<br>💎 ${gemDot(pn)}${gemName(pn)} · ${vLabel(vd.v)}`, chips: [['💎 ' + gemName(pn), pick(['What is ', '']) + gemName(pn) + pick(['?', ' क्या है?'])]] };
    }
    return null;
  }

  /* ---------- friendly answer for questions outside the kundli ---------- */
  function generalAnswer(p) {
    const ch = chartOf(p), now = jdNow(), r = prediction(p, 0);
    const md = ch.dasha.find(x => x.start <= now && x.end > now) || ch.dasha[0];
    const cats = QCATS.slice(0, 5).map(c => [c.i + ' ' + pick(c.n), '__cat:' + c.k]);
    return { html: `🙏 ${pick(['That is outside what a kundli can show, so I won\'t guess. But here is what your stars say right now:', 'यह बात कुंडली से नहीं देखी जा सकती, इसलिए मैं अंदाज़ा नहीं लगाऊँगा। पर अभी आपके सितारे यह कहते हैं:'])}
      <br><br>🔭 ${pick(['You are in', 'आपकी'])} <b>${pName(md.lord)} ${pick(['Mahadasha', 'महादशा'])}</b>${pick(['', ' चल रही है'])}: ${pick(C.dashaMeaning[md.lord])}
      <br>📅 ${t('todayFor')}: <b>${pick(C.dayLabel[r.score])}</b> ${'★'.repeat(r.score)}${'☆'.repeat(5 - r.score)} · 🎨 ${pick(r.lucky)}
      <br><br>${pick(['Ask me about any of these and I will give you exact months from your kundli:', 'इनमें से कुछ भी पूछें, मैं आपकी कुंडली से सटीक महीने बताऊँगा:'])}`, chips: cats.concat([['📋 ' + q_('more'), '__topics']]) };
  }

  /* ---------- gemstone router used by the chat ---------- */
  const GEM_WORD = /gem|ratna|\bratn|stone|रत्न|\bनग\b|पत्थर|anguthi|अंगूठी|\bring\b|pehen|pehan|पहन|wear/;
  function gemAnswer(p, s) {
    if (/kidney|gall|पथरी|pathri/.test(s)) return null;
    const n = gemFind(s);
    if (n) return gemAbout(p, n);
    if (!GEM_WORD.test(s) || (/wear|pehen|pehan|पहन|\bring\b/.test(s) && !/gem|ratna|stone|रत्न|नग|पत्थर/.test(s))) return null;
    const area = /career|job|naukri|नौकरी|करियर|business|व्यापार|promotion|प्रमोशन/.test(s) ? 'career' : /money|paisa|dhan|धन|पैसा|wealth|income/.test(s) ? 'money'
      : /marri|shaadi|shadi|vivah|विवाह|शादी|love|प्रेम/.test(s) ? 'marriage' : /child|santan|संतान|बच्च|baby/.test(s) ? 'children'
      : /study|exam|padhai|पढ़ाई|परीक्षा|education/.test(s) ? 'study' : /health|sehat|सेहत|स्वास्थ्य/.test(s) ? 'health' : null;
    return gemMine(p, area);
  }
