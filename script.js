// CNG Margdarshak website: language switch, menu, store links, hero board.
// English text lives in index.html. Hindi and Marathi live here, by data-i18n key.
// Status names (In stock, Out of stock, Power cut) stay in English to match the app.
const TEXT = {
  hi: {
    skip: 'सीधे जानकारी पर जाएँ', menu: 'मेन्यू',
    nav1: 'पंप स्टेटस', nav2: 'सुविधाएँ', nav3: 'कैसे काम करता है', nav4: 'सवाल',
    get: 'ऐप डाउनलोड करें', getfree: 'फ्री ऐप डाउनलोड करें',
    h1: 'CNG पंप खुला है या बंद, जानो घर से निकलने से पहले।',
    lead: 'अपने आसपास के CNG पंपों का लाइव स्टेटस देखें और सीधे उसी पंप पर जाएँ जहाँ गैस है।',
    play: 'Google Play से डाउनलोड करें', ios: 'App Store से डाउनलोड करें',
    near: 'आगे के CNG पंप', filter: 'खुले पंप दिखाएँ',
    example: 'यह एक उदाहरण है। ऐप में आपके पास के पंपों का लाइव स्टेटस दिखता है।',
    jh: 'पंप बंद मिला, तो 15 मिनट और पैसे दोनों बर्बाद',
    jp: 'महाराष्ट्र का हर CNG ड्राइवर यह जानता है। पंप पर पहुँचो तो वह बंद है, गैस नहीं है, या बिजली नहीं है। निकलने से पहले एक बार ऐप देख लें।',
    j1: 'बिना देखे निकले', j2: 'ऐप देखकर निकले', home: 'घर',
    sh: 'तीन निशान बताते हैं कि क्या करना है',
    s1: 'पंप पर अभी गैस है। गाड़ी निकालिए।',
    s2: 'अभी गैस नहीं है। दूसरा पंप चुनें और चक्कर बचाएँ।',
    s3: 'पंप पर बिजली नहीं है। निकलने से पहले दोबारा देखें।',
    fh: 'लंबा सफर? रास्ते के सारे पंप देखें',
    fp: 'अपनी मंज़िल डालें। ऐप रास्ते में आने वाले CNG पंप दिखाएगा, ताकि टैंक खाली होने से पहले तय हो जाए कि गैस कहाँ भरनी है।',
    f1: 'सबसे पास का पंप पहले', f1p: 'आपके आसपास के पंप लाइव मैप पर, दूरी के हिसाब से।',
    f2: 'दिन भर अपडेट', f2p: 'स्टेटस 600+ स्टेशनों के WhatsApp ग्रुप से आता है।',
    f3: 'ड्राइवर खुद सुधारते हैं', f3p: 'स्टेटस गलत दिखे तो Report दबाएँ। आपका सुधार सब तक पहुँचता है।',
    f4: 'चाहें तो बिना विज्ञापन', f4p: 'ऐप विज्ञापनों के साथ फ्री है। एक बार Premium लेने पर विज्ञापन हट जाते हैं।',
    ch: 'पूरे महाराष्ट्र में', lakh: '2 लाख+', c1: 'CNG पंप ऐप पर', c2: 'डाउनलोड',
    cp: 'जल्द ही दूसरे राज्यों में भी, एक-एक पंप और एक-एक शहर करके।',
    hh: 'तीन कदम में टैंक फुल',
    h1t: 'ऐप खोलें', h1p: 'ऐप आपकी लोकेशन और आसपास के पंप ढूँढ लेता है।',
    h2t: 'स्टेटस देखें', h2p: 'देखें किस पंप पर गैस है, कहाँ नहीं है और कहाँ बिजली गई है।',
    h3t: 'खुले पंप पर जाएँ', h3p: 'एक ही बार जाएँ, गैस भरें और अपने काम पर निकलें।',
    rh: 'ड्राइवर क्या कहते हैं', r1: 'कैब ड्राइवर, पुणे', r2: 'CNG कार मालिक, नासिक', r3: 'ऑटो ड्राइवर, औरंगाबाद',
    qh: 'ड्राइवरों के सवाल',
    q1: 'क्या ऐप फ्री है?', a1: 'हाँ। पंप का स्टेटस फ्री में देख सकते हैं, विज्ञापनों के साथ। विज्ञापन नहीं चाहिए तो Premium का एक बार भुगतान करें।',
    q2: 'स्टेटस कहाँ से आता है?', a2: '600+ CNG स्टेशनों के WhatsApp ग्रुप से, और ड्राइवरों के भेजे सुधारों से।',
    q3: 'पंप का स्टेटस गलत दिखे तो?', a3: 'उस पंप पर Report दबाएँ। आपका सुधार ऐप के दूसरे ड्राइवरों तक पहुँचता है।',
    q4: 'क्या यह मेरे शहर में चलेगा?', a4: 'ऐप में महाराष्ट्र के 800+ पंप हैं। दूसरे राज्य भी जोड़ने की योजना है।',
    q5: 'यह किन फोन पर चलता है?', a5: 'Android फोन पर, और iOS 15.1 या उससे नए iPhone पर।',
    dh: 'बंद पंप पर जाना बंद करो।', dp: 'ऐप डाउनलोड करें और अगली बार गैस भरने से पहले देख लें।',
    tag: 'पेड़ बचाओ, भविष्य बचाओ।', priv: 'प्राइवेसी पॉलिसी', rights: 'सर्वाधिकार सुरक्षित।'
  },
  mr: {
    skip: 'थेट माहितीकडे जा', menu: 'मेनू',
    nav1: 'पंप स्टेटस', nav2: 'सुविधा', nav3: 'कसे काम करते', nav4: 'प्रश्न',
    get: 'ॲप डाउनलोड करा', getfree: 'मोफत ॲप डाउनलोड करा',
    h1: 'CNG पंप सुरू आहे की बंद, घरातून निघण्याआधीच जाणून घ्या.',
    lead: 'तुमच्या जवळच्या CNG पंपांचे लाइव्ह स्टेटस पाहा आणि थेट गॅस असलेल्या पंपावर जा.',
    play: 'Google Play वरून डाउनलोड करा', ios: 'App Store वरून डाउनलोड करा',
    near: 'पुढील CNG पंप', filter: 'सुरू पंप दाखवा',
    example: 'हे एक उदाहरण आहे. ॲपमध्ये तुमच्या जवळच्या पंपांचे लाइव्ह स्टेटस दिसते.',
    jh: 'पंप बंद निघाला, तर 15 मिनिटे आणि पैसे दोन्ही वाया',
    jp: 'महाराष्ट्रातल्या प्रत्येक CNG चालकाला हे माहीत आहे. पंपावर पोहोचल्यावर तो बंद असतो, गॅस नसतो किंवा वीज नसते. निघण्याआधी एकदा ॲप पाहा.',
    j1: 'न पाहता निघालात', j2: 'ॲप पाहून निघालात', home: 'घर',
    sh: 'काय करायचे ते तीन चिन्हे सांगतात',
    s1: 'पंपावर आत्ता गॅस आहे. गाडी काढा.',
    s2: 'सध्या गॅस नाही. दुसरा पंप निवडा आणि फेरी वाचवा.',
    s3: 'पंपावर वीज नाही. निघण्याआधी पुन्हा पाहा.',
    fh: 'लांबचा प्रवास? मार्गावरचे सगळे पंप पाहा',
    fp: 'तुमचे ठिकाण टाका. ॲप मार्गावरचे CNG पंप दाखवेल, म्हणजे टाकी रिकामी होण्याआधीच गॅस कुठे भरायचा ते ठरवता येईल.',
    f1: 'सर्वात जवळचा पंप आधी', f1p: 'तुमच्या आसपासचे पंप लाइव्ह नकाशावर, अंतरानुसार.',
    f2: 'दिवसभर अपडेट', f2p: 'स्टेटस 600+ स्टेशनच्या WhatsApp ग्रुपमधून येते.',
    f3: 'चालक स्वतः दुरुस्त करतात', f3p: 'चुकीचे स्टेटस दिसले तर Report दाबा. तुमची दुरुस्ती सर्वांपर्यंत पोहोचते.',
    f4: 'हवे असल्यास जाहिरातींशिवाय', f4p: 'ॲप जाहिरातींसह मोफत आहे. एकदाच Premium घेतल्यास जाहिराती बंद होतात.',
    ch: 'संपूर्ण महाराष्ट्रात', lakh: '2 लाख+', c1: 'CNG पंप ॲपवर', c2: 'डाउनलोड',
    cp: 'लवकरच इतर राज्यांतही, एकेक पंप आणि एकेक शहर करत.',
    hh: 'तीन पायऱ्यांत टाकी फुल',
    h1t: 'ॲप उघडा', h1p: 'ॲप तुमचे लोकेशन आणि जवळचे पंप शोधते.',
    h2t: 'स्टेटस पाहा', h2p: 'कोणत्या पंपावर गॅस आहे, कुठे नाही आणि कुठे वीज गेली आहे ते पाहा.',
    h3t: 'सुरू असलेल्या पंपावर जा', h3p: 'एकदाच जा, गॅस भरा आणि आपल्या कामाला लागा.',
    rh: 'चालक काय म्हणतात', r1: 'कॅब चालक, पुणे', r2: 'CNG कार मालक, नाशिक', r3: 'रिक्षाचालक, औरंगाबाद',
    qh: 'चालकांचे प्रश्न',
    q1: 'ॲप मोफत आहे का?', a1: 'हो. पंपाचे स्टेटस जाहिरातींसह मोफत पाहता येते. जाहिराती नको असतील तर Premium साठी एकदाच पैसे भरा.',
    q2: 'स्टेटस कुठून येते?', a2: '600+ CNG स्टेशनच्या WhatsApp ग्रुपमधून आणि चालकांनी पाठवलेल्या दुरुस्त्यांमधून.',
    q3: 'पंपाचे स्टेटस चुकीचे दिसले तर?', a3: 'त्या पंपावर Report दाबा. तुमची दुरुस्ती ॲपवरील इतर चालकांपर्यंत पोहोचते.',
    q4: 'माझ्या शहरात चालेल का?', a4: 'ॲपमध्ये महाराष्ट्रातील 800+ पंप आहेत. इतर राज्ये जोडण्याचीही योजना आहे.',
    q5: 'कोणत्या फोनवर चालते?', a5: 'Android फोनवर, आणि iOS 15.1 किंवा त्यापुढील iPhone वर.',
    dh: 'बंद पंपावर जाणे बंद करा.', dp: 'ॲप डाउनलोड करा आणि पुढच्या वेळी गॅस भरण्याआधी पाहा.',
    tag: 'झाडे वाचवा, भविष्य वाचवा.', priv: 'गोपनीयता धोरण', rights: 'सर्व हक्क राखीव.'
  }
};

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

// ── Language ─────────────────────────────────────────────
const nodes = $$('[data-i18n]').map(el => ({ el, key: el.dataset.i18n, en: el.innerHTML }));

function setLang(lang) {
  const dict = TEXT[lang];
  nodes.forEach(n => {
    if (dict && dict[n.key]) n.el.textContent = dict[n.key];
    else n.el.innerHTML = n.en;
  });
  document.documentElement.lang = dict ? lang : 'en';
  $$('[data-lang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === (dict ? lang : 'en'))));
}

let saved = null;
try { saved = localStorage.getItem('lang'); } catch (e) { /* storage blocked */ }
setLang(saved || (navigator.language || 'en').slice(0, 2));

$$('[data-lang]').forEach(b => b.addEventListener('click', () => {
  setLang(b.dataset.lang);
  try { localStorage.setItem('lang', b.dataset.lang); } catch (e) { /* storage blocked */ }
}));

// ── Phone menu ───────────────────────────────────────────
const menu = $('#menu'), menuBtn = $('.menu-btn');
function toggleMenu(open) {
  menu.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', String(open));
}
menuBtn.addEventListener('click', () => toggleMenu(!menu.classList.contains('open')));
$$('#menu a').forEach(a => a.addEventListener('click', () => toggleMenu(false)));
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menu.classList.contains('open')) { toggleMenu(false); menuBtn.focus(); }
});

// ── "Get the app" opens the right store on phones ────────
// On a computer it stays as #download, where both stores are shown.
const PLAY = 'https://play.google.com/store/apps/details?id=com.cngtracker&pcampaignid=web_share';
const APPLE = 'https://apps.apple.com/in/app/cng-%E0%A4%AE-%E0%A4%B0-%E0%A4%97%E0%A4%A6%E0%A4%B0-%E0%A4%B6%E0%A4%95/id6818232421';
const ua = navigator.userAgent;
const store = /iPad|iPhone|iPod/.test(ua) ? APPLE : /Android/.test(ua) ? PLAY : null;
if (store) $$('.js-store').forEach(a => { a.href = store; a.target = '_blank'; a.rel = 'noopener'; });

// ── Hero board ───────────────────────────────────────────
$('#openOnly').addEventListener('click', e => {
  const on = e.currentTarget.getAttribute('aria-pressed') !== 'true';
  e.currentTarget.setAttribute('aria-pressed', String(on));
  $('#pumps').classList.toggle('pumps-open', on);
});

// ── Phone download bar: only between the two sets of store buttons ──
const seen = new Set();
const io = new IntersectionObserver(es => {
  es.forEach(e => e.isIntersecting ? seen.add(e.target) : seen.delete(e.target));
  $('#stick').classList.toggle('show', seen.size === 0);
});
[$('#hero'), $('#download')].forEach(el => io.observe(el));
