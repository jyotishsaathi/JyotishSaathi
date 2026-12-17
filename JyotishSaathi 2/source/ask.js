  /* ======================= ASK SAATHI: kundli-based timing answers, prompt library, question packs ======================= */
  const QA = {
    free: ['{n} free questions left', '{n} मुफ़्त सवाल बाकी'], left: ['{n} questions left', '{n} सवाल बाकी'], unl: ['Unlimited', 'असीमित'],
    likely: ['Most likely', 'सबसे संभावित समय'], peak: ['strongest in', 'सबसे प्रबल'], strength: ['Strength', 'योग की शक्ति'],
    lvl: [['Weak: your effort matters more', 'कमज़ोर: मेहनत ज़्यादा ज़रूरी'], ['Mild', 'हल्का'], ['Good', 'अच्छा'], ['Strong', 'प्रबल'], ['Very strong', 'बहुत प्रबल']],
    care: [['Mild', 'हल्की'], ['Mild', 'हल्की'], ['Moderate', 'मध्यम'], ['Higher', 'अधिक'], ['Higher', 'अधिक']],
    why: ['Why Saathi says this', 'साथी ऐसा क्यों कह रहा है'],
    also: ['Also good', 'यह समय भी अच्छा'], slow: ['Slower stretch', 'धीमा समय'], slowTip: ['avoid big moves', 'बड़े फ़ैसले टालें'],
    nowGood: ['👉 You are in a favourable phase right now. Act on it.', '👉 अभी आपका अनुकूल समय चल रहा है। इसका लाभ उठाएँ।'],
    nowPrep: ['👉 Right now ({m}) is a preparation phase. Use it to get ready.', '👉 अभी ({m}) तैयारी का समय है। इसे तैयारी में लगाएँ।'],
    todo: ['What to do', 'क्या करें'], remedy: ['Remedy', 'उपाय'],
    bar: ['Your next {n} months', 'आपके अगले {n} महीने'], barKey: ['darker = more favourable', 'गहरा रंग = अधिक अनुकूल'], barKeyCare: ['darker = take more care', 'गहरा रंग = अधिक सावधानी'],
    basis: ['Read from your Vimshottari dasha and the transits of Jupiter and Saturn (Parashari method). Astrology shows the favourable time; your effort makes it happen.', 'आपकी विंशोत्तरी दशा और गुरु-शनि के गोचर से (पाराशरी पद्धति)। ज्योतिष शुभ समय बताता है, सफलता आपकी मेहनत से मिलती है।'],
    dashaWhy: ['{md}–{ad} period runs {a} – {b}', '{md}–{ad} की दशा {a} – {b} तक'],
    pdWhy: ['and the {pd} sub-period peaks in {m}', 'और {m} में {pd} की प्रत्यंतर दशा'],
    lordOf: ['{p} rules your {h} house ({t})', '{p} आपके {h} भाव ({t}) के स्वामी हैं'],
    sitsIn: ['{p} sits in your {h} house ({t})', '{p} आपके {h} भाव ({t}) में बैठे हैं'],
    karaka: ['{p} is the natural significator of {t}', '{p} {t} के कारक ग्रह हैं'],
    jupWhy: ['Jupiter\'s blessing falls on your {h} house ({t}) {a} – {b}', 'गुरु की कृपा दृष्टि आपके {h} भाव ({t}) पर {a} – {b}'],
    dbl: ['Saturn also touches it, the "double transit" that brings events to life', 'शनि भी इसी भाव को देख रहे हैं, यह "दोहरा गोचर" घटना को साकार करता है'],
    hT: [['self and health', 'स्वयं और स्वास्थ्य'], ['family wealth', 'कुटुंब और धन'], ['courage and effort', 'पराक्रम'], ['home and property', 'घर और संपत्ति'], ['children and learning', 'संतान और विद्या'], ['service and competition', 'सेवा और प्रतियोगिता'], ['marriage and partnership', 'विवाह और साझेदारी'], ['sudden change', 'अचानक बदलाव'], ['luck and long journeys', 'भाग्य और लंबी यात्रा'], ['career', 'करियर'], ['gains', 'लाभ'], ['foreign lands', 'विदेश']],
    outTitle: ['You have used your free questions', 'आपके मुफ़्त सवाल पूरे हो गए'],
    outSub: ['Get answers from your Kundli with exact months. Choose a pack:', 'अपनी कुंडली से सटीक महीनों के साथ जवाब पाएँ। पैक चुनें:'],
    packQ: ['{n} questions', '{n} सवाल'], each: ['₹{p} per question', '₹{p} प्रति सवाल'], popular: ['Popular', 'लोकप्रिय'], best: ['Best value', 'सबसे सस्ता'],
    orPrem: ['👑 Premium: unlimited questions + all features', '👑 प्रीमियम: असीमित सवाल + सभी सुविधाएँ'],
    packNote: ['Packs never expire. Quick answers (today, Rahu Kaal, panchang, vrat dates) are always free.', 'पैक की कोई समय सीमा नहीं। झटपट जवाब (आज का दिन, राहु काल, पंचांग, व्रत) हमेशा मुफ़्त हैं।'],
    outMsg: ['🙏 Your free questions are used up. Choose a small pack to keep asking. Quick answers like today, Rahu Kaal and vrat dates stay free.', '🙏 आपके मुफ़्त सवाल पूरे हो गए। आगे पूछने के लिए छोटा पैक चुनें। आज का दिन, राहु काल और व्रत जैसे झटपट जवाब मुफ़्त रहेंगे।'],
    seePacks: ['See question packs', 'सवाल पैक देखें'],
    added: ['{n} questions added 🙏', '{n} सवाल जुड़ गए 🙏'],
    topics: ['Choose a topic', 'विषय चुनें'], pickQ: ['Tap a question or type your own', 'सवाल चुनें या अपना सवाल लिखें'],
    more: ['More questions', 'और सवाल'],
    death: ['🙏 Saathi does not predict death or lifespan. No astrologer can know this, and it only creates fear. Ask me about health care periods, family or your next good phase instead.', '🙏 साथी मृत्यु या आयु की भविष्यवाणी नहीं करता। यह कोई ज्योतिषी नहीं जान सकता, और इससे केवल डर पैदा होता है। इसके बजाय सेहत में सावधानी का समय, परिवार या अगला शुभ समय पूछें।'],
    minor: ['Marriage timing is read only after 18. For now, ask about studies and exams.', 'विवाह का समय 18 वर्ष के बाद ही देखा जाता है। अभी पढ़ाई और परीक्षा के बारे में पूछें।'],
    notSure: ['I read the exact months for these from your Kundli. Pick one:', 'इन विषयों के सटीक महीने मैं आपकी कुंडली से बताता हूँ। एक चुनें:'],
    timeUnknown: ['Birth time is not known, so houses are read from the Moon sign. Timing is approximate.', 'जन्म समय ज्ञात नहीं है, इसलिए भाव चंद्र राशि से देखे गए हैं। समय अनुमानित है।'],
    heroT: ['Ask Saathi', 'साथी से पूछें'], heroS: ['Exact months from your Kundli: promotion, marriage, children, money and more', 'आपकी कुंडली से सटीक महीने: प्रमोशन, विवाह, संतान, धन और बहुत कुछ'],
    heroPh: ['When will I get a promotion?', 'मेरा प्रमोशन कब होगा?'], heroFree: ['{n} free questions', '{n} सवाल मुफ़्त'],
    next12: ['Your coming good phases', 'आपका आने वाला शुभ समय'], next12S: ['From your dasha and Jupiter\'s transit. Tap to see why.', 'आपकी दशा और गुरु के गोचर से। कारण देखने के लिए दबाएँ।']
  };
  const q_ = k => pick(QA[k]);
  const T_ = {   // per-topic title, question text for follow-ups, advice
    promotion: { i: '📈', t: ['Promotion and growth at work', 'प्रमोशन और काम में तरक्की'], q: ['When will I get a promotion?', 'मेरा प्रमोशन कब होगा?'],
      todo: [['Ask for the new role or raise in the first month of the window, and make your work visible to seniors.', 'शुभ समय के पहले महीने में पद या वेतन की बात करें और वरिष्ठों को अपना काम दिखाएँ।'], ['Finish one important project before it begins: results come faster.', 'उससे पहले एक ज़रूरी काम पूरा कर लें, फल जल्दी मिलेगा।']] },
    jobchange: { i: '🔁', t: ['Changing or getting a job', 'नौकरी बदलना या नई नौकरी'], q: ['When is a good time to change my job?', 'नौकरी बदलने का सही समय कब है?'],
      todo: [['Start applying 1–2 months before the window opens; interviews in the window go best.', 'शुभ समय से 1-2 महीने पहले आवेदन शुरू करें, उस समय के इंटरव्यू सबसे अच्छे रहेंगे।'], ['Do not resign before you have the new letter in hand.', 'नया नियुक्ति पत्र हाथ में आए बिना इस्तीफ़ा न दें।']] },
    govtjob: { i: '🏛️', t: ['Government job', 'सरकारी नौकरी'], q: ['Will I get a government job?', 'क्या मुझे सरकारी नौकरी मिलेगी?'],
      todo: [['Give your important exams and interviews in this window.', 'ज़रूरी परीक्षाएँ और इंटरव्यू इसी समय में दें।'], ['Offer water to the Sun every morning: the Sun rules government.', 'रोज़ सुबह सूर्य को जल दें, सूर्य सरकार के कारक हैं।']] },
    business: { i: '🏪', t: ['Starting or growing a business', 'व्यापार शुरू करना या बढ़ाना'], q: ['When should I start my own business?', 'अपना व्यापार कब शुरू करूँ?'],
      todo: [['Register, sign partnerships or open the shop in this window, on a muhurat day.', 'इसी समय में किसी मुहूर्त वाले दिन रजिस्ट्रेशन, साझेदारी या दुकान का उद्घाटन करें।'], ['Start small before it and grow during it.', 'उससे पहले छोटे स्तर पर शुरू करें और इस समय में बढ़ाएँ।']] },
    marriage: { i: '💍', t: ['Marriage', 'विवाह'], q: ['When will I get married?', 'मेरी शादी कब होगी?'],
      todo: [['Meetings and rishta talks started a few months before this window move fastest.', 'इस समय से कुछ महीने पहले शुरू हुई रिश्ते की बात सबसे तेज़ आगे बढ़ती है।'], ['Do Kundli Milan before saying yes, and pick the date with our Muhurat finder.', 'हाँ कहने से पहले कुंडली मिलान करें, और तारीख़ मुहूर्त से चुनें।']],
      todoM: [['A good time for harmony, a family function or a trip together.', 'आपसी तालमेल, पारिवारिक कार्यक्रम या साथ यात्रा के लिए अच्छा समय।'], ['Settle old misunderstandings before it begins.', 'उससे पहले पुरानी ग़लतफ़हमियाँ दूर कर लें।']] },
    children: { i: '👶', t: ['Children (santan sukh)', 'संतान सुख'], q: ['When can we expect a child?', 'संतान सुख कब मिलेगा?'], t50: ['Happiness from children and grandchildren', 'संतान और नाती-पोतों का सुख'],
      todo: [['Plan in this window, and follow your doctor\'s advice at every step.', 'इसी समय की योजना बनाएँ, और हर कदम पर डॉक्टर की सलाह मानें।'], ['Worship of Lord Vishnu or Santan Gopal mantra on Thursdays is traditional.', 'गुरुवार को भगवान विष्णु की पूजा या संतान गोपाल मंत्र का जाप परंपरा में है।']] },
    money: { i: '💰', t: ['Money and income', 'धन और आमदनी'], q: ['When will my financial situation improve?', 'मेरी आर्थिक स्थिति कब सुधरेगी?'],
      todo: [['Ask for dues, invest and clear loans in this window.', 'इस समय में बकाया वसूलें, निवेश करें और कर्ज़ चुकाएँ।'], ['Avoid lending or risky bets in the slower stretch.', 'धीमे समय में उधार देने और जोखिम से बचें।']] },
    property: { i: '🏠', t: ['Buying a house or property', 'घर या संपत्ति ख़रीदना'], q: ['When can I buy a house?', 'घर ख़रीदने का योग कब है?'],
      todo: [['Do the booking or registry in this window, on a muhurat day.', 'बुकिंग या रजिस्ट्री इसी समय में किसी मुहूर्त वाले दिन करें।'], ['Check all papers before paying the token money.', 'टोकन देने से पहले सभी काग़ज़ जाँच लें।']] },
    vehicle: { i: '🚗', t: ['Buying a vehicle', 'वाहन ख़रीदना'], q: ['When can I buy a car?', 'गाड़ी ख़रीदने का योग कब है?'],
      todo: [['Take delivery on a good day in this window; avoid Rahu Kaal.', 'इस समय के किसी शुभ दिन डिलीवरी लें, राहु काल से बचें।'], ['Friday (Venus) is traditional for vehicles.', 'वाहन के लिए शुक्रवार (शुक्र) परंपरा में शुभ है।']] },
    abroad: { i: '✈️', t: ['Going abroad', 'विदेश यात्रा'], q: ['Will I go abroad? When?', 'विदेश जाने का योग कब है?'],
      todo: [['File visa or job applications so the decision falls in this window.', 'वीज़ा या नौकरी का आवेदन ऐसे करें कि फ़ैसला इसी समय में आए।'], ['Keep documents ready a few months early.', 'काग़ज़ात कुछ महीने पहले तैयार रखें।']] },
    education: { i: '📚', t: ['Studies and exams', 'पढ़ाई और परीक्षा'], q: ['When is a good time for exams and studies?', 'परीक्षा और पढ़ाई के लिए अच्छा समय कब है?'],
      todo: [['Plan important exams and admissions in this window.', 'ज़रूरी परीक्षाएँ और प्रवेश इसी समय में रखें।'], ['Worship Saraswati or Ganesh ji on Wednesdays for focus.', 'एकाग्रता के लिए बुधवार को सरस्वती या गणेश जी की पूजा करें।']] },
    health: { i: '🌿', t: ['Periods to take extra care of health', 'सेहत में अधिक सावधानी का समय'], q: ['Which periods need extra care for health?', 'सेहत में कब अधिक सावधानी रखनी है?'],
      todo: [['Keep a steady routine, sleep well and do routine check-ups in these months.', 'इन महीनों में नियमित दिनचर्या, अच्छी नींद और नियमित जाँच रखें।'], ['This is guidance from tradition, not a medical forecast. For any concern, please see a doctor.', 'यह परंपरा से मिला मार्गदर्शन है, चिकित्सा पूर्वानुमान नहीं। किसी भी चिंता में डॉक्टर से मिलें।']] }
  };
  // prompt library: [label, question, topic or special]
  const QCATS = [
    { k: 'career', i: '💼', n: ['Career', 'करियर'], q: [['promotion'], ['jobchange'], ['govtjob'], ['business'], [['Which field suits me?', 'मेरे लिए कौन सा क्षेत्र सही है?'], 'careerfit']] },
    { k: 'marriage', i: '💍', n: ['Marriage', 'विवाह'], q: [['marriage'], [['How will my married life be?', 'मेरा वैवाहिक जीवन कैसा रहेगा?'], 'marriagelife'], [['Am I Manglik?', 'क्या मैं मांगलिक हूँ?'], 'quick'], [['Match kundli with a partner', 'जीवनसाथी से कुंडली मिलाएँ'], '__match']] },
    { k: 'gem', i: '💎', n: ['Gemstones', 'रत्न'], q: [[['Which gemstone suits my kundli?', 'मेरी कुंडली के अनुसार कौन सा रत्न?'], 'quick'], [['Which gemstone for career?', 'करियर के लिए कौन सा रत्न?'], 'quick'], [['Which gemstone for money?', 'धन के लिए कौन सा रत्न?'], 'quick'], [['Can I wear Neelam (Blue Sapphire)?', 'क्या मैं नीलम पहन सकता हूँ?'], 'quick'], [['Can I wear Pukhraj (Yellow Sapphire)?', 'क्या मैं पुखराज पहन सकता हूँ?'], 'quick'], [['What is Rudraksha?', 'रुद्राक्ष क्या है?'], 'quick']] },
    { k: 'children', i: '👶', n: ['Children', 'संतान'], q: [['children'], [['Baby names by nakshatra', 'नक्षत्र से बच्चे के नाम'], '__naam']] },
    { k: 'money', i: '💰', n: ['Money', 'धन'], q: [['money'], ['property'], ['vehicle']] },
    { k: 'health', i: '🌿', n: ['Health', 'सेहत'], q: [['health'], [['Am I in Sade Sati?', 'क्या मेरी साढ़े साती चल रही है?'], 'quick']] },
    { k: 'travel', i: '✈️', n: ['Travel', 'यात्रा'], q: [['abroad']] },
    { k: 'study', i: '📚', n: ['Studies', 'पढ़ाई'], q: [['education']] },
    { k: 'today', i: '📅', n: ['Today', 'आज'], q: [[['How is my day today?', 'आज का दिन कैसा रहेगा?'], 'quick'], [['How will tomorrow be?', 'कल का दिन कैसा रहेगा?'], 'quick'], [['Rahu Kaal today', 'आज राहु काल कब है?'], 'quick'], [['Next Ekadashi', 'अगली एकादशी कब है?'], 'quick']] },
    { k: 'remedy', i: '🪔', n: ['Remedies', 'उपाय'], q: [[['Remedies for me', 'मेरे लिए उपाय'], 'quick'], [['My running dasha', 'मेरी दशा कौन सी चल रही है?'], 'quick']] }
  ];
  const qText = it => it.length === 1 ? pick(T_[it[0]].q) : pick(it[0]);
  const qTopic = it => it.length === 1 ? it[0] : it[1];

  /* ---------- understanding the question ---------- */
  function askTopic(q) {
    const s = q.toLowerCase(), has = re => re.test(s);
    if (has(/death|\bdie\b|dying|mrityu|मृत्यु|maut|मौत|\baayu\b|आयु|lifespan|how long will i live|kitna jiyunga|कब मरूँगा/)) return 'death';
    if (has(/govt|government|sarkari|सरकारी|\bias\b|upsc|\bssc\b|bank po|railway|police job|army|फ़ौज|फौज/)) return 'govtjob';
    if (has(/promot|प्रमोशन|पदोन्नति|tarakk?i|taraqqi|तरक्की|तरक़्क़ी|increment|\bhike\b|appraisal|raise|वेतन वृद्धि/)) return 'promotion';
    if (has(/(change|switch|new|leave|badal|naya|nayi|chhod|get|milegi|milega).{0,18}(job|naukri|nokri|नौकरी)|(job|naukri|नौकरी).{0,18}(change|switch|badal|बदल|छोड़|kab|कब|milegi|मिलेगी)|नई नौकरी|unemploy|बेरोज़गार/)) return 'jobchange';
    if (has(/business|vyapar|vyapaar|व्यापार|व्यवसाय|dhandha|धंधा|startup|\bshop\b|dukaan|दुकान|partnership/)) return 'business';
    if (has(/married life|vaivahik|वैवाहिक|husband|wife|\bpati\b|patni|पति|पत्नी|in-?laws|sasural|ससुराल/)) return 'marriagelife';
    if (has(/marri|shaadi|shadi|vivah|विवाह|शादी|wedding|life ?partner|जीवनसाथी|rishta|रिश्ता/)) return 'marriage';
    if (has(/child|baby|\bkids?\b|bachch|baccha|santan|संतान|बच्च|pregnan|garbh|गर्भ|\bson\b|\bbeta\b|बेटा|beti|बेटी|grandchild|pota|पोता/)) return 'children';
    if (has(/\bcar\b|vehicle|\bbike\b|scooter|gaadi|gadi|गाड़ी|गाडी|वाहन/)) return 'vehicle';
    if (has(/\bhouse\b|\bflat\b|\bghar\b|makaan|मकान|घर|property|\bplot\b|zameen|ज़मीन|जमीन|\bland\b|संपत्ति|real estate/)) return 'property';
    if (has(/abroad|foreign|videsh|विदेश|\bvisa\b|\busa\b|america|canada|\buk\b|london|dubai|australia|settle|\bpr\b|overseas/)) return 'abroad';
    if (has(/exam|study|studies|padhai|पढ़ाई|परीक्षा|education|shiksha|शिक्षा|admission|result|college|\bneet\b|\bjee\b|degree/)) return 'education';
    if (has(/health|sehat|सेहत|स्वास्थ्य|swasthya|bimar|बीमार|illness|disease|hospital|operation|surgery|रोग/)) return 'health';
    if (has(/money|paisa|paise|पैसा|पैसे|\bdhan\b|धन|wealth|income|salary|financ|aarthik|आर्थिक|loan|debt|karz|कर्ज़|कर्ज|rich|ameer|अमीर/)) return 'money';
    if (has(/which field|kaun sa field|career option|kya karu|kya karun|कौन सा क्षेत्र|कौन सा करियर|suit me|suitable career/)) return 'careerfit';
    if (has(/career|\bjob\b|naukri|nokri|नौकरी|करियर|\bwork\b|office|kaam|काम/)) return 'career';
    return null;
  }

  /* ---------- the answer ---------- */
  const ym = o => `${pick(C.months[o.m - 1]).slice(0, L() ? 10 : 3)} ${o.y}`;
  const span = (a, b) => a.y === b.y && a.m === b.m ? ym(a) : `${ym(a)} – ${ym(b)}`;
  const hTxt = h => `${pick(P_.ord[h - 1])}`;
  function reasonFor(r, planet) {
    const w = (r.why[planet] || []).slice().sort((a, b) => (a.lord === r.main || a.inH === r.main ? -1 : 0) - (b.lord === r.main || b.inH === r.main ? -1 : 0));
    const x = w[0]; if (!x) return '';
    if (x.lord) return pick(QA.lordOf).replace('{p}', pName(planet)).replace('{h}', hTxt(x.lord)).replace('{t}', pick(QA.hT[x.lord - 1]));
    if (x.inH) return pick(QA.sitsIn).replace('{p}', pName(planet)).replace('{h}', hTxt(x.inH)).replace('{t}', pick(QA.hT[x.inH - 1]));
    return pick(QA.karaka).replace('{p}', pName(planet)).replace('{t}', pick(T_[r.topic].t).toLowerCase());
  }
  function timelineBar(r) {
    const ms = r.months, lo = r.min, hi = r.max || 1, win = new Set();
    r.windows.slice(0, 1).forEach(w => { for (let i = w.ai; i <= w.bi; i++) win.add(i); });
    const cells = ms.map((x, i) => { const v = Math.max(0, Math.min(1, (x.score - lo) / ((hi - lo) || 1)));
      return `<i class="${win.has(i) ? 'w' : ''}" style="--v:${(0.12 + v * 0.88).toFixed(2)}" title="${ym(x)}"></i>`; }).join('');
    const j1 = ms.findIndex(x => x.m === 1);
    const marks = ms.map((x, i) => ((i === 0 && (j1 < 0 || j1 > 3)) || x.m === 1) ? `<span style="left:${(i / ms.length * 100).toFixed(1)}%">${x.m === 1 ? x.y : ym(x)}</span>` : '').join('');
    return `<div class="tbar ${r.T.care ? 'care' : ''}"><div class="tb-l">${pick(QA.bar).replace('{n}', ms.length)}</div><div class="tb-c">${cells}</div><div class="tb-m">${marks}</div><div class="tb-k">${q_(r.T.care ? 'barKeyCare' : 'barKey')}</div></div>`;
  }
  function topicAnswer(p, topic) {
    const ch = chartOf(p), now = jdNow(), d = todayYMD(), age = d.y - p.y - ((d.m < p.m || (d.m === p.m && d.d < p.d)) ? 1 : 0);
    if (topic === 'death') return { html: q_('death'), free: true, chips: [[pick(T_.health.q), pick(T_.health.q)]] };
    if ((topic === 'marriage' || topic === 'marriagelife') && age < 18) return { html: q_('minor'), free: true };
    if (topic === 'careerfit' || topic === 'career') {
      const R = lifeReading(ch, now), a = R.areas.find(x => x.k === 'career'), base = topicAnswer(p, 'promotion');
      const fit = C.life.lordText.career ? `<p>🧭 <b>${pick(C.life.lordText.career.lbl)}:</b> ${pick(C.life.lordText.career[a.lord])}</p>` : '';
      if (topic === 'careerfit') return { html: `<div class="ans"><div class="ans-h">💼 <b>${pick(a.t)}</b> ${stars(a.stars)}</div><p>${pick(C.life.level.career[a.lvl])}</p>${fit}</div>`, chips: follow('promotion') };
      return { html: base.html.replace('<div class="ans-why"', fit + '<div class="ans-why"'), chips: base.chips };
    }
    const tk = topic === 'marriagelife' ? 'marriage' : topic, r = Timing.analyse(ch, tk, now, p.gender); const TT = T_[tk];
    if (!r || !r.windows.length) return { html: pick(CH.fallback) };
    const w = r.windows[0], pk = w.peak, care = !!r.T.care;
    let title = pick(TT.t); if (tk === 'children' && age >= 50) title = pick(TT.t50);
    if (topic === 'marriagelife') title = pick(['Married life: best time for harmony', 'वैवाहिक जीवन: तालमेल का सबसे अच्छा समय']);
    // reasons at the peak month
    const why = [];
    const dl = [pk.ad, pk.md].find(x => (r.rel[x] || 0) > 0.3) || pk.ad;
    why.push(pick(QA.dashaWhy).replace('{md}', pName(pk.md)).replace('{ad}', pName(pk.ad)).replace('{a}', fmtMonthYear(Math.max(pk.adStart, now))).replace('{b}', fmtMonthYear(pk.adEnd))
      + (pk.pd !== pk.ad && (r.rel[pk.pd] || 0) > 0.3 ? ' ' + pick(QA.pdWhy).replace('{pd}', pName(pk.pd)).replace('{m}', ym(pk)) : ''));
    const rf = reasonFor(r, dl); if (rf && !care) why.push(rf);
    if (pk.jupHit && !care) {
      let a = w.peak, b = w.peak; const i0 = r.months.indexOf(pk);
      for (let i = i0; i >= 0 && r.months[i].jL === pk.jL; i--) a = r.months[i];
      for (let i = i0; i < r.months.length && r.months[i].jL === pk.jL; i++) b = r.months[i];
      why.push(pick(QA.jupWhy).replace('{h}', hTxt(r.main)).replace('{t}', pick(QA.hT[r.main - 1])).replace('{a}', ym(a)).replace('{b}', ym(b)));
      if (pk.satHit) why.push(pick(QA.dbl));
    }
    if (care && pk.sade) why.push(pick(P_.sadeNow));
    const others = r.windows.slice(1).sort((a, b) => a.ai - b.ai);
    const lvl = r.level, lv = care ? QA.care[lvl - 1] : QA.lvl[lvl - 1];
    const todo = (topic === 'marriagelife' ? TT.todoM : TT.todo).map(x => `<li>${pick(x)}</li>`).join('');
    const lord = r.lordMain, rem = C.life.remedies[lord] ? `<p class="ans-rem">🪔 <b>${q_('remedy')} (${pName(lord)}):</b> ${pick(C.life.remedies[lord])}</p>` : '';
    const nowLine = care ? '' : `<p class="ans-now">${r.nowGood ? q_('nowGood') : q_('nowPrep').replace('{m}', ym(r.now))}</p>`;
    const html = `<div class="ans"><div class="ans-h">${TT.i} <b>${title}</b><small>${esc(p.name.split(' ')[0])}</small></div>
      <div class="ans-big"><span>${care ? pick(['Take extra care', 'अधिक सावधानी']) : q_('likely')}</span><b>${span(w.a, w.b)}</b>${w.a !== w.b && !care ? `<small>${q_('peak')} ${ym(pk)}</small>` : ''}</div>
      <div class="ans-lvl l${care ? 6 - lvl : lvl}"><span>${care ? pick(['Need for care', 'सावधानी की ज़रूरत']) : q_('strength')}</span>${care ? '' : stars(lvl)}<b>${pick(lv)}</b></div>
      ${timelineBar(r)}
      ${others.length ? `<p>✅ <b>${care ? pick(['Also take care', 'इसमें भी सावधानी']) : q_('also')}:</b> ${others.map(o => span(o.a, o.b)).join(' · ')}</p>` : ''}
      ${!care && r.slow && ['promotion', 'jobchange', 'business', 'money', 'property'].includes(tk) ? `<p>⏸️ <b>${q_('slow')}:</b> ${span(r.slow.a, r.slow.b)}, ${q_('slowTip')}</p>` : ''}
      ${care ? `<p>💪 <b>${pick(['Strong, healthy stretch', 'सेहत के लिए मज़बूत समय'])}:</b> ${r.slow ? span(r.slow.a, r.slow.b) : '—'}</p>` : ''}
      ${nowLine}
      <div class="ans-why"><b>🔍 ${q_('why')}</b><ul>${why.map(x => `<li>${x}</li>`).join('')}</ul></div>
      <div class="ans-do"><b>✅ ${q_('todo')}</b><ul>${todo}</ul></div>${rem}
      <p class="ans-basis">📐 ${q_('basis')}${ch.timeUnknown ? ' ' + q_('timeUnknown') : ''}</p></div>`;
    return { html, chips: follow(tk), counted: true };
  }
  function follow(tk) {
    const cat = QCATS.find(c => c.q.some(it => qTopic(it) === tk)) || QCATS[0];
    const list = cat.q.filter(it => qTopic(it) !== tk).slice(0, 2).map(it => [qText(it), qText(it)]);
    return list.concat([['🗂️ ' + q_('more'), '__topics']]);
  }

  /* ---------- question limits and packs ---------- */
  const PACKS = (CFG.askPacks || [[2, 15], [5, 29], [10, 49]]);
  const qaS = () => (S.qa = S.qa || { used: 0, credits: 0 });
  const qaFree = () => (S.qaServer && S.qaServer.free != null) ? S.qaServer.free : (CFG.freeQuestions != null ? CFG.freeQuestions : 5);
  const useServerQa = () => serverOn() && !demoMode() && S.user && S.user.token;
  function qaLeft() {
    if (isPremium()) return Infinity;
    const s = useServerQa() && S.qaServer ? S.qaServer : qaS();
    return Math.max(0, qaFree() - (s.used || 0)) + (s.credits || 0);
  }
  function qaFreeLeft() { const s = useServerQa() && S.qaServer ? S.qaServer : qaS(); return Math.max(0, qaFree() - (s.used || 0)); }
  function qaPill() {
    if (isPremium()) return `<span class="qpill prem">👑 ${q_('unl')}</span>`;
    const f = qaFreeLeft(), n = qaLeft();
    return `<button class="qpill ${n ? '' : 'out'}" data-c="packs">${f && f === n ? '🎁 ' + q_('free').replace('{n}', f) : '💬 ' + q_('left').replace('{n}', n)}</button>`;
  }
  async function qaConsume() {
    if (isPremium()) return true;
    if (useServerQa()) {
      try {
        const r = await api('/api/qa/use', { token: S.user.token });
        if (r && r.qa) S.qaServer = r.qa;
        if (r && r.ent) applyEnt(r.ent);
        persist(); if (r && r.ok) return true; if (r && r.error === 'no_questions') return false;
      } catch (e) { /* offline: fall back to the phone's count */ }
    }
    const s = qaS(); if (s.used < qaFree()) s.used++; else if (s.credits > 0) s.credits--; else return false;
    persist(); return true;
  }
  function packSheet() {
    document.querySelectorAll('.sheet-bg.packs').forEach(x => x.remove());
    const d = document.createElement('div'); d.className = 'sheet-bg packs';
    d.innerHTML = `<div class="sheet"><div class="grab"></div><div class="center"><div class="crown3d sm">🔮</div><h2>${q_('outTitle')}</h2><p class="muted">${q_('outSub')}</p></div>
      <div class="packs3">${PACKS.map(([n, p], i) => `<button class="pack ${i === PACKS.length - 1 ? 'best' : i === 1 ? 'pop' : ''}" data-a="gBuy" data-v="ask_${n}">${i === PACKS.length - 1 ? `<i>${q_('best')}</i>` : i === 1 ? `<i>${q_('popular')}</i>` : ''}<b>${q_('packQ').replace('{n}', n)}</b><span class="price">₹${p}</span><small>${q_('each').replace('{p}', (p / n).toFixed(p % n ? 1 : 0))}</small></button>`).join('')}</div>
      <button class="btn gold block" data-x="prem">${q_('orPrem')}</button>
      <p class="muted small center">${q_('packNote')}</p>
      <button class="btn link block" data-x="close">${t('cancel')}</button></div>`;
    d.onclick = e => {
      const x = e.target.closest('[data-x]');
      if (x && x.dataset.x === 'prem') { d.remove(); paywall(); return; }
      if (e.target === d || (x && x.dataset.x === 'close')) { d.classList.add('out'); setTimeout(() => d.remove(), 250); }
    };
    document.body.appendChild(d); ev('qa.packs');
  }
  function packsAdded(n) { const s = qaS(); s.credits = (s.credits || 0) + n; persist(); toast(q_('added').replace('{n}', n)); if (chatState.open) chatRender(); }

  /* ---------- prompt cards in the chat ---------- */
  function topicsMsg(catKey) {
    const cat = QCATS.find(c => c.k === catKey);
    if (!cat) return `<b>${q_('topics')}</b><div class="qcats">${QCATS.map(c => `<button data-c="cat" data-v="${c.k}"><span>${c.i}</span>${pick(c.n)}</button>`).join('')}</div>`;
    return `<b>${cat.i} ${pick(cat.n)}</b><div class="qlist">${cat.q.map(it => `<button data-c="chip" data-q="${esc(qTopic(it).startsWith('__') ? qTopic(it) : qText(it))}">${esc(qText(it))}<i>›</i></button>`).join('')}</div>`;
  }
  function openChatWith(q) {
    chatState.open = true; chatRender();
    if (q) setTimeout(() => chatAsk(q), 250);
  }

  /* ---------- home: highlight Ask Saathi + coming good phases ---------- */
  function askHero() {
    const n = isPremium() ? 0 : qaFreeLeft();
    const chips = ['marriage', 'money', 'jobchange'].map(k => `<button data-a="askQ" data-v="${esc(pick(T_[k].q))}">${T_[k].i} ${esc(pick(T_[k].q))}</button>`).join('');
    return `<section class="card ask-hero"><div class="ah-top"><span class="fab-orb">🕉️</span><div><h3>${q_('heroT')} ${n ? `<span class="qpill">🎁 ${q_('heroFree').replace('{n}', n)}</span>` : ''}</h3><p class="small">${q_('heroS')}</p></div></div>
      <button class="ah-input" data-a="askQ" data-v=""><span>${q_('heroPh')}</span><b>${ICON.right}</b></button><div class="ah-chips">${chips}</div></section>`;
  }
  function phasesCard(p) {
    try {
      const ch = chartOf(p), now = jdNow(), d = todayYMD(), age = d.y - p.y;
      const keys = ['promotion', 'money', age >= 21 && age <= 40 ? 'marriage' : 'property'];
      const rows = keys.map(k => { const r = Timing.analyse(ch, k, now, p.gender); if (!r || !r.windows.length) return ''; const w = r.windows[0];
        return `<button class="ph-row" data-a="askQ" data-v="${esc(pick(T_[k].q))}"><span class="ph-i">${T_[k].i}</span><span class="ph-t"><b>${pick(T_[k].t)}</b><small>${span(w.a, w.b)}</small></span>${stars(r.level)}<i>›</i></button>`; }).join('');
      return rows ? `<section class="card phases"><h3>🗓️ ${q_('next12')}</h3><p class="muted small">${q_('next12S')}</p>${rows}</section>` : '';
    } catch (e) { return ''; }
  }
