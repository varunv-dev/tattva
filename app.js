const categories = {
  pooja: {
    title: 'Pooja Vidhanams',
    subtitle: 'Traditional worship, explained step by step.',
    symbol: '🪔',
    intro: 'Explore the preparations, procedures, mantras and offerings used in traditional poojas.',
    items: [
      {id:'ayyappa-pooja',title:'Ayyappa Pooja Vidhanam',subtitle:'A devotional worship guide',symbol:'🪔',icon:'assets/tattva-hero.jpeg',status:'Being prepared'}
    ]
  },
  mantra: {
    title: 'Mantras & Stotrams',
    subtitle: 'Sacred chants, prayers and their meanings.',
    symbol: '🙏',
    intro: 'A growing collection of mantras and stotrams with transliteration, meaning and chanting guidance.',
    items: [
      {id:'daily-mantras',title:'Daily Prarthana & Mantras',subtitle:'A collection for everyday prayer',symbol:'🙏',status:'Being prepared'}
    ]
  },
  bhajan: {
    title: 'Bhajana Lyrics',
    subtitle: 'Sing with devotion. Understand every verse.',
    symbol: '🎶',
    intro: 'Find devotional songs by deity and language, with lyrics presented in a clear, readable format.',
    items: [
      {id:'ayyappa-bhajans',title:'Ayyappa Bhajans',subtitle:'Telugu devotional songs and lyrics',symbol:'🙏',status:'8 bhajans'},
      {id:'shiva-bhajans',title:'Shiva Bhajans',subtitle:'Telugu devotional songs to Lord Shiva',symbol:'🔱',status:'2 bhajans'},
      {id:'ganesh-bhajans',title:'Ganesh Bhajans',subtitle:'Telugu devotional songs to Lord Ganesha',symbol:'🐘',status:'1 bhajan'},
      {id:'subramanya-bhajans',title:'Subramanya Bhajans',subtitle:'Telugu devotional songs to Lord Subramanya',symbol:'🦚',status:'1 bhajan'}
    ]
  },
  scripture: {
    title: 'Scriptures',
    subtitle: 'Timeless teachings for thoughtful living.',
    symbol: '📖',
    intro: 'Explore sacred texts with verses, translations, explanations and references.',
    items: [
      {id:'bhagavad-gita',title:'Bhagavad Gita',subtitle:'Verses, translations and explanations',symbol:'📖',status:'Being prepared'}
    ]
  },
  practice: {
    title: 'Daily Sadhana',
    subtitle: 'Make space for a steady spiritual practice.',
    symbol: '🧘',
    intro: 'Simple practices for japa, meditation, reflection and a mindful daily routine.',
    items: [
      {id:'daily-sadhana',title:'Daily Sadhana',subtitle:'Japa, meditation and personal practice',symbol:'🧘',status:'Being prepared'}
    ]
  }
};

const allItems = Object.values(categories).flatMap(category => category.items);
const categoryNames = Object.fromEntries(Object.entries(categories).map(([key, value]) => [key, value.title]));

function readSavedItems() {
  try {
    const value = JSON.parse(localStorage.getItem('tattva-saved') || '[]');
    return new Set(Array.isArray(value) ? value : []);
  } catch {
    return new Set();
  }
}

const saved = readSavedItems();
const main = document.querySelector('main');
const homeMarkup = main.innerHTML;
let currentRoute = {type:'home'};

// Curated daily content. Selection is deterministic by the India calendar date.
const dailyWisdomEntries = [
  {
    reference:'BHAGAVAD GITA · 2.47',
    verse:'कर्मण्येवाधिकारस्ते मा फलेषु कदाचन। मा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि॥',
    meaning:'You have the right to perform your duty, but not to claim its results. Do not let results be your only motive, and do not become attached to inaction.',
    reflection:'Give your best to the work in front of you; let go of the need to control every outcome.'
  },
  {
    reference:'BHAGAVAD GITA · 2.48',
    verse:'योगस्थः कुरु कर्माणि सङ्गं त्यक्त्वा धनञ्जय। सिद्ध्यसिद्ध्योः समो भूत्वा समत्वं योग उच्यते॥',
    meaning:'Established in inner balance, perform your actions without attachment. Remain steady in success and failure; such equanimity is called yoga.',
    reflection:'Meet both success and setback with a steady mind, and continue doing what is right.'
  },
  {
    reference:'BHAGAVAD GITA · 6.5',
    verse:'उद्धरेदात्मनात्मानं नात्मानमवसादयेत्। आत्मैव ह्यात्मनो बन्धुरात्मैव रिपुरात्मनः॥',
    meaning:'Let a person lift oneself through one’s own effort, and not lower oneself. The mind can be one’s friend, and the mind can be one’s enemy.',
    reflection:'Take one constructive step today. Encourage your mind rather than allowing it to discourage you.'
  },
  {
    reference:'BHAGAVAD GITA · 2.14',
    verse:'मात्रास्पर्शास्तु कौन्तेय शीतोष्णसुखदुःखदाः। आगमापायिनोऽनित्यास्तांस्तितिक्षस्व भारत॥',
    meaning:'Experiences of heat and cold, pleasure and pain arise through the senses. They come and go; they are temporary. Learn to endure them with patience.',
    reflection:'A difficult moment is not permanent. Pause, stay patient and respond thoughtfully.'
  }
];

const dailyPracticeEntries = [
  {
    symbol:'ॐ',
    title:'Pause. Breathe. Remember.',
    description:'Sit quietly for five minutes. Follow your natural breath and gently bring your attention back whenever the mind wanders.'
  },
  {
    symbol:'🙏',
    title:'Begin with gratitude.',
    description:'Recall three things you are grateful for. Offer a quiet prayer of thanks before beginning your day.'
  },
  {
    symbol:'🕉',
    title:'Make time for japa.',
    description:'Choose a mantra you know and repeat it mindfully for five minutes, giving your attention to each repetition.'
  }
];

function getIndiaDateKey(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-CA',{
    timeZone:PANCHANGA_ZONE,year:'numeric',month:'2-digit',day:'2-digit'
  }).formatToParts(date);
  const values = Object.fromEntries(parts.map(part => [part.type,part.value]));
  return values.year + '-' + values.month + '-' + values.day;
}

function getDailyIndex(dateKey, length, offset = 0) {
  const [year,month,day] = dateKey.split('-').map(Number);
  const utcDay = Math.floor(Date.UTC(year,month-1,day) / 86400000);
  return ((utcDay + offset) % length + length) % length;
}

function renderDailyContent(date = new Date()) {
  const dateKey = getIndiaDateKey(date);
  const wisdom = dailyWisdomEntries[getDailyIndex(dateKey,dailyWisdomEntries.length)];
  const practice = dailyPracticeEntries[getDailyIndex(dateKey,dailyPracticeEntries.length,1)];
  const set = (id,value) => {
    const node = document.getElementById(id);
    if (node) node.textContent = value;
  };
  set('dailyWisdomReference',wisdom.reference);
  set('dailyWisdomVerse',wisdom.verse);
  set('dailyWisdomMeaning',wisdom.meaning);
  set('dailyWisdomReflection',wisdom.reflection);
  set('dailyPracticeSymbol',practice.symbol);
  set('dailyPracticeTitle',practice.title);
  set('dailyPracticeDescription',practice.description);
}


function closeDrawer() {
  document.body.classList.remove('drawer-open');
  document.getElementById('menuToggle')?.setAttribute('aria-expanded', 'false');
  document.getElementById('sideDrawer')?.setAttribute('aria-hidden', 'true');
}
function openDrawer() {
  document.body.classList.add('drawer-open');
  document.getElementById('menuToggle')?.setAttribute('aria-expanded', 'true');
  document.getElementById('sideDrawer')?.setAttribute('aria-hidden', 'false');
}

function setNavigation(current) {
  document.querySelectorAll('[data-nav]').forEach(item => {
    item.classList.toggle('active', item.dataset.nav === current);
  });
}

function saveItems() {
  localStorage.setItem('tattva-saved', JSON.stringify([...saved]));
}

function itemIcon(item, className = 'entry-symbol') {
  return item.icon
    ? `<div class="${className} deity-icon"><img src="./${item.icon}" alt="${item.title} deity icon"></div>`
    : `<div class="${className}">${item.symbol}</div>`;
}

function itemCard(item, categoryKey) {
  const isSaved = saved.has(item.id);
  return `
    <article class="library-entry" data-open-item="${item.id}" data-category="${categoryKey}">
      ${itemIcon(item)}
      <div class="entry-copy">
        <strong>${item.title}</strong>
        <small>${item.subtitle}</small>
        <span class="entry-status">${item.status || 'Collection'}</span>
      </div>
      <button class="save-button" type="button" data-save-item="${item.id}" aria-label="${isSaved ? 'Remove from' : 'Add to'} favourites">${isSaved ? '♥' : '♡'}</button>
      <span class="entry-arrow">›</span>
    </article>`;
}

const PANCHANGA_ENGINE_URL = 'https://cdn.jsdelivr.net/npm/panchang-ts@5.4.0/+esm';
const PANCHANGA_ZONE = 'Asia/Kolkata';
const PANCHANGA_LOCATION = {latitude:17.3850,longitude:78.4867};
let panchangaEnginePromise = null;
let panchangaRenderToken = 0;

function hyderabadDateKey(date) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone:PANCHANGA_ZONE,year:'numeric',month:'2-digit',day:'2-digit'
  }).formatToParts(date);
  const values = Object.fromEntries(parts.map(part => [part.type,part.value]));
  return `${values.year}-${values.month}-${values.day}`;
}
function dateForPanchanga(date) {
  return new Date(`${hyderabadDateKey(date)}T12:00:00+05:30`);
}
async function getPanchangaResult(date) {
  if (!panchangaEnginePromise) {
    panchangaEnginePromise = import(PANCHANGA_ENGINE_URL).then(module => {
      if (typeof module.getDailyPanchang !== 'function' || typeof module.computeFestivalsInRange !== 'function') throw new Error('Panchanga engine entry points are unavailable.');
      return module;
    }).catch(error => {
      panchangaEnginePromise = null;
      throw error;
    });
  }
  const engine = await panchangaEnginePromise;
  return engine.getDailyPanchang(dateForPanchanga(date), PANCHANGA_LOCATION, {
    timezone:PANCHANGA_ZONE,
    ayanamsa:'lahiri',
    language:'en',
    masaSystem:'amanta',
    region:'telangana'
  });
}
function localClock(value) {
  return value ? value.slice(11,16) : '—';
}
function periodClock(period) {
  if (!period?.startLocal || !period?.endLocal) return '—';
  return `${localClock(period.startLocal)} – ${localClock(period.endLocal)}`;
}
function angaLabel(item) {
  if (!item) return '—';
  const end = localClock(item.endTimeLocal);
  return end === '—' ? item.name : `${item.name} · ${end}`;
}
function setText(id,value) {
  const node = document.getElementById(id);
  if (node) node.textContent = value ?? '—';
}
function renderHomePanchanga() {
  const token = ++panchangaRenderToken;
  const system = localStorage.getItem('tattva-panchanga-system') || 'drik';
  if (system !== 'drik') {
    setText('homePanchangaNote','Traditional calculations are being prepared. Drik values are not mixed into this view.');
    return;
  }
  setText('homePanchangaNote','Calculating the sunrise-based Panchangam for Hyderabad…');
  (async () => {
    try {
      const now = new Date();
  renderDailyContent(now);
      let result = await getPanchangaResult(now);
      if (result?.sun?.rise && now < result.sun.rise) {
        const previousDate = new Date(now.getTime() - 86400000);
        result = await getPanchangaResult(previousDate);
      }
      if (token !== panchangaRenderToken || currentRoute.type !== 'home') return;
      if (!result) throw new Error('No sunrise is available for this date and location.');
      const tithi = result.angas.tithis[0];
      const nakshatra = result.angas.nakshatras[0];
      setText('homeTithi',tithi?.name || '—');
      setText('homeNakshatra',nakshatra?.name || '—');
      setText('homeMasa',result.calendar.chandramasa.amantaName || result.calendar.chandramasa.name || '—');
      setText('homeVara',result.angas.vara.englishName || result.angas.vara.name || '—');
      setText('homePanchangaNote','Drik Ganita · panchang-ts v5.4.0 · Lahiri ayanamsa · Telugu Amanta month · Hyderabad local sunrise.');
    } catch (error) {
      if (token !== panchangaRenderToken || currentRoute.type !== 'home') return;
      setText('homeTithi','Unavailable');
      setText('homeNakshatra','Unavailable');
      setText('homeMasa','Unavailable');
      setText('homeVara','—');
      setText('homePanchangaNote','Panchangam could not be loaded. Connect to the internet and reopen this page; no estimated values are shown.');
    }
  })();
}

function renderHome() {
  currentRoute = {type:'home'};
  main.innerHTML = homeMarkup;
  const now = new Date();
  const dateOptions = {day:'numeric',month:'long',year:'numeric'};
  const weekday = new Intl.DateTimeFormat('en-IN',{weekday:'long',timeZone:PANCHANGA_ZONE}).format(now);
  const dateText = new Intl.DateTimeFormat('en-IN',{...dateOptions,timeZone:PANCHANGA_ZONE}).format(now);
  const preferredSystem = localStorage.getItem('tattva-panchanga-system') || 'drik';
  const systemTag = document.querySelector('.panchanga-system-tag');
  if (systemTag) systemTag.textContent = preferredSystem === 'traditional' ? 'TRADITIONAL' : 'DRIK';
  const weekdayNode = document.getElementById('todayWeekday');
  const dateNode = document.getElementById('todayDate');
  if (weekdayNode) weekdayNode.textContent = weekday;
  if (dateNode) dateNode.textContent = dateText;
  setNavigation('home');
  renderHomePanchanga();
}

function renderLibrary() {
  currentRoute = {type:'library'};
  const cards = Object.entries(categories).map(([key,category]) => `
    <button class="library-category-card" type="button" data-library-category="${key}">
      <span class="library-category-symbol">${category.symbol}</span>
      <span class="library-category-copy"><strong>${category.title}</strong><small>${category.subtitle}</small><em>${category.items.length} ${category.items.length===1?'collection':'collections'}</em></span>
      <span class="entry-arrow">›</span>
    </button>`).join('');
  main.innerHTML = `
    <section class="inner-page library-page">
      <div class="page-intro"><span class="page-symbol">▤</span><p class="eyebrow">DEVOTION · WISDOM · TRADITION</p><h1>Library</h1><p>Explore prayers, songs and timeless teachings.</p></div>
      <div class="library-category-list">${cards}</div>
    </section>`;
  setNavigation('library');
}


const PC_TE_WEEKDAYS=['ఆదివారం','సోమవారం','మంగళవారం','బుధవారం','గురువారం','శుక్రవారం','శనివారం'];
const PC_TE_TITHI={pratipada:'పాడ్యమి',dwitiya:'విదియ',tritiya:'తదియ',chaturthi:'చవితి',panchami:'పంచమి',shashthi:'షష్ఠి',saptami:'సప్తమి',ashtami:'అష్టమి',navami:'నవమి',dashami:'దశమి',ekadashi:'ఏకాదశి',dwadashi:'ద్వాదశి',trayodashi:'త్రయోదశి',chaturdashi:'చతుర్దశి',purnima:'పౌర్ణమి',amavasya:'అమావాస్య'};
const PC_TE_YOGA={vishkambha:'విష్కంభం',priti:'ప్రీతి',ayushman:'ఆయుష్మాన్',saubhagya:'సౌభాగ్యం',shobhana:'శోభనం',atiganda:'అతిగండం',sukarma:'సుకర్మ',dhriti:'ధృతి',shula:'శూలం',ganda:'గండం',vriddhi:'వృద్ధి',dhruva:'ధ్రువం',vyaghata:'వ్యాఘాతం',harshana:'హర్షణం',vajra:'వజ్రం',siddhi:'సిద్ధి',vyatipata:'వ్యతీపాతం',variyan:'వరీయాన్',parigha:'పరిఘం',shiva:'శివం',siddha:'సిద్ధం',sadhya:'సాధ్యం',shubha:'శుభం',shukla:'శుక్లం',brahma:'బ్రహ్మ',indra:'ఇంద్రం',vaidhriti:'వైధృతి'};
const PC_TE_KARANA={bava:'బవ',balava:'బాలవ',kaulava:'కౌలవ',taitila:'తైతుల',gara:'గరజ',vanija:'వణిజ',vishti:'విష్టి',shakuni:'శకుని',chatushpada:'చతుష్పాద',naga:'నాగ',kimstughna:'కింస్తుఘ్న'};
const PC_TE_MASA={Chaitra:'చైత్రం',Vaishakha:'వైశాఖం',Jyeshtha:'జ్యేష్ఠం',Ashadha:'ఆషాఢం',Shravana:'శ్రావణం',Bhadrapada:'భాద్రపదం',Ashwayuja:'ఆశ్వయుజం',Ashvina:'ఆశ్వయుజం',Kartika:'కార్తీకం',Margashirsha:'మార్గశిరం',Pausha:'పుష్యం',Magha:'మాఘం',Phalguna:'ఫాల్గుణం'};
function pcSetBi(id,te,en){const node=document.getElementById(id);if(node)node.textContent=te||'—'}
const PC_TE_NAK={ashwini:'అశ్విని',bharani:'భరణి',krittika:'కృత్తిక',rohini:'రోహిణి',mrigashira:'మృగశిర',ardra:'ఆరుద్ర',punarvasu:'పునర్వసు',pushya:'పుష్యమి',ashlesha:'ఆశ్లేష',magha:'మఖ',purva_phalguni:'పుబ్బ',uttara_phalguni:'ఉత్తర',hasta:'హస్త',chitra:'చిత్త',swati:'స్వాతి',vishakha:'విశాఖ',anuradha:'అనూరాధ',jyeshtha:'జ్యేష్ఠ',mula:'మూల',purva_ashadha:'పూర్వాషాఢ',uttara_ashadha:'ఉత్తరాషాఢ',shravana:'శ్రవణం',dhanishta:'ధనిష్ఠ',shatabhisha:'శతభిషం',purva_bhadrapada:'పూర్వాభాద్ర',uttara_bhadrapada:'ఉత్తరాభాద్ర',revati:'రేవతి'};
const PC_TE_FEST={ugadi:'ఉగాది',rama_navami:'శ్రీరామ నవమి',akshaya_tritiya:'అక్షయ తృతీయ',guru_purnima:'గురు పౌర్ణమి',nag_panchami:'నాగ పంచమి',raksha_bandhan:'రక్షాబంధన్',krishna_janmashtami:'శ్రీకృష్ణ జన్మాష్టమి',ganesh_chaturthi:'వినాయక చవితి',ganesha_chaturthi:'వినాయక చవితి',mahalaya_amavasya:'మహాలయ అమావాస్య',navratri:'శరన్నవరాత్రులు',durga_ashtami:'దుర్గాష్టమి',vijaya_dashami:'విజయదశమి',dussehra:'దసరా',dhanteras:'ధనత్రయోదశి',narak_chaturdashi:'నరక చతుర్దశి',diwali:'దీపావళి',holika_dahan:'హోలికా దహనం',holi:'హోలీ',maha_shivaratri:'మహాశివరాత్రి',sankranti:'సంక్రాంతి',makara_sankranti:'మకర సంక్రాంతి',pongal:'పొంగల్',ratha_saptami:'రథసప్తమి',skanda_shashthi:'స్కంద షష్ఠి',ayyappa_makara_jyothi:'అయ్యప్ప మకరజ్యోతి',onam:'ఓణం',karthigai_deepam:'కార్తీక దీపం',ekadashi:'ఏకాదశి',pradosha:'ప్రదోష వ్రతం',masik_shivaratri:'మాస శివరాత్రి',sankashti_chaturthi:'సంకష్టహర చతుర్థి',vaikuntha_ekadashi:'వైకుంఠ ఏకాదశి'};
let pcCalendarMonth=new Date(new Date().getFullYear(),new Date().getMonth(),1);
function pcDateKey(date){return hyderabadDateKey(date)}
function pcDateFromKey(key){return new Date(key+'T12:00:00+05:30')}
function pcShiftDate(key,days){const p=key.split('-').map(Number);return new Date(Date.UTC(p[0],p[1]-1,p[2]+days,12)).toISOString().slice(0,10)}
function pcTe(map,name){if(!name)return '—';const k=String(name).toLowerCase().replace(/[^a-z]/g,'_').replace(/^_+|_+$/g,'');return map[k]||map[k.split('_').pop()]||'—'}
function pcBi(te,en){return '<span class="pc-te">'+(te||'—')+'</span><small class="pc-en">'+(en||'—')+'</small>'}
async function pcFestivalRange(from,to){const mod=await panchangaEnginePromise;const rows=mod.computeFestivalsInRange(pcDateFromKey(from),pcDateFromKey(to),PANCHANGA_LOCATION,{timezone:PANCHANGA_ZONE,ayanamsa:'lahiri',language:'en',masaSystem:'amanta',region:'telangana'})||[];return rows.map(x=>({date:pcDateKey(x.date),festival:x.festival})).sort((a,b)=>a.date.localeCompare(b.date))}
function pcDrawCalendar(rows){const y=pcCalendarMonth.getFullYear(),m=pcCalendarMonth.getMonth(),first=new Date(Date.UTC(y,m,1)).getUTCDay(),days=new Date(Date.UTC(y,m+1,0)).getUTCDate(),selected=pcDateKey(panchangaSelectedDate),marks=new Set(rows.map(x=>x.date));const title=document.getElementById('pcMonthTitle'),grid=document.getElementById('pcMonthGrid');if(title)title.textContent=new Intl.DateTimeFormat('en-IN',{month:'long',year:'numeric'}).format(new Date(y,m,15));if(!grid)return;let html=['ఆది','సోమ','మంగళ','బుధ','గురు','శుక్ర','శని'].map(x=>'<span class="pc-weekday">'+x+'</span>').join('');for(let i=0;i<first;i++)html+='<i class="pc-blank"></i>';for(let d=1;d<=days;d++){const k=y+'-'+String(m+1).padStart(2,'0')+'-'+String(d).padStart(2,'0');html+='<button type="button" class="pc-day'+(k===selected?' selected':'')+(marks.has(k)?' marked':'')+'" data-pc-date="'+k+'">'+d+(marks.has(k)?'<i></i>':'')+'</button>'}grid.innerHTML=html}
function pcFestivalList(id,rows,empty,clickable){const node=document.getElementById(id);if(!node)return;if(!rows.length){node.textContent=empty;return}node.innerHTML=rows.map(x=>{const f=x.festival;const date=new Intl.DateTimeFormat('en-IN',{day:'numeric',month:'short',year:'numeric',timeZone:PANCHANGA_ZONE}).format(pcDateFromKey(x.date));const type=({major:'ప్రధాన పర్వదినం · Major festival',minor:'ప్రత్యేక ఆచరణ · Observance',ekadashi:'ఏకాదశి వ్రతం · Ekadashi',smarta_ekadashi:'స్మార్త ఏకాదశి · Smarta',vaishnava_ekadashi:'వైష్ణవ ఏకాదశి · Vaishnava',pradosha:'ప్రదోష వ్రతం · Recurring',sankranti:'సంక్రాంతి · Solar transition'})[f.type]||'ఆచరణ · Observance';return '<button type="button" class="pc-festival" '+(clickable?'data-pc-date="'+x.date+'"':'')+'><span>'+date+'</span><strong>'+(PC_TE_FEST[f.key]||f.name)+'<small>'+f.name+'</small><em>'+type+'</em></strong>'+(clickable?'<b>›</b>':'')+'</button>'}).join('')}
function pcMakeSankalpam(result,key){const t=result.angas.tithis[0],n=result.angas.nakshatras[0],y=result.angas.yogas[0],c=result.angas.karanas[0],day=PC_TE_WEEKDAYS[pcDateFromKey(key).getDay()],masa=result.calendar.chandramasa.amantaName||result.calendar.chandramasa.name||'—',masaTe=PC_TE_MASA[masa]||masa,paksha=String(t?.paksha||'').toLowerCase().includes('krishna')?'బహుళ పక్షం':'శుక్ల పక్షం';setText('pcSankalpam','శుభే శోభనే ముహూర్తే, జంబూద్వీపే, భరతవర్షే, భరతఖండే, '+masaTe+' మాసే, '+paksha+', '+pcTe(PC_TE_TITHI,t?.name)+' తిథౌ, '+day+' వాసరే, '+pcTe(PC_TE_NAK,n?.name)+' నక్షత్రే, '+pcTe(PC_TE_YOGA,y?.name)+' యోగే, '+pcTe(PC_TE_KARANA,c?.name)+' కరణే, మమ ఉపాత్త సమస్త దురితక్షయ ద్వారా శ్రీ పరమేశ్వర ప్రీత్యర్థం నిత్యపూజాం కరిష్యే।');setText('pcSankalpamMeaning','For '+key+' ('+day+'), in '+masaTe+' ('+masa+'), '+paksha+', '+(t?.name||'—')+' tithi, '+(n?.name||'—')+' nakshatra, '+(y?.name||'—')+' yoga and '+(c?.name||'—')+' karana, I begin this daily worship with devotion to the Divine.')}
function pcSelectDate(key){panchangaSelectedDate=pcDateFromKey(key);pcCalendarMonth=new Date(Number(key.slice(0,4)),Number(key.slice(5,7))-1,1);renderPanchangam()}
let pcActiveSlide=0;
function pcSetActiveSlide(index){pcActiveSlide=Math.max(0,Math.min(5,index));document.querySelectorAll('[data-pc-panel]').forEach((panel,i)=>{const active=i===pcActiveSlide;panel.hidden=!active;panel.classList.toggle('active',active)});document.querySelectorAll('[data-pc-slide]').forEach((tab,i)=>{const active=i===pcActiveSlide;tab.classList.toggle('active',active);if(active)tab.setAttribute('aria-current','page');else tab.removeAttribute('aria-current')});setText('pcSlideCount',(pcActiveSlide+1)+' / 6')}

function renderPanchangam() {
  currentRoute = {type:'panchangam'};
  main.innerHTML = `
    <section class="inner-page panchangam-page">
      <button class="back-link" type="button" data-go-back><span>←</span> Back</button>
      <div class="page-intro"><span class="page-symbol">☼</span><p class="eyebrow">DAILY CALENDAR · దిన పంచాంగం</p><h1>దిన పంచాంగం</h1><p>Detailed Panchangam · Hyderabad, India</p></div>
      <div class="panchanga-controls">
        <label for="panchangaSystem">Panchanga System</label>
        <select id="panchangaSystem" class="tattva-select"><option value="drik">Drik Panchangam (Default)</option><option value="traditional">Traditional Panchangam</option></select>
        <div id="siddhantaWrap" hidden><label for="siddhantaSelect">Siddhanta</label><select id="siddhantaSelect" class="tattva-select"><option value="surya">Surya Siddhanta</option><option value="other" disabled>Other Siddhanta · Coming soon</option></select><p class="select-note">Traditional calculations are not connected yet. Drik values are never substituted.</p></div>
      </div>
      <div class="panchanga-date-row"><div><span class="eyebrow">SELECTED DATE</span><strong id="panchangaDate"></strong></div></div>
      <section class="pc-calendar-card" aria-label="Monthly calendar">
        <div class="pc-calendar-head"><button type="button" id="pcPrevMonth" aria-label="Previous month">‹</button><strong id="pcMonthTitle">Month</strong><button type="button" id="pcNextMonth" aria-label="Next month">›</button></div>
        <div class="pc-calendar-grid" id="pcMonthGrid"></div>
        <div class="pc-calendar-foot"><small>● Festival date</small><button type="button" id="pcToday">Today</button></div>
        <p class="pc-hint">Select a date to view its Panchangam. Festival dates are marked.</p>
      </section>
      <section class="pc-slider-card" aria-label="Panchangam details">
        <nav class="pc-slide-tabs" aria-label="Panchangam sections">
          <button type="button" data-pc-slide="0" class="active" aria-current="page">Panchangam</button>
          <button type="button" data-pc-slide="1">Sun & Moon</button>
          <button type="button" data-pc-slide="2">Daily Timings</button>
          <button type="button" data-pc-slide="3">Festivals</button>
          <button type="button" data-pc-slide="4">Upcoming</button>
          <button type="button" data-pc-slide="5">Sankalpam</button>
        </nav>
        <div class="pc-slider-viewport" id="pcSliderViewport">
          <section class="pc-slide active" data-pc-panel="0">
            <h2>Panchangam</h2><div class="panchanga-grid">
              <article><span>Vikram Samvat</span><strong id="pcVikram">—</strong></article>
              <article><span>Shaka Samvat</span><strong id="pcShaka">—</strong></article>
              <article><span>Lunar Masa</span><strong id="pcMasa">—</strong></article>
              <article><span>Paksha</span><strong id="pcPaksha">—</strong></article>
              <article><span>Tithi</span><strong id="pcTithi">—</strong></article>
              <article><span>Vara</span><strong id="pcVara">—</strong></article>
              <article><span>Nakshatra</span><strong id="pcNakshatra">—</strong></article>
              <article><span>Yoga</span><strong id="pcYoga">—</strong></article>
              <article><span>Karana</span><strong id="pcKarana">—</strong></article>
            </div>
          </section>
          <section class="pc-slide" data-pc-panel="1" hidden>
            <h2>Sun & Moon</h2><div class="panchanga-grid two-col">
              <article><span>Sunrise</span><strong id="pcSunrise">—</strong></article><article><span>Sunset</span><strong id="pcSunset">—</strong></article>
              <article><span>Moonrise</span><strong id="pcMoonrise">—</strong></article><article><span>Moonset</span><strong id="pcMoonset">—</strong></article>
            </div>
          </section>
          <section class="pc-slide" data-pc-panel="2" hidden>
            <h2>Daily Timings</h2><div class="panchanga-grid two-col">
              <article><span>Rahu Kalam</span><strong id="pcRahu">—</strong></article><article><span>Yamagandam</span><strong id="pcYama">—</strong></article>
              <article><span>Gulika Kalam</span><strong id="pcGulika">—</strong></article><article><span>Abhijit Muhurtham</span><strong id="pcAbhijit">—</strong></article>
            </div>
          </section>
          <section class="pc-slide" data-pc-panel="3" hidden>
            <h2>Today's Festivals</h2><div class="panchanga-empty" id="panchangaFestivals">Loading regional observances…</div>
          </section>
          <section class="pc-slide" data-pc-panel="4" hidden>
            <h2>Upcoming Festivals</h2><p class="pc-hint">Next 90 days · Select a festival to jump to its date.</p><div id="pcUpcomingFestivals" class="pc-festival-list">Loading…</div>
          </section>
          <section class="pc-slide" data-pc-panel="5" hidden>
            <h2>Sankalpam</h2><p class="pc-hint">Generated from the selected date · No personal details required.</p><p id="pcSankalpam" class="pc-sankalpam">సంకల్పం లోడ్ అవుతోంది…</p><p id="pcSankalpamMeaning" class="pc-hint"></p><button type="button" id="pcCopySankalpam" class="pc-copy">సంకల్పం కాపీ చేయండి · Copy Sankalpam</button>
          </section>
        </div>
        <div class="pc-slider-footer"><span id="pcSlideCount">1 / 6</span><span>Swipe or choose a section</span><div><button type="button" id="pcSlidePrev" aria-label="Previous section">‹</button><button type="button" id="pcSlideNext" aria-label="Next section">›</button></div></div>
      </section>
      <div class="panchanga-status"><span class="status-dot"></span><div><strong id="panchangaStatusTitle">Loading Drik calculations…</strong><p id="panchangaStatusText">Calculating Panchangam for Hyderabad.</p></div></div>
      <p class="data-integrity-note panchanga-method-note">Drik Ganita · panchang-ts v5.4.0 · Lahiri ayanamsa · Telugu Amanta month · Telangana regional observances · Hyderabad. Panchanga values are displayed in Telugu.</p>
    </section>`;
  const savedSystem=localStorage.getItem('tattva-panchanga-system')||'drik';
  const savedSiddhanta=localStorage.getItem('tattva-siddhanta')||'surya';
  document.getElementById('panchangaSystem').value=savedSystem;
  document.getElementById('siddhantaSelect').value=savedSiddhanta;
  document.getElementById('siddhantaWrap').hidden=savedSystem!=='traditional';
  const dateKey=hyderabadDateKey(panchangaSelectedDate);
  setText('panchangaDate',new Intl.DateTimeFormat('en-IN',{timeZone:PANCHANGA_ZONE,weekday:'long',day:'numeric',month:'long',year:'numeric'}).format(dateForPanchanga(panchangaSelectedDate)));
  setNavigation('home');
  pcSetActiveSlide(0);
  const token=++panchangaRenderToken;
  pcDrawCalendar([]);
  if(savedSystem==='traditional'){
    setText('panchangaStatusTitle','Traditional Panchangam is planned');
    setText('panchangaStatusText','Selected tradition: '+(savedSiddhanta==='surya'?'Surya Siddhanta':'Other Siddhanta')+'. Its verified calculation source is not connected; Drik values are not substituted.');
    setText('panchangaFestivals','Verified traditional observances will appear when the selected Siddhanta source is implemented.');
    setText('pcUpcomingFestivals','Traditional upcoming festivals are not available until that source is connected.');
    ['pcVikram','pcShaka','pcMasa','pcPaksha','pcTithi','pcVara','pcNakshatra','pcYoga','pcKarana','pcSunrise','pcSunset','pcMoonrise','pcMoonset','pcRahu','pcYama','pcGulika','pcAbhijit'].forEach(id=>setText(id,'—'));
    return;
  }
  (async()=>{
    try{
      const result=await getPanchangaResult(panchangaSelectedDate);
      if(token!==panchangaRenderToken||currentRoute.type!=='panchangam')return;
      if(!result)throw new Error('No sunrise result');
      const tithi=result.angas.tithis[0],nakshatra=result.angas.nakshatras[0],yoga=result.angas.yogas[0],karana=result.angas.karanas[0];
      const masa=result.calendar.chandramasa.amantaName||result.calendar.chandramasa.name||'—';
      pcSetBi('pcVikram',String(result.calendar.samvat.vikramSamvat??'—'),'');
      pcSetBi('pcShaka',String(result.calendar.samvat.shakaSamvat??'—'),'');
      pcSetBi('pcMasa',PC_TE_MASA[masa]||masa,'');
      pcSetBi('pcPaksha',String(tithi?.paksha||'').toLowerCase().includes('krishna')?'బహుళ పక్షం':'శుక్ల పక్షం','');
      pcSetBi('pcTithi',pcTe(PC_TE_TITHI,tithi?.name),'');
      pcSetBi('pcVara',PC_TE_WEEKDAYS[dateForPanchanga(panchangaSelectedDate).getDay()],'');
      pcSetBi('pcNakshatra',pcTe(PC_TE_NAK,nakshatra?.name),'');
      pcSetBi('pcYoga',pcTe(PC_TE_YOGA,yoga?.name),'');
      pcSetBi('pcKarana',pcTe(PC_TE_KARANA,karana?.name),'');
      setText('pcSunrise',localClock(result.sun.riseLocal));setText('pcSunset',localClock(result.sun.setLocal));
      setText('pcMoonrise',localClock(result.moon.riseLocal));setText('pcMoonset',localClock(result.moon.setLocal));
      setText('pcRahu',periodClock(result.inauspicious.rahuKalam));setText('pcYama',periodClock(result.inauspicious.yamaganda));
      setText('pcGulika',periodClock(result.inauspicious.gulikaKalam));setText('pcAbhijit',periodClock(result.muhurtas.abhijit));
      const festivals=Array.isArray(result.festivals)?result.festivals:[];
      pcFestivalList('panchangaFestivals',festivals.map(festival=>({date:dateKey,festival})),'No listed observances for this day in the Telangana regional calendar.',false);
      pcMakeSankalpam(result,dateKey);
      setText('panchangaStatusTitle','Drik Panchangam calculated · దృక్ పంచాంగం');
      setText('panchangaStatusText','Hyderabad · Lahiri ayanamsa · Telugu Amanta month. Angas are read at local sunrise; end times are shown where available.');
      const monthStart=pcCalendarMonth.getFullYear()+'-'+String(pcCalendarMonth.getMonth()+1).padStart(2,'0')+'-01';
      const monthEnd=pcShiftDate(monthStart,new Date(pcCalendarMonth.getFullYear(),pcCalendarMonth.getMonth()+1,0).getDate());
      const ranges=await Promise.all([pcFestivalRange(monthStart,monthEnd),pcFestivalRange(dateKey,pcShiftDate(dateKey,90))]);
      if(token!==panchangaRenderToken||currentRoute.type!=='panchangam')return;
      pcDrawCalendar(ranges[0]);
      pcFestivalList('pcUpcomingFestivals',ranges[1],'No listed festivals in the next 90 days.',true);
    }catch(error){
      if(token!==panchangaRenderToken||currentRoute.type!=='panchangam')return;
      console.error('Panchangam failed:',error);
      setText('panchangaStatusTitle','Panchangam could not be calculated');
      setText('panchangaStatusText','Calculation or festival data is unavailable. Check your connection; no estimated values are shown.');
      setText('panchangaFestivals','Festival data unavailable.');
      setText('pcUpcomingFestivals','Upcoming festival data unavailable.');
    }
  })();
}

let panchangaSelectedDate = new Date();
function renderSearch(query='') {
  currentRoute = {type:'search',query};
  const q = query.trim().toLocaleLowerCase();
  const matches = allItems.filter(item => `${item.title} ${item.subtitle} ${categoryNames[Object.keys(categories).find(key=>categories[key].items.some(entry=>entry.id===item.id))]}`.toLocaleLowerCase().includes(q));
  const results = q ? matches.map(item => {
    const key = Object.keys(categories).find(k=>categories[k].items.some(entry=>entry.id===item.id));
    return itemCard(item,key);
  }).join('') : '<p class="page-note">Search across poojas, mantras, bhajans, scriptures and daily practice.</p>';
  main.innerHTML = `
    <section class="inner-page search-page">
      <button class="back-link" type="button" data-go-back><span>←</span> Back</button>
      <div class="page-intro"><span class="page-symbol">⌕</span><p class="eyebrow">FIND YOUR WAY</p><h1>Search TATTVA</h1><p>Discover devotional content across the library.</p></div>
      <label class="global-search"><span>⌕</span><input id="globalSearchInput" type="search" placeholder="Search poojas, mantras, bhajans…" value="${query.replace(/&/g,'&amp;').replace(/"/g,'&quot;')}" autocomplete="off"></label>
      <div id="searchResults" class="page-entry-list">${results}</div>
      ${q && !matches.length ? '<p class="page-note">No matching collections yet. Try another word.</p>' : ''}
    </section>`;
  setNavigation('library');
  document.getElementById('globalSearchInput')?.focus({preventScroll:true});
}

function renderCategory(key) {
  const category = categories[key];
  if (!category) return renderHome();
  currentRoute = {type:'category',key};
  const entries = category.items;
  main.innerHTML = `
    <section class="inner-page">
      <button class="back-link" type="button" data-go-back><span>←</span> Back to TATTVA</button>
      <div class="page-intro">
        <span class="page-symbol">${category.symbol}</span>
        <p class="eyebrow">EXPLORE THE LIBRARY</p>
        <h1>${category.title}</h1>
        <p>${category.subtitle}</p>
      </div>
      <div class="page-description">${category.intro}</div>
      <div class="page-list-heading"><div><p class="eyebrow">THE COLLECTION</p><h2>${entries.length} ${entries.length === 1 ? 'collection' : 'collections'}</h2></div></div>
      <div class="page-entry-list">${entries.map(item => itemCard(item, key)).join('')}</div>
      <p class="page-note">More collections will be added as the TATTVA library grows.</p>
    </section>`;
  setNavigation('library');
}

function makePoojaSectionsCollapsible(target) {
  target.querySelectorAll('section.section').forEach(section => {
    const heading = section.querySelector(':scope > h2');
    if (!heading) return;
    const details = document.createElement('details');
    details.className = 'pooja-accordion';
    details.id = section.id;
    const summary = document.createElement('summary');
    const check = heading.querySelector('input.check');
    const title = document.createElement('span');
    title.className = 'accordion-title';
    title.textContent = heading.textContent.replace(/^\\s*\\d+\\.\\s*/, '').trim();
    const chevron = document.createElement('span');
    chevron.className = 'accordion-chevron';
    chevron.setAttribute('aria-hidden', 'true');
    chevron.textContent = '⌄';
    if (check) {
      check.setAttribute('aria-label', 'Mark section complete');
      check.addEventListener('click', event => event.stopPropagation());
      summary.append(check);
    }
    summary.append(title, chevron);
    const content = document.createElement('div');
    content.className = 'accordion-content';
    Array.from(section.children).forEach(child => {
      if (child !== heading) content.append(child);
    });
    details.append(summary, content);
    section.replaceWith(details);
  });
}

function renderItem(id, categoryKey) {
  const category = categories[categoryKey];
  const item = allItems.find(entry => entry.id === id);
  if (!item || !category) return renderHome();
  currentRoute = {type:'item',id,categoryKey};
  setNavigation('library');

  if (id === 'ayyappa-bhajans') {
    main.innerHTML = `
      <section class="inner-page detail-page">
        <button class="back-link" type="button" data-go-category="${categoryKey}"><span>←</span> ${category.title}</button>
        <div class="detail-heading">
          <span class="page-symbol">🙏</span>
          <p class="eyebrow">TATTVA · BHAJANS · AYYAPPA</p>
          <h1>అయ్యప్ప భజనలు</h1>
          <p>భక్తితో పాడండి · స్వామియే శరణం అయ్యప్ప</p>
        </div>
        <div id="ayyappaBhajans" class="pooja-handbook"><p class="page-note">భజన లోడ్ అవుతోంది…</p></div>
      </section>`;
    fetch('./data/ayyappa-bhajans.html')
      .then(response => {
        if (!response.ok) throw new Error('Unable to load bhajan');
        return response.text();
      })
      .then(html => {
        const target = document.getElementById('ayyappaBhajans');
        if (target && currentRoute.type === 'item' && currentRoute.id === id) target.innerHTML = html;
      })
      .catch(() => {
        const target = document.getElementById('ayyappaBhajans');
        if (target) target.innerHTML = '<p class="page-note">భజన ప్రస్తుతం లోడ్ కాలేదు. దయచేసి మళ్లీ ప్రయత్నించండి.</p>';
      });
    return;
  }

  const bhajanCollections = {
    'shiva-bhajans': {file:'shiva-bhajans.html',heading:'శివ భజనలు',symbol:'🔱',invocation:'ఓం నమః శివాయ'},
    'ganesh-bhajans': {file:'ganesh-bhajans.html',heading:'గణేశ భజనలు',symbol:'🐘',invocation:'ఓం శ్రీ గణేశాయ నమః'},
    'subramanya-bhajans': {file:'subramanya-bhajans.html',heading:'సుబ్రహ్మణ్య భజనలు',symbol:'🦚',invocation:'ఓం శరవణభవ'}
  };
  if (bhajanCollections[id]) {
    const collection = bhajanCollections[id];
    const targetId = 'bhajanCollectionContent';
    main.innerHTML = `
      <section class="inner-page detail-page">
        <button class="back-link" type="button" data-go-category="${categoryKey}"><span>←</span> ${category.title}</button>
        <div class="detail-heading">
          <span class="page-symbol">${collection.symbol}</span>
          <p class="eyebrow">TATTVA · BHAJANS · ${item.title.toUpperCase()}</p>
          <h1>${collection.heading}</h1>
          <p>భక్తితో పాడండి · ${collection.invocation}</p>
        </div>
        <div id="${targetId}" class="pooja-handbook"><p class="page-note">భజనలు లోడ్ అవుతున్నాయి…</p></div>
      </section>`;
    fetch('./data/' + collection.file)
      .then(response => {
        if (!response.ok) throw new Error('Unable to load bhajan collection');
        return response.text();
      })
      .then(html => {
        const target = document.getElementById(targetId);
        if (target && currentRoute.type === 'item' && currentRoute.id === id) target.innerHTML = html;
      })
      .catch(() => {
        const target = document.getElementById(targetId);
        if (target) target.innerHTML = '<p class="page-note">భజనలు ప్రస్తుతం లోడ్ కాలేదు. దయచేసి మళ్లీ ప్రయత్నించండి.</p>';
      });
    return;
  }

  if (id !== 'ayyappa-pooja') {
    main.innerHTML = `
      <section class="inner-page detail-page">
        <button class="back-link" type="button" data-go-category="${categoryKey}"><span>←</span> ${category.title}</button>
        <div class="detail-heading">${itemIcon(item, 'page-symbol')}<p class="eyebrow">TATTVA · ${category.title.toUpperCase()}</p><h1>${item.title}</h1><p>${item.subtitle}</p></div>
        <div class="content-status"><span>✳</span><div><strong>Content is being prepared</strong><p>We are building this guide carefully, with clear steps, authentic text, meanings and references wherever applicable.</p></div></div>
      </section>`;
    return;
  }

  main.innerHTML = `
    <section class="inner-page detail-page pooja-detail">
      <button class="back-link" type="button" data-go-category="${categoryKey}"><span>←</span> ${category.title}</button>
      <div class="detail-heading">
        ${itemIcon(item, 'page-symbol')}
        <p class="eyebrow">TATTVA · AYYAPPA SWAMY</p>
        <h1>శ్రీ అయ్యప్ప స్వామి నిత్య పూజా క్రమము</h1>
        <p>సాంప్రదాయ తెలుగు గృహ పూజా విధానం</p>
        <p class="pooja-invocation">స్వామియే శరణం అయ్యప్ప</p>
      </div>
      <div id="poojaHandbook" class="pooja-handbook"><p class="page-note">పూజా విధానం లోడ్ అవుతోంది…</p></div>
    </section>`;

  fetch('./data/ayyappa-pooja.html')
    .then(response => {
      if (!response.ok) throw new Error('Unable to load pooja content');
      return response.text();
    })
    .then(html => {
      const target = document.getElementById('poojaHandbook');
      if (target && currentRoute.type === 'item' && currentRoute.id === id) {
        target.innerHTML = html;
        makePoojaSectionsCollapsible(target);
        target.querySelectorAll('a[href^="#"]').forEach(link => {
          link.addEventListener('click', event => {
            const targetSection = target.querySelector(link.getAttribute('href'));
            if (targetSection) {
              event.preventDefault();
              if (targetSection.tagName === 'DETAILS') targetSection.open = true;
              targetSection.scrollIntoView({behavior:'smooth',block:'start'});
            }
          });
        });
      }
    })
    .catch(() => {
      const target = document.getElementById('poojaHandbook');
      if (target) target.innerHTML = '<p class="page-note">పూజా విధానం ప్రస్తుతం లోడ్ కాలేదు. దయచేసి మళ్లీ ప్రయత్నించండి.</p>';
    });
}
function navigate(hash, push = true) {
  if (push) history.pushState({}, '', hash);
  const route = hash.replace(/^#/, '');
  if (!route || route === 'home') return renderHome();
  const parts = route.split('/');
  if (parts[0] === 'category') return renderCategory(parts[1]);
  if (parts[0] === 'library') return renderLibrary();
  if (parts[0] === 'panchangam') return renderPanchangam();
  if (parts[0] === 'search') return renderSearch(parts.slice(1).join('/'));
  if (parts[0] === 'item') {
    const item = allItems.find(entry => entry.id === parts[1]);
    const categoryKey = Object.keys(categories).find(key => categories[key].items.some(entry => entry.id === parts[1]));
    return renderItem(parts[1], categoryKey);
  }
  if (parts[0] === 'saved') return renderSaved();
  renderHome();
}

function renderSaved() {
  currentRoute = {type:'saved'};
  const entries = allItems.filter(item => saved.has(item.id));
  main.innerHTML = `
    <section class="inner-page">
      <button class="back-link" type="button" data-go-back><span>←</span> Back to TATTVA</button>
      <div class="page-intro"><span class="page-symbol">♡</span><p class="eyebrow">YOUR PERSONAL LIBRARY</p><h1>My Favourites</h1><p>Keep the prayers and teachings you return to.</p></div>
      <div class="page-entry-list">${entries.map(item => {
        const key = Object.keys(categories).find(categoryKey => categories[categoryKey].items.some(entry => entry.id === item.id));
        return itemCard(item, key);
      }).join('')}</div>
      ${entries.length ? '' : '<p class="page-note">Your saved collections will appear here. Tap the heart on any collection to save it.</p>'}
    </section>`;
  setNavigation('saved');
}

document.addEventListener('click', event => {
  if (event.target.closest('#menuToggle')) { openDrawer(); return; }
  if (event.target.closest('#drawerClose') || event.target.closest('#drawerBackdrop')) { closeDrawer(); return; }
  const drawerCategory = event.target.closest('[data-drawer-category]');
  if (drawerCategory) { const key = drawerCategory.dataset.drawerCategory; closeDrawer(); navigate('#category/' + key); return; }
  if (event.target.closest('[data-drawer-saved]')) { closeDrawer(); navigate('#saved'); return; }
  if (event.target.closest('[data-drawer-panchangam]')) { closeDrawer(); navigate('#panchangam'); return; }
  if (event.target.closest('#searchToggle')) { navigate('#search'); return; }
  if (event.target.closest('[data-open-panchangam]')) { navigate('#panchangam'); return; }
  const libraryCategory = event.target.closest('[data-library-category]');
  if (libraryCategory) { navigate('#category/' + libraryCategory.dataset.libraryCategory); return; }
  const slideTab=event.target.closest('[data-pc-slide]');if(slideTab){pcSetActiveSlide(Number(slideTab.dataset.pcSlide));return;}
  if(event.target.closest('#pcSlidePrev')){pcSetActiveSlide(pcActiveSlide-1);return;}
  if(event.target.closest('#pcSlideNext')){pcSetActiveSlide(pcActiveSlide+1);return;}
  if(event.target.closest('#pcPrevMonth')){pcCalendarMonth=new Date(pcCalendarMonth.getFullYear(),pcCalendarMonth.getMonth()-1,1);renderPanchangam();return;}
  if(event.target.closest('#pcNextMonth')){pcCalendarMonth=new Date(pcCalendarMonth.getFullYear(),pcCalendarMonth.getMonth()+1,1);renderPanchangam();return;}
  if(event.target.closest('#pcToday')){pcSelectDate(hyderabadDateKey(new Date()));return;}
  const pcDate=event.target.closest('[data-pc-date]');if(pcDate){pcSelectDate(pcDate.dataset.pcDate);return;}
  if(event.target.closest('#pcCopySankalpam')){const value=document.getElementById('pcSankalpam')?.textContent||'';if(navigator.clipboard?.writeText)navigator.clipboard.writeText(value).then(()=>setText('pcCopySankalpam','Copied')).catch(()=>setText('pcCopySankalpam','Copy unavailable'));return;}
  if (event.target.closest('#previousDay')) { panchangaSelectedDate.setDate(panchangaSelectedDate.getDate()-1); renderPanchangam(); return; }
  if (event.target.closest('#nextDay')) { panchangaSelectedDate.setDate(panchangaSelectedDate.getDate()+1); renderPanchangam(); return; }
  const categoryButton = event.target.closest('.category-card');
  if (categoryButton) {
    navigate(`#category/${categoryButton.dataset.category}`);
    return;
  }

  const saveButton = event.target.closest('[data-save-item]');
  if (saveButton) {
    const id = saveButton.dataset.saveItem;
    if (saved.has(id)) saved.delete(id);
    else saved.add(id);
    saveItems();
    if (currentRoute.type === 'category') renderCategory(currentRoute.key);
    else if (currentRoute.type === 'item') renderItem(currentRoute.id, currentRoute.categoryKey);
    else if (currentRoute.type === 'saved') renderSaved();
    else renderHome();
    return;
  }

  const entry = event.target.closest('[data-open-item]');
  if (entry && !event.target.closest('button')) {
    navigate(`#item/${entry.dataset.openItem}`);
    return;
  }

  if (event.target.closest('[data-go-back]')) {
    navigate(currentRoute.type === 'category' ? '#library' : '#home');
    return;
  }

  const backCategory = event.target.closest('[data-go-category]');
  if (backCategory) {
    navigate(`#category/${backCategory.dataset.goCategory}`);
    return;
  }

  if (event.target.closest('#showAll') || event.target.closest('#navLibrary')) {
    navigate('#library');
    return;
  }

  if (event.target.closest('#navSaved')) {
    navigate('#saved');
    return;
  }

  if (event.target.closest('[data-nav="home"]')) {
    navigate('#home');
  }
});
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeDrawer(); });
let pcTouchStartX=0;
document.addEventListener('touchstart',event=>{if(event.target.closest('#pcSliderViewport'))pcTouchStartX=event.changedTouches[0].clientX},{passive:true});
document.addEventListener('touchend',event=>{if(!event.target.closest('#pcSliderViewport'))return;const delta=event.changedTouches[0].clientX-pcTouchStartX;if(Math.abs(delta)>45)pcSetActiveSlide(pcActiveSlide+(delta<0?1:-1))},{passive:true});

document.addEventListener('input', event => {
  if (event.target.id !== 'globalSearchInput') return;
  const query = event.target.value.trim().toLocaleLowerCase();
  const list = document.getElementById('searchResults');
  if (!list) return;
  const matches = allItems.filter(item => `${item.title} ${item.subtitle} ${categoryNames[Object.keys(categories).find(key=>categories[key].items.some(entry=>entry.id===item.id))]}`.toLocaleLowerCase().includes(query));
  list.innerHTML = matches.map(item => {
    const key = Object.keys(categories).find(categoryKey => categories[categoryKey].items.some(entry => entry.id === item.id));
    return itemCard(item, key);
  }).join('') || '<p class="page-note">No matching collections yet. Try another word.</p>';
});
document.addEventListener('change', event => {
  if (event.target.id === 'panchangaSystem') {
    localStorage.setItem('tattva-panchanga-system', event.target.value);
    renderPanchangam();
    return;
  }
  if (event.target.id === 'siddhantaSelect') {
    localStorage.setItem('tattva-siddhanta', event.target.value);
    renderPanchangam();
  }
});

function applyTheme(theme) {
  const isDark = theme === 'dark';
  document.body.classList.toggle('dark', isDark);
  const toggle = document.getElementById('themeToggle');
  const glyph = toggle?.querySelector('.theme-glyph');
  if (glyph) glyph.textContent = isDark ? '☼' : '☾';
  if (toggle) {
    toggle.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
    toggle.title = isDark ? 'Switch to light mode' : 'Switch to dark mode';
  }
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', isDark ? '#101c18' : '#f5f1e8');
}

const savedTheme = localStorage.getItem('tattva-theme');
const legacyTheme = localStorage.getItem('tattva-dark');
const initialTheme = savedTheme || (legacyTheme === 'false' ? 'light' : 'dark');
applyTheme(initialTheme);

document.getElementById('themeToggle').addEventListener('click', () => {
  const nextTheme = document.body.classList.contains('dark') ? 'light' : 'dark';
  localStorage.setItem('tattva-theme', nextTheme);
  applyTheme(nextTheme);
});
window.addEventListener('popstate', () => navigate(window.location.hash || '#home', false));
navigate(window.location.hash || '#home', false);

if ('serviceWorker' in navigator) {
  let refreshingForWorker = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (refreshingForWorker) return;
    refreshingForWorker = true;
    window.location.reload();
  });

  window.addEventListener('load', async () => {
    try {
      const registration = await navigator.serviceWorker.register('./service-worker.js', {updateViaCache:'none'});
      await registration.update();
    } catch (_) {}
  });
}