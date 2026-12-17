  /* ======================= SIMPLE READINGS: plain language, planet cards, one remedies card ======================= */
  const PLX = {   // look and plain meaning of each planet
    Sun:     { g: '☉', c: ['#FFD36B', '#F08A1C', '#A8460A'], gov: ['Confidence, father, government and respect', 'आत्मविश्वास, पिता, सरकार और मान-सम्मान'] },
    Moon:    { g: '☽', c: ['#FFFFFF', '#C9D3E6', '#7D8BA8'], gov: ['Mind, mother, peace and emotions', 'मन, माता, शांति और भावनाएँ'] },
    Mars:    { g: '♂', c: ['#FF8A70', '#D43A2A', '#7E1610'], gov: ['Energy, courage, land and brothers', 'ऊर्जा, साहस, ज़मीन और भाई'] },
    Mercury: { g: '☿', c: ['#9BE7B0', '#28A35A', '#0F5B2E'], gov: ['Intelligence, speech, business and studies', 'बुद्धि, वाणी, व्यापार और पढ़ाई'] },
    Jupiter: { g: '♃', c: ['#FFE89A', '#E0A916', '#8A5E00'], gov: ['Wisdom, children, wealth and blessings', 'ज्ञान, संतान, धन और आशीर्वाद'] },
    Venus:   { g: '♀', c: ['#FFD3E6', '#E06AA0', '#8E2B5C'], gov: ['Love, marriage, comfort and beauty', 'प्रेम, विवाह, सुख-सुविधा और सुंदरता'] },
    Saturn:  { g: '♄', c: ['#A9C0F5', '#3E5FB8', '#1A2C66'], gov: ['Hard work, career, discipline and patience', 'मेहनत, करियर, अनुशासन और धैर्य'] },
    Rahu:    { g: '☊', c: ['#C4C4D0', '#6A6A7A', '#2E2E38'], gov: ['Ambition, foreign lands, technology and sudden changes', 'महत्वाकांक्षा, विदेश, तकनीक और अचानक बदलाव'] },
    Ketu:    { g: '☋', c: ['#E8C9A3', '#A0703E', '#5A3A18'], gov: ['Spirituality, intuition and letting go', 'अध्यात्म, अंतर्ज्ञान और मोह से मुक्ति'] }
  };
  // where a planet sits, in plain words: "results come through …"
  const VIA = [
    ['your own effort and personality', 'आपकी अपनी मेहनत और व्यक्तित्व'], ['family, savings and your words', 'परिवार, बचत और आपकी वाणी'],
    ['your courage, travel, writing and siblings', 'आपके साहस, यात्रा, लेखन और भाई-बहनों'], ['home, property, mother and comforts', 'घर, संपत्ति, माता और सुख-सुविधा'],
    ['your intelligence, children and creative ideas', 'आपकी बुद्धि, संतान और रचनात्मक विचारों'], ['service, hard work and winning over competition', 'सेवा, मेहनत और प्रतिस्पर्धा जीतने'],
    ['partnership, your spouse and dealing with people', 'साझेदारी, जीवनसाथी और लोगों से मेलजोल'], ['sudden events – inheritance, insurance or hidden sources', 'अचानक होने वाली घटनाओं – विरासत, बीमा या छिपे स्रोतों'],
    ['luck, father, elders and dharma', 'भाग्य, पिता, बड़ों और धर्म'], ['your career and position', 'आपके करियर और पद'],
    ['income, friends and good contacts', 'आमदनी, दोस्तों और अच्छे संपर्कों'], ['distant places, abroad or spiritual work', 'दूर की जगहों, विदेश या आध्यात्मिक कार्यों']
  ];
  const ROLE = { 1: ['Health planet', 'स्वास्थ्य ग्रह'], 2: ['Savings planet', 'बचत ग्रह'], 4: ['Home planet', 'घर का ग्रह'], 5: ['Children & study planet', 'संतान-शिक्षा ग्रह'],
    7: ['Marriage planet', 'विवाह ग्रह'], 10: ['Career planet', 'करियर ग्रह'], 11: ['Income planet', 'आय ग्रह'], kar: ['Natural helper', 'स्वाभाविक सहायक'] };
  // structured remedies per planet, so they can be combined into one plan
  const REM = {
    Sun:     { day: ['Offer water to the rising Sun (Surya Arghya)', 'उगते सूर्य को जल चढ़ाएँ (सूर्य अर्घ्य)'], wd: 0, wk: ['Eat without salt or keep a light fast', 'नमक रहित भोजन या हल्का व्रत रखें'], m: 'ॐ घृणि सूर्याय नमः', daan: ['wheat, jaggery or copper', 'गेहूँ, गुड़ या तांबा'], also: ['Respect your father and seniors', 'पिता और वरिष्ठों का सम्मान करें'] },
    Moon:    { day: ['Drink water from a silver glass; keep the mind calm with 5 minutes of silence', 'चाँदी के गिलास से पानी पिएँ; 5 मिनट मौन रखकर मन शांत करें'], wd: 1, wk: ['Offer milk or water on the Shivling', 'शिवलिंग पर दूध या जल चढ़ाएँ'], m: 'ॐ सों सोमाय नमः', daan: ['rice, milk or white cloth', 'चावल, दूध या सफ़ेद वस्त्र'], also: ['Take your mother\'s blessings', 'माता का आशीर्वाद लें'] },
    Mars:    { day: ['Avoid anger; count to ten before you react', 'ग़ुस्से से बचें; प्रतिक्रिया से पहले दस तक गिनें'], wd: 2, wk: ['Read the Hanuman Chalisa', 'हनुमान चालीसा पढ़ें'], m: 'ॐ अं अंगारकाय नमः', daan: ['red lentils (masoor) or jaggery', 'मसूर दाल या गुड़'], also: ['Keep good relations with brothers', 'भाइयों से अच्छे संबंध रखें'] },
    Mercury: { day: ['Speak softly and keep your promises', 'मीठा बोलें और वादे निभाएँ'], wd: 3, wk: ['Feed green grass to a cow; worship Lord Ganesha', 'गाय को हरा चारा खिलाएँ; गणेश जी की पूजा करें'], m: 'ॐ बुं बुधाय नमः', daan: ['green moong dal or green vegetables', 'हरी मूंग दाल या हरी सब्ज़ी'], also: ['Help a student with books or fees', 'किसी विद्यार्थी की किताब या फ़ीस में मदद करें'] },
    Jupiter: { day: ['Apply a little haldi or kesar tilak', 'हल्दी या केसर का तिलक लगाएँ'], wd: 4, wk: ['Worship Lord Vishnu or a banana tree', 'भगवान विष्णु या केले के पेड़ की पूजा करें'], m: 'ॐ बृं बृहस्पतये नमः', daan: ['chana dal, turmeric or yellow sweets', 'चने की दाल, हल्दी या पीली मिठाई'], also: ['Respect teachers, elders and gurus', 'गुरुजनों और बड़ों का सम्मान करें'] },
    Venus:   { day: ['Keep yourself and your home clean and fragrant', 'ख़ुद को और घर को साफ़ व सुगंधित रखें'], wd: 5, wk: ['Offer white sweets to Maa Lakshmi', 'माँ लक्ष्मी को सफ़ेद मिठाई चढ़ाएँ'], m: 'ॐ शुं शुक्राय नमः', daan: ['rice, curd, sugar or white clothes', 'चावल, दही, चीनी या सफ़ेद वस्त्र'], also: ['Respect women in the family', 'परिवार की महिलाओं का सम्मान करें'] },
    Saturn:  { day: ['Be honest at work and kind to helpers and workers', 'काम में ईमानदार रहें और सहायकों-मज़दूरों से अच्छा व्यवहार करें'], wd: 6, wk: ['Light a mustard-oil diya under a peepal tree', 'पीपल के पेड़ के नीचे सरसों के तेल का दीया जलाएँ'], m: 'ॐ शं शनैश्चराय नमः', daan: ['black sesame, mustard oil or black blanket', 'काले तिल, सरसों का तेल या काला कंबल'], also: ['Help the elderly and the poor', 'बुज़ुर्गों और ग़रीबों की मदद करें'] },
    Rahu:    { day: ['Avoid alcohol, shortcuts and over-thinking', 'शराब, शॉर्टकट और ज़्यादा सोचने से बचें'], wd: 6, wk: ['Worship Maa Durga', 'माँ दुर्गा की पूजा करें'], m: 'ॐ रां राहवे नमः', daan: ['blue or black cloth, or coconut', 'नीला/काला वस्त्र या नारियल'], also: ['Feed stray dogs', 'आवारा कुत्तों को भोजन दें'] },
    Ketu:    { day: ['Sit quietly in meditation or prayer for 10 minutes', '10 मिनट शांत बैठकर ध्यान या प्रार्थना करें'], wd: 2, wk: ['Worship Lord Ganesha', 'गणेश जी की पूजा करें'], m: 'ॐ कें केतवे नमः', daan: ['a blanket or sesame laddoos', 'कंबल या तिल के लड्डू'], also: ['Feed dogs and help someone in need', 'कुत्तों को भोजन दें और ज़रूरतमंद की मदद करें'] }
  };
  const ST = {   // plain strength words
    5: ['Very strong', 'बहुत मज़बूत', 'vs'], 4: ['Strong', 'मज़बूत', 's'], 3: ['Average', 'सामान्य', 'a'], 2: ['Needs care', 'ध्यान चाहिए', 'w'], 1: ['Weak', 'कमज़ोर', 'vw']
  };
  const pLevel = x => { const v = planetStrength(x); return v >= 2 ? 5 : v >= 0.75 ? 4 : v >= -0.25 ? 3 : v >= -1.25 ? 2 : 1; };
  const stWord = l => pick(ST[l]);
  const stDots = l => `<span class="sdots l${l}">${[1, 2, 3, 4, 5].map(i => `<i class="${i <= l ? 'on' : ''}"></i>`).join('')}</span>`;
  let ORB_ID = 0;
  function planetOrb(n, size) {
    const P = PLX[n], id = 'po' + (++ORB_ID), s = size || 44;
    const ring = n === 'Saturn' ? `<ellipse cx="32" cy="34" rx="30" ry="8" fill="none" stroke="${P.c[0]}" stroke-width="3" opacity=".9" transform="rotate(-18 32 34)"/>` : '';
    return `<svg class="porb" width="${s}" height="${s}" viewBox="0 0 64 64" aria-hidden="true"><defs><radialGradient id="${id}" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="${P.c[0]}"/><stop offset=".55" stop-color="${P.c[1]}"/><stop offset="1" stop-color="${P.c[2]}"/></radialGradient></defs>
      <circle cx="32" cy="34" r="22" fill="url(#${id})"/><ellipse cx="25" cy="25" rx="8" ry="5" fill="#fff" opacity=".35"/>${ring}<text x="32" y="41" text-anchor="middle" font-size="21" font-weight="700" fill="${n === 'Moon' ? '#3A4560' : '#fff'}" style="paint-order:stroke;stroke:rgba(0,0,0,.18);stroke-width:1">${P.g}</text></svg>`;
  }

  /* ---------- "Your 9 planets" visual card ---------- */
  const PG = {
    title: ['Your 9 planets at a glance', 'आपके 9 ग्रह – एक नज़र में'],
    sub: ['Each planet looks after a part of your life. Strong planets help easily; planets that need care improve with the remedies below.', 'हर ग्रह जीवन के किसी हिस्से को संभालता है। मज़बूत ग्रह आसानी से मदद करते हैं; जिन्हें ध्यान चाहिए, वे नीचे दिए उपायों से बेहतर होते हैं।'],
    looks: ['Looks after', 'संभालता है'], sits: ['Works through', 'असर दिखाता है'], tap: ['Tap a planet to learn more', 'ज़्यादा जानने के लिए ग्रह दबाएँ']
  };
  function planetsGlance(ch) {
    const cards = ch.planets.map(x => {
      const l = pLevel(x);
      return `<button class="pcard" data-a="askQ" data-v="${esc(pick(['What is ', '']) + pName(x.name) + pick(['?', ' क्या है?']))}">
        ${planetOrb(x.name, 52)}<b>${pName(x.name)}</b><span class="spill st-${ST[l][2]}">${stWord(l)}</span>${stDots(l)}
        <small>${pick(PLX[x.name].gov)}</small></button>`;
    }).join('');
    return `<section class="card pglance"><h3>🪐 ${pick(PG.title)}</h3><p class="muted small">${pick(PG.sub)}</p><div class="pgrid">${cards}</div><p class="muted small center">👆 ${pick(PG.tap)}</p></section>`;
  }

  /* ---------- plain-language detail for one life area ---------- */
  const SD = {
    says: ['What your Kundli says', 'आपकी कुंडली क्या कहती है'], planets: ['Planets behind this', 'इसके पीछे के ग्रह'],
    via: ['For you, {area} comes mainly through {via}.', 'आपके लिए {area} मुख्य रूप से {via} से जुड़ा है।'],
    via2: ['It is also linked with {via}.', 'साथ ही यह {via} से भी जुड़ा है।'],
    lvl: {
      5: ['{p}, your {role}, is very strong, so results come easily and last long.', 'आपका {role} {p} बहुत मज़बूत है, इसलिए फल आसानी से मिलते हैं और टिकते हैं।'],
      4: ['{p}, your {role}, is strong, so steady effort brings good results.', 'आपका {role} {p} मज़बूत है, इसलिए लगातार मेहनत से अच्छे फल मिलते हैं।'],
      3: ['{p}, your {role}, is average, so results depend on your effort and timing.', 'आपका {role} {p} सामान्य है, इसलिए फल आपकी मेहनत और सही समय पर निर्भर हैं।'],
      2: ['{p}, your {role}, needs some care, so results come with a little struggle. The remedies below help.', 'आपके {role} {p} को थोड़ा ध्यान चाहिए, इसलिए फल कुछ संघर्ष के साथ आते हैं। नीचे दिए उपाय मदद करते हैं।'],
      1: ['{p}, your {role}, is weak right now, so be patient. Results improve with age, effort and the remedies below.', 'आपका {role} {p} अभी कमज़ोर है, इसलिए धैर्य रखें। उम्र, मेहनत और नीचे दिए उपायों से फल बेहतर होते हैं।']
    },
    suddenNote: ['Expect some ups and downs here, but also chances that come suddenly.', 'यहाँ कुछ उतार-चढ़ाव रहेंगे, पर अचानक अच्छे मौक़े भी मिल सकते हैं।'],
    jup: ['🙏 Guru (Jupiter) blesses this part of your life – a sign of protection and growth.', '🙏 इस क्षेत्र पर गुरु (बृहस्पति) का आशीर्वाद है – यह सुरक्षा और उन्नति का संकेत है।'],
    sat: ['⏳ Shani (Saturn) watches this area – results come slowly but they last. Don\'t lose patience.', '⏳ इस क्षेत्र पर शनि की नज़र है – फल धीरे आते हैं पर टिकाऊ होते हैं। धैर्य न खोएँ।'],
    mars: ['🔥 Mangal (Mars) gives a lot of energy here – avoid haste and anger.', '🔥 यहाँ मंगल बहुत ऊर्जा देता है – जल्दबाज़ी और ग़ुस्से से बचें।'],
    whenT: ['When', 'कब'],
    nowOn: ['Right now (until {e}) this area is active for you – a good time to act.', 'अभी ({e} तक) यह क्षेत्र आपके लिए सक्रिय है – क़दम उठाने का अच्छा समय।'],
    nowPrep: ['Right now (until {e}) is a time to prepare and build for this area.', 'अभी ({e} तक) इस क्षेत्र के लिए तैयारी और नींव बनाने का समय है।'],
    best: ['Best time ahead: {s} – {e}', 'आने वाला सबसे अच्छा समय: {s} – {e}'],
    dashaSmall: ['Planet period now: {md} – {ad}', 'अभी की दशा: {md} – {ad}'],
    remLink: ['Remedies for this are in "Your remedies" below', 'इसके उपाय नीचे "आपके उपाय" में हैं'],
    tech: ['For astrologers: technical details', 'ज्योतिषियों के लिए: तकनीकी जानकारी']
  };
  const AREA_WORD = { career: ['your career', 'आपका करियर'], money: ['money', 'धन'], love: ['marriage and love', 'विवाह और प्रेम'], health: ['health', 'सेहत'], family: ['home and family happiness', 'घर और परिवार का सुख'], children: ['education and children', 'शिक्षा और संतान'] };
  function keyPlanets(ch, a) {
    const lordOf = h => E.SIGN_LORD[(ch.lagnaSign + h - 1) % 12], out = [];
    [...a.h].reverse().forEach(h => { const n = lordOf(h); if (!out.find(o => o.n === n)) out.push({ n, role: ROLE[h] || ROLE[1], h }); });
    if (a.kar && !out.find(o => o.n === a.kar)) out.push({ n: a.kar, role: ROLE.kar, kar: true });
    return out.slice(0, 3).map(o => Object.assign(o, { x: ch.planets.find(p => p.name === o.n) }));
  }
  function simpleDetail(ch, a, now, techHTML) {
    const hi = L(), kp = keyPlanets(ch, a);
    // planet chips
    const chips = `<div class="kplan">${kp.map(o => { const l = pLevel(o.x); return `<div class="kp">${planetOrb(o.n, 40)}<div><b>${pName(o.n)}</b><small>${pick(o.role)}</small><span class="spill st-${ST[l][2]}">${stWord(l)}</span></div></div>`; }).join('')}</div>`;
    // plain paragraph
    const main = kp.filter(o => !o.kar);
    const s = [];
    if (main[0]) s.push(pick(SD.via).replace('{area}', pick(AREA_WORD[a.k] || AREA_WORD.career)).replace('{via}', '<b>' + pick(VIA[main[0].x.house - 1]) + '</b>'));
    if (main[1] && main[1].x.house !== main[0].x.house) s.push(pick(SD.via2).replace('{via}', '<b>' + pick(VIA[main[1].x.house - 1]) + '</b>'));
    if (main.some(o => o.x.house === 8)) s.push(pick(SD.suddenNote));
    const p1 = s.join(' ');
    const p2 = kp.map(o => pick(SD.lvl[pLevel(o.x)]).replace('{p}', pName(o.n)).replace('{role}', hi ? pick(o.role) : pick(o.role).toLowerCase())).join(' ');
    const mh = a.h[a.h.length - 1], P = n => ch.planets.find(x => x.name === n), asp = n => { const x = P(n); return x.house !== mh && x.aspects.includes(mh); };
    const bless = [asp('Jupiter') ? pick(SD.jup) : '', asp('Saturn') ? pick(SD.sat) : '', asp('Mars') ? pick(SD.mars) : ''].filter(Boolean);
    // timing in plain words
    const md = ch.dasha.find(x => x.start <= now && x.end > now) || ch.dasha[0], ad = md.sub.find(x => x.start <= now && x.end > now) || md.sub[0];
    const lords = kp.map(o => o.n), active = lords.includes(md.lord) || lords.includes(ad.lord);
    const when = `<div class="wtl"><div class="wnow ${active ? 'on' : ''}"><span>${active ? '🟢' : '🟡'}</span><p>${pick(active ? SD.nowOn : SD.nowPrep).replace('{e}', fmtMonthYear(ad.end))}</p></div>
      ${a.period && !a.period.now ? `<div class="wbest"><span>⭐</span><p><b>${pick(SD.best).replace('{s}', fmtMonthYear(a.period.start)).replace('{e}', fmtMonthYear(a.period.end))}</b></p></div>` : ''}
      <small class="muted">${pick(SD.dashaSmall).replace('{md}', pName(md.lord)).replace('{ad}', pName(ad.lord))}</small></div>`;
    const tips = ((Y.tips[a.k] || {})[a.lvl] || Y.tipsGeneric[a.lvl]).map(pick);
    return `<details class="more"><summary><span data-less="${pick(Y.less)}">${pick(Y.more)}</span><i>⌄</i></summary><div class="more-b">
      <h4>🔭 ${pick(SD.says)}</h4>${chips}<p>${p1}</p><p>${p2}</p>${bless.map(x => `<p class="bless">${x}</p>`).join('')}
      <h4>🗓️ ${pick(SD.whenT)}</h4>${when}
      <h4>✅ ${pick(Y.d.todo)}</h4><ul class="list good">${tips.map(x => `<li>${ICON.check}<span>${x}</span></li>`).join('')}</ul>
      ${kp.some(o => pLevel(o.x) <= 2) ? `<p class="remlink">🪔 ${pick(SD.remLink)} ↓</p>` : ''}
      <details class="tech"><summary>🔬 ${pick(SD.tech)}</summary>${techHTML}</details></div></details>`;
  }

  /* ---------- one combined remedies card ---------- */
  const RT = {
    title: ['Your remedies (upay) – all in one place', 'आपके उपाय – सब एक जगह'],
    sub: ['Chosen for the planets that need support in your Kundli: {l}. Do what you can, with faith – even one remedy done regularly helps.', 'आपकी कुंडली में जिन ग्रहों को सहारा चाहिए, उनके लिए चुने गए: {l}। श्रद्धा से जितना हो सके करें – एक उपाय भी नियम से करने पर लाभ देता है।'],
    daily: ['Every day', 'रोज़'], weekly: ['Every week', 'हर हफ़्ते'], mantra: ['Mantra (108 times, or 11 if busy)', 'मंत्र (108 बार, या समय कम हो तो 11 बार)'], daan: ['Daan (give in charity)', 'दान'], good: ['Good habits that help', 'मददगार अच्छी आदतें'],
    onDay: ['On {d}', '{d} को'], helps: ['helps {a}', '{a} के लिए'], give: ['Give {x} on {d}', '{d} को {x} दान करें'],
    gem: ['Gemstone', 'रत्न'], gemTxt: ['Your lucky gemstone is {g}. Ask Saathi "Which gemstone suits my kundli?" for how to wear it.', 'आपका शुभ रत्न {g} है। पहनने का तरीका जानने के लिए साथी से पूछें "मेरी कुंडली के अनुसार कौन सा रत्न?"']
  };
  function remediesCard(ch, R) {
    const need = [];   // planets that need support, with the life areas they affect
    R.areas.forEach(a => keyPlanets(ch, a).forEach(o => { if (pLevel(o.x) <= 2) { let e = need.find(z => z.n === o.n); if (!e) need.push(e = { n: o.n, areas: [], lvl: pLevel(o.x) }); e.areas.push(a.k); } }));
    R.remedies.forEach(n => { if (!need.find(z => z.n === n)) need.push({ n, areas: [], lvl: pLevel(ch.planets.find(x => x.name === n)) }); });
    if (!need.length) need.push({ n: R.lagnaLord, areas: ['health'], lvl: 3 });
    // always give at least 2 planets: add the next-weakest key planets (average ones) if needed
    if (need.length < 2) R.areas.forEach(a => keyPlanets(ch, a).forEach(o => { const l = pLevel(o.x); if (l <= 3) { let e = need.find(z => z.n === o.n); if (!e) need.push(e = { n: o.n, areas: [], lvl: l }); if (!e.areas.includes(a.k)) e.areas.push(a.k); } }));
    need.sort((a, b) => a.lvl - b.lvl || b.areas.length - a.areas.length);
    const top = need.slice(0, 3);
    const AS = { career: ['career', 'करियर'], money: ['money', 'धन'], love: ['marriage', 'विवाह'], health: ['health', 'सेहत'], family: ['home', 'घर-परिवार'], children: ['children & studies', 'संतान-शिक्षा'] };
    const aw = k => pick(AS[k] || AS.career);
    const tag = z => z.areas.length ? ` <small class="muted">(${pick(RT.helps).replace('{a}', [...new Set(z.areas)].slice(0, 2).map(aw).join(', '))})</small>` : '';
    const li = (z, txt) => `<li>${planetOrb(z.n, 26)}<span>${txt}${tag(z)}</span></li>`;
    const wdName = d => pick(C.wd[d]);
    let gemLine = '';
    try { const set = gemSet(ch); if (set.main) gemLine = `<h4>💎 ${pick(RT.gem)}</h4><p>${pick(RT.gemTxt).replace('{g}', '<b>' + gemName(set.main.n) + '</b>')}</p>`; } catch (e) { }
    return `<div class="remall" id="remedies"><h3>🪔 ${pick(RT.title)}</h3>
      <div class="remwho">${top.map(z => `<span class="rw">${planetOrb(z.n, 30)}${pName(z.n)}</span>`).join('')}</div>
      <p class="muted small">${pick(RT.sub).replace('{l}', top.map(z => pName(z.n)).join(', '))}</p>
      <h4>☀️ ${pick(RT.daily)}</h4><ul class="rlist">${top.map(z => li(z, pick(REM[z.n].day))).join('')}</ul>
      <h4>📅 ${pick(RT.weekly)}</h4><ul class="rlist">${top.map(z => li(z, `<b>${pick(RT.onDay).replace('{d}', wdName(REM[z.n].wd))}:</b> ${pick(REM[z.n].wk)}`)).join('')}</ul>
      <h4>📿 ${pick(RT.mantra)}</h4><ul class="rlist">${top.map(z => li(z, `<b class="mtr">${REM[z.n].m}</b>`)).join('')}</ul>
      <h4>🎁 ${pick(RT.daan)}</h4><ul class="rlist">${top.map(z => li(z, pick(RT.give).replace('{x}', pick(REM[z.n].daan)).replace('{d}', wdName(REM[z.n].wd)))).join('')}</ul>
      <h4>🌱 ${pick(RT.good)}</h4><ul class="rlist">${top.map(z => li(z, pick(REM[z.n].also))).join('')}</ul>
      ${gemLine}</div>`;
  }
