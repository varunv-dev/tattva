/* TATTVA language foundation.
 * Profiles: te (Telugu), en (English), hybrid (preserve the pre-localization presentation).
 * Keep this module independent from content modules so future languages can be added safely.
 */
(function(global){
  'use strict';

  const STORAGE_KEY='tattva-content-language';
  const PROFILES=Object.freeze({
    te:Object.freeze({id:'te',label:'తెలుగు',documentLanguage:'te'}),
    en:Object.freeze({id:'en',label:'English',documentLanguage:'en'}),
    hybrid:Object.freeze({id:'hybrid',label:'Hybrid',documentLanguage:'en'})
  });
  const LEGACY_DATA_KEYS=Object.freeze([
    'tattva-theme','tattva-dark','tattva-saved','tattva-panchanga-system',
    'tattva-siddhanta','tattva-content-font-size','tattva-sadhana-selected',
    'tattva-sadhana-progress','tattva-ayyappa-pooja-progress',
    'tattva-scripture-progress','tattva-scripture-bookmarks'
  ]);

  function readStoredLanguage(){
    try{
      const value=global.localStorage.getItem(STORAGE_KEY);
      return Object.prototype.hasOwnProperty.call(PROFILES,value)?value:null;
    }catch(_){return null;}
  }

  function hasExistingInstallationData(){
    try{return LEGACY_DATA_KEYS.some(key=>global.localStorage.getItem(key)!==null);}
    catch(_){return false;}
  }

  function needsOnboarding(){
    return readStoredLanguage()===null&&!hasExistingInstallationData();
  }

  function getLanguage(){
    const stored=readStoredLanguage();
    if(stored)return stored;

    // Migrate installations that predate the language preference without
    // changing any of their other saved settings or devotional progress.
    if(hasExistingInstallationData()){
      try{global.localStorage.setItem(STORAGE_KEY,'te');}catch(_){}
      return 'te';
    }

    // Temporary runtime presentation for a genuinely new installation.
    // Phase 3 will present the mandatory language chooser before Home.
    return 'hybrid';
  }

  function setLanguage(language){
    if(!Object.prototype.hasOwnProperty.call(PROFILES,language)){
      throw new TypeError('Unsupported TATTVA language profile: '+language);
    }
    global.localStorage.setItem(STORAGE_KEY,language);
    global.dispatchEvent(new CustomEvent('tattva:languagechange',{detail:{language}}));
    return language;
  }

  function translate(key,dictionary,language=getLanguage()){
    const entry=dictionary?.[key];
    if(!entry||typeof entry[language]!=='string'||entry[language].trim()==='')return null;
    return entry[language];
  }

  // Structured content localization is deliberately stricter than the UI dictionary.
  // Every localizable field must explicitly provide te, en and hybrid values.
  // Hybrid is the source/original presentation; missing translations never fall
  // back to another language because that hides incomplete localization.
  const CONTENT_PROFILES=Object.freeze(['te','en','hybrid']);

  function resolveContent(value,language=getLanguage()){
    if(!Object.prototype.hasOwnProperty.call(PROFILES,language))return null;
    if(!value||typeof value!=='object'||Array.isArray(value))return null;
    const resolved=value[language];
    return typeof resolved==='string'&&resolved.trim()!==''?resolved:null;
  }

  function resolveContentField(record,field,language=getLanguage()){
    if(!record||typeof record!=='object'||typeof field!=='string')return null;
    return resolveContent(record[field],language);
  }

  function readContentPath(record,path){
    return String(path).split('.').reduce((value,key)=>value==null?undefined:value[key],record);
  }

  function validateContentRecords(records,fields,requiredProfiles=CONTENT_PROFILES){
    const missing=[];
    const list=Array.isArray(records)?records:[];
    const paths=Array.isArray(fields)?fields:[];
    list.forEach((record,index)=>{
      paths.forEach(path=>{
        const value=readContentPath(record,path);
        requiredProfiles.forEach(profile=>{
          if(!Object.prototype.hasOwnProperty.call(PROFILES,profile))return;
          if(!value||typeof value!=='object'||Array.isArray(value)||
             typeof value[profile]!=='string'||value[profile].trim()===''){
            missing.push({id:record?.id??index,field:path,profile});
          }
        });
      });
    });
    return {valid:missing.length===0,totalRecords:list.length,checkedFields:paths.length,missing};
  }

  function validateDictionary(dictionary,requiredProfiles=['te','en','hybrid']){
    const missing=[];
    Object.entries(dictionary||{}).forEach(([key,translations])=>{
      requiredProfiles.forEach(profile=>{
        if(!Object.prototype.hasOwnProperty.call(PROFILES,profile))return;
        if(typeof translations?.[profile]!=='string'||translations[profile].trim()===''){
          missing.push({key,profile});
        }
      });
    });
    return {valid:missing.length===0,missing};
  }


  // Shared interface dictionary. Scripture source text, mantras, bhajana lyrics,
  // and detailed explanatory content are intentionally outside this dictionary.
  const UI_DICTIONARY=Object.freeze({
    "Home":{te:"హోమ్",en:"Home",hybrid:"Home"},
    "Library":{te:"గ్రంథాలయం",en:"Library",hybrid:"Library"},
    "Panchangam":{te:"పంచాంగం",en:"Panchangam",hybrid:"Panchangam"},
    "Saved":{te:"సేవ్ చేసినవి",en:"Saved",hybrid:"Saved"},
    "My Favourites":{te:"నాకు ఇష్టమైనవి",en:"My Favourites",hybrid:"My Favourites"},
    "Settings":{te:"సెట్టింగ్స్",en:"Settings",hybrid:"Settings"},
    "Explore TATTVA":{te:"తత్త్వను అన్వేషించండి",en:"Explore TATTVA",hybrid:"Explore TATTVA"},
    "Pooja Vidhanam":{te:"పూజా విధానం",en:"Pooja Vidhanam",hybrid:"Pooja Vidhanam"},
    "Mantras & Stotrams":{te:"మంత్రాలు & స్తోత్రాలు",en:"Mantras & Stotrams",hybrid:"Mantras & Stotrams"},
    "Bhajana Lyrics":{te:"భజన పాటల సాహిత్యం",en:"Bhajana Lyrics",hybrid:"Bhajana Lyrics"},
    "Devalayaalu":{te:"దేవాలయాలు",en:"Devalayaalu",hybrid:"Devalayaalu"},
    "Prakhyata Devalayaalu":{te:"ప్రఖ్యాత దేవాలయాలు",en:"Prakhyata Devalayaalu",hybrid:"Prakhyata Devalayaalu"},
    "DEVALAYAALU":{te:"దేవాలయాలు",en:"DEVALAYAALU",hybrid:"DEVALAYAALU"},
    "LIBRARY · SACRED PLACES":{te:"గ్రంథాలయం · పవిత్ర స్థలాలు",en:"LIBRARY · SACRED PLACES",hybrid:"LIBRARY · SACRED PLACES"},
    "About Devalayaalu":{te:"దేవాలయాల గురించి",en:"About Devalayaalu",hybrid:"About Devalayaalu"},
    "Sacred temples, histories and traditions.":{te:"పవిత్ర దేవాలయాలు, చరిత్రలు మరియు సంప్రదాయాలు.",en:"Sacred temples, histories and traditions.",hybrid:"Sacred temples, histories and traditions."},
    "Important temples and celebrated sacred traditions":{te:"ప్రసిద్ధ దేవాలయాలు మరియు విశిష్ట పవిత్ర సంప్రదాయాలు",en:"Important temples and celebrated sacred traditions",hybrid:"Important temples and celebrated sacred traditions"},
    "Explore subsection":{te:"ఉపవిభాగాన్ని చూడండి",en:"Explore subsection",hybrid:"Explore subsection"},
    "Collections of celebrated temples arranged by tradition and region.":{te:"సంప్రదాయం మరియు ప్రాంతం ఆధారంగా ప్రసిద్ధ దేవాలయాల విభాగాలు.",en:"Collections of celebrated temples arranged by tradition and region.",hybrid:"Collections of celebrated temples arranged by tradition and region."},
    "About Prakhyata Devalayaalu":{te:"ప్రఖ్యాత దేవాలయాల గురించి",en:"About Prakhyata Devalayaalu",hybrid:"About Prakhyata Devalayaalu"},
    "This subsection groups important temple traditions and curated temple collections. Additional subsections can be added alongside it under Devalayaalu.":{te:"ఈ ఉపవిభాగంలో ముఖ్యమైన దేవాలయ సంప్రదాయాలు మరియు ఎంపిక చేసిన దేవాలయాల విభాగాలు ఉంటాయి. దేవాలయాల కింద మరిన్ని ఉపవిభాగాలను కూడా చేర్చవచ్చు.",en:"This subsection groups important temple traditions and curated temple collections. Additional subsections can be added alongside it under Devalayaalu.",hybrid:"This subsection groups important temple traditions and curated temple collections. Additional subsections can be added alongside it under Devalayaalu."},
    "Scriptures":{te:"ఆధ్యాత్మిక గ్రంథాలు",en:"Scriptures",hybrid:"Scriptures"},
    "Daily Sadhana":{te:"నిత్య సాధన",en:"Daily Sadhana",hybrid:"Daily Sadhana"},
    "Daily Panchangam":{te:"నిత్య పంచాంగం",en:"Daily Panchangam",hybrid:"Daily Panchangam"},
    "Language":{te:"భాష",en:"Language",hybrid:"Language"},
    "Text size":{te:"అక్షరాల పరిమాణం",en:"Text size",hybrid:"Text size"},
    "Theme":{te:"థీమ్",en:"Theme",hybrid:"Theme"},
    "Default":{te:"సాధారణం",en:"Default",hybrid:"Default"},
    "Medium":{te:"మధ్యస్థం",en:"Medium",hybrid:"Medium"},
    "Large":{te:"పెద్దది",en:"Large",hybrid:"Large"},
    "Light":{te:"లైట్",en:"Light",hybrid:"Light"},
    "Dark":{te:"డార్క్",en:"Dark",hybrid:"Dark"},
    "Personalise your reading experience.":{te:"మీ పఠన అనుభవాన్ని మీ అభిరుచికి అనుగుణంగా మార్చుకోండి.",en:"Personalise your reading experience.",hybrid:"Personalise your reading experience."},
    "DEVOTION · WISDOM · TRADITION":{te:"భక్తి · జ్ఞానం · సంప్రదాయం",en:"DEVOTION · WISDOM · TRADITION",hybrid:"DEVOTION · WISDOM · TRADITION"},
    "YOUR PERSONAL LIBRARY":{te:"మీ వ్యక్తిగత గ్రంథాలయం",en:"YOUR PERSONAL LIBRARY",hybrid:"YOUR PERSONAL LIBRARY"},
    "Keep the prayers and teachings you return to.":{te:"మీరు తరచుగా ఆశ్రయించే ప్రార్థనలు, బోధనలను ఇక్కడ ఉంచుకోండి.",en:"Keep the prayers and teachings you return to.",hybrid:"Keep the prayers and teachings you return to."},
    "Back":{te:"వెనక్కి",en:"Back",hybrid:"Back"},
    "Back to TATTVA":{te:"తత్త్వకు తిరిగి వెళ్లండి",en:"Back to TATTVA",hybrid:"Back to TATTVA"},
    "Search TATTVA":{te:"తత్త్వలో వెతకండి",en:"Search TATTVA",hybrid:"Search TATTVA"},
    "Find your way":{te:"మీకు కావలసినది కనుగొనండి",en:"Find your way",hybrid:"Find your way"},
    "Discover devotional content across the library.":{te:"గ్రంథాలయంలోని భక్తి సంబంధిత విషయాలను అన్వేషించండి.",en:"Discover devotional content across the library.",hybrid:"Discover devotional content across the library."},
    "Search poojas, mantras, bhajans…":{te:"పూజలు, మంత్రాలు, భజనల కోసం వెతకండి…",en:"Search poojas, mantras, bhajans…",hybrid:"Search poojas, mantras, bhajans…"},
    "More collections will be added as the TATTVA library grows.":{te:"తత్త్వ గ్రంథాలయం విస్తరించే కొద్దీ మరిన్ని సంపుటాలు చేరుస్తాము.",en:"More collections will be added as the TATTVA library grows.",hybrid:"More collections will be added as the TATTVA library grows."},
    "Pooja sequence":{te:"పూజా క్రమం",en:"Pooja sequence",hybrid:"Pooja sequence"},
    "పూజా క్రమం":{te:"పూజా క్రమం",en:"Pooja sequence",hybrid:"పూజా క్రమం"},
    "పూర్తయింది":{te:"పూర్తయింది",en:"Completed",hybrid:"పూర్తయింది"},
    "Reset":{te:"రీసెట్",en:"Reset",hybrid:"Reset"},
    "Daily Prayers & Mantras":{te:"నిత్య ప్రార్థనలు & మంత్రాలు",en:"Daily Prayers & Mantras",hybrid:"Daily Prayers & Mantras"},
    "నిత్య ప్రార్థనలు & మంత్రాలు":{te:"నిత్య ప్రార్థనలు & మంత్రాలు",en:"Daily Prayers & Mantras",hybrid:"నిత్య ప్రార్థనలు & మంత్రాలు"},
    "TEXT SIZE":{te:"అక్షరాల పరిమాణం",en:"TEXT SIZE",hybrid:"TEXT SIZE"},
    "ఆచరణ విధానం":{te:"ఆచరణ విధానం",en:"Practice method",hybrid:"ఆచరణ విధానం"},
    "విధానాన్ని చూడండి":{te:"విధానాన్ని చూడండి",en:"View method",hybrid:"విధానాన్ని చూడండి"},
    "Hanuman Stotrams":{te:"హనుమాన్ స్తోత్రాలు",en:"Hanuman Stotrams",hybrid:"Hanuman Stotrams"},
    "Devata Gayatri Mantras":{te:"దేవతా గాయత్రీ మంత్రాలు",en:"Devata Gayatri Mantras",hybrid:"Devata Gayatri Mantras"},
    "Back":{te:"వెనుకకు",en:"Back",hybrid:"Back"},
    "Back to TATTVA":{te:"తత్త్వకు తిరిగి వెళ్లండి",en:"Back to TATTVA",hybrid:"Back to TATTVA"},
    "Library":{te:"గ్రంథాలయం",en:"Library",hybrid:"Library"},
    "Search TATTVA":{te:"తత్త్వలో వెతకండి",en:"Search TATTVA",hybrid:"Search TATTVA"},
    "FIND YOUR WAY":{te:"మీకు కావలసినది వెతకండి",en:"FIND YOUR WAY",hybrid:"FIND YOUR WAY"},
    "Discover devotional content across the library.":{te:"గ్రంథాలయంలోని భక్తి విషయాలను కనుగొనండి.",en:"Discover devotional content across the library.",hybrid:"Discover devotional content across the library."},
    "Search poojas, mantras, bhajans…":{te:"పూజలు, మంత్రాలు, భజనలు వెతకండి…",en:"Search poojas, mantras, bhajans…",hybrid:"Search poojas, mantras, bhajans…"},
    "No matching collections yet. Try another word.":{te:"సరిపోలే విభాగాలు లేవు. మరో పదంతో ప్రయత్నించండి.",en:"No matching collections yet. Try another word.",hybrid:"No matching collections yet. Try another word."},
    "My Favourites":{te:"నాకు ఇష్టమైనవి",en:"My Favourites",hybrid:"My Favourites"},
    "YOUR PERSONAL LIBRARY":{te:"మీ వ్యక్తిగత గ్రంథాలయం",en:"YOUR PERSONAL LIBRARY",hybrid:"YOUR PERSONAL LIBRARY"},
    "Keep the prayers and teachings you return to.":{te:"మీరు తరచుగా చదివే ప్రార్థనలు, బోధనలను ఇక్కడ ఉంచుకోండి.",en:"Keep the prayers and teachings you return to.",hybrid:"Keep the prayers and teachings you return to."},
    "Panchangam":{te:"పంచాంగం",en:"Panchangam",hybrid:"Panchangam"},
    "System":{te:"గణన విధానం",en:"System",hybrid:"System"},
    "SELECTED DATE":{te:"ఎంచుకున్న తేదీ",en:"SELECTED DATE",hybrid:"SELECTED DATE"},
    "Monthly Calendar":{te:"నెలవారీ క్యాలెండర్",en:"Monthly Calendar",hybrid:"Monthly Calendar"},
    "Today":{te:"ఈ రోజు",en:"Today",hybrid:"Today"},
    "Panchanga Details":{te:"పంచాంగ వివరాలు",en:"Panchanga Details",hybrid:"Panchanga Details"},
    "Sun & Moon":{te:"సూర్యుడు & చంద్రుడు",en:"Sun & Moon",hybrid:"Sun & Moon"},
    "Daily Timings":{te:"దైనందిన సమయాలు",en:"Daily Timings",hybrid:"Daily Timings"},
    "Upcoming Festivals":{te:"రాబోయే పండుగలు",en:"Upcoming Festivals",hybrid:"Upcoming Festivals"},
    "Sankalpam":{te:"సంకల్పం",en:"Sankalpam",hybrid:"Sankalpam"},
    "Auspicious Muhurtas":{te:"శుభ ముహూర్తాలు",en:"Auspicious Muhurtas",hybrid:"Auspicious Muhurtas"},
    "Special Yogas":{te:"ప్రత్యేక యోగాలు",en:"Special Yogas",hybrid:"Special Yogas"},
    "Settings":{te:"సెట్టింగులు",en:"Settings",hybrid:"Settings"},
    "Personalise your reading experience.":{te:"మీ చదివే అనుభవాన్ని అనుకూలీకరించుకోండి.",en:"Personalise your reading experience.",hybrid:"Personalise your reading experience."},
    "Search across poojas, mantras, bhajans, scriptures and daily practice.":{te:"పూజలు, మంత్రాలు, భజనలు, గ్రంథాలు మరియు నిత్య సాధనలో వెతకండి.",en:"Search across poojas, mantras, bhajans, scriptures and daily practice.",hybrid:"Search across poojas, mantras, bhajans, scriptures and daily practice."},
    "No matching collections yet. Try another word.":{te:"సరిపోలే సంపుటాలు లభించలేదు. మరో పదంతో ప్రయత్నించండి.",en:"No matching collections yet. Try another word.",hybrid:"No matching collections yet. Try another word."},
    "Your saved collections will appear here. Tap the heart on any collection to save it.":{te:"మీరు సేవ్ చేసిన సంపుటాలు ఇక్కడ కనిపిస్తాయి. ఏదైనా సంపుటాన్ని సేవ్ చేయడానికి హృదయ చిహ్నాన్ని నొక్కండి.",en:"Your saved collections will appear here. Tap the heart on any collection to save it.",hybrid:"Your saved collections will appear here. Tap the heart on any collection to save it."},
    "About the Library":{te:"గ్రంథాలయం గురించి",en:"About the Library",hybrid:"About the Library"},
    "Explore prayers, songs and timeless teachings.":{te:"ప్రార్థనలు, పాటలు మరియు శాశ్వతమైన బోధనలను అన్వేషించండి.",en:"Explore prayers, songs and timeless teachings.",hybrid:"Explore prayers, songs and timeless teachings."},
    "About this collection":{te:"ఈ సంపుటం గురించి",en:"About this collection",hybrid:"About this collection"},
    "Collection":{te:"సంపుటం",en:"Collection",hybrid:"Collection"},
    "Open Library":{te:"గ్రంథాలయం తెరవండి",en:"Open Library",hybrid:"Open Library"},
    "Detailed Panchangam":{te:"వివరణాత్మక పంచాంగం",en:"Detailed Panchangam",hybrid:"Detailed Panchangam"},
    "Today":{te:"ఈ రోజు",en:"Today",hybrid:"Today"},
    "Monthly Calendar":{te:"నెలవారీ క్యాలెండర్",en:"Monthly Calendar",hybrid:"Monthly Calendar"},
    "System":{te:"గణన విధానం",en:"System",hybrid:"System"},
    "Selected Date":{te:"ఎంచుకున్న తేదీ",en:"Selected Date",hybrid:"Selected Date"},
    "Panchanga Details":{te:"పంచాంగ వివరాలు",en:"Panchanga Details",hybrid:"Panchanga Details"},
    "Sun & Moon":{te:"సూర్యుడు & చంద్రుడు",en:"Sun & Moon",hybrid:"Sun & Moon"},
    "Daily Timings":{te:"రోజువారీ సమయాలు",en:"Daily Timings",hybrid:"Daily Timings"},
    "My Daily Sadhana":{te:"నా నిత్య సాధన",en:"My Daily Sadhana",hybrid:"My Daily Sadhana"},
    "Choose your path":{te:"మీ మార్గాన్ని ఎంచుకోండి",en:"Choose your path",hybrid:"Choose your path"},
    "Explore Practices":{te:"సాధనలను అన్వేషించండి",en:"Explore Practices",hybrid:"Explore Practices"},
    "Read guide":{te:"వివరణ చదవండి",en:"Read guide",hybrid:"Read guide"},
    "Manage":{te:"నిర్వహించండి",en:"Manage",hybrid:"Manage"},
    "Cancel":{te:"రద్దు",en:"Cancel",hybrid:"Cancel"},
    "Remove selected":{te:"ఎంచుకున్నవాటిని తొలగించండి",en:"Remove selected",hybrid:"Remove selected"},
    "Explore Sadhana":{te:"సాధనను అన్వేషించండి",en:"Explore Sadhana",hybrid:"Explore Sadhana"},
    "Read in Scriptures":{te:"గ్రంథాలలో చదవండి",en:"Read in Scriptures",hybrid:"Read in Scriptures"},
    "About Daily Sadhana":{te:"నిత్య సాధన గురించి",en:"About Daily Sadhana",hybrid:"About Daily Sadhana"},
    "Choose your language":{te:"మీ భాషను ఎంచుకోండి",en:"Choose your language",hybrid:"Choose your language"},
    "WELCOME · BEGIN YOUR JOURNEY":{te:"స్వాగతం · మీ ప్రయాణాన్ని ప్రారంభించండి",en:"WELCOME · BEGIN YOUR JOURNEY",hybrid:"WELCOME · BEGIN YOUR JOURNEY"},
    "Select how you would like to experience TATTVA. You can change this anytime in Settings.":{te:"మీరు తత్త్వను ఏ భాషలో అనుభవించాలనుకుంటున్నారో ఎంచుకోండి. సెట్టింగ్స్‌లో ఎప్పుడైనా మార్చుకోవచ్చు.",en:"Select how you would like to experience TATTVA. You can change this anytime in Settings.",hybrid:"Select how you would like to experience TATTVA. You can change this anytime in Settings."},
    "Experience TATTVA in English":{te:"TATTVAను ఆంగ్లంలో అనుభవించండి",en:"Experience TATTVA in English",hybrid:"Experience TATTVA in English"},
    "Keep the existing Telugu and English presentation":{te:"ప్రస్తుతం ఉన్న తెలుగు మరియు ఆంగ్ల ప్రదర్శనను అలాగే ఉంచండి",en:"Keep the existing Telugu and English presentation",hybrid:"Keep the existing Telugu and English presentation"},
    "Your choice will be saved on this device.":{te:"మీ ఎంపిక ఈ పరికరంలో భద్రపరచబడుతుంది.",en:"Your choice will be saved on this device.",hybrid:"Your choice will be saved on this device."},
    "Rooted in tradition. Open to every seeker.":{te:"సంప్రదాయంలో వేళ్లూనుకుని, ప్రతి అన్వేషకునికి స్వాగతం.",en:"Rooted in tradition. Open to every seeker.",hybrid:"Rooted in tradition. Open to every seeker."},
    "Today's Panchangam":{te:"నేటి పంచాంగం",en:"Today's Panchangam",hybrid:"Today's Panchangam"},
    "Explore by Intention":{te:"సంకల్పంతో అన్వేషించండి",en:"Explore by Intention",hybrid:"Explore by Intention"},
    "Today's Sankalpam":{te:"నేటి సంకల్పం",en:"Today's Sankalpam",hybrid:"Today's Sankalpam"},
    "Continue Your Sadhana":{te:"మీ సాధనను కొనసాగించండి",en:"Continue Your Sadhana",hybrid:"Continue Your Sadhana"},
    "Pooja Vidhanam, mantras, bhajans and timeless scriptures in one place.":{te:"పూజా విధానాలు, మంత్రాలు, భజనలు మరియు శాశ్వత గ్రంథాలు ఒకేచోట.",en:"Pooja Vidhanam, mantras, bhajans and timeless scriptures in one place.",hybrid:"Pooja Vidhanam, mantras, bhajans and timeless scriptures in one place."},
    "Main navigation":{te:"ప్రధాన నావిగేషన్",en:"Main navigation",hybrid:"Main navigation"},
    "Library sections":{te:"గ్రంథాలయ విభాగాలు",en:"Library sections",hybrid:"Library sections"},
      "THE ESSENCE":{te:"సారం",en:"THE ESSENCE",hybrid:"THE ESSENCE"},
    "TATTVA · PREFERENCES":{te:"తత్త్వ · ప్రాధాన్యతలు",en:"TATTVA · PREFERENCES",hybrid:"TATTVA · PREFERENCES"},
    "Open Library":{te:"గ్రంథాలయం తెరవండి",en:"Open Library",hybrid:"Open Library"},
    "Search":{te:"వెతకండి",en:"Search",hybrid:"Search"},
    "FIND YOUR WAY":{te:"మీకు కావలసినది కనుగొనండి",en:"FIND YOUR WAY",hybrid:"FIND YOUR WAY"},
    "SELECTED DATE":{te:"ఎంచుకున్న తేదీ",en:"SELECTED DATE",hybrid:"SELECTED DATE"},
    "YOUR DAY AT A GLANCE":{te:"మీ రోజు ఒక చూపులో",en:"YOUR DAY AT A GLANCE",hybrid:"YOUR DAY AT A GLANCE"},
    "FESTIVAL":{te:"పండుగ",en:"FESTIVAL",hybrid:"FESTIVAL"},
    "FIND YOUR NEXT STEP":{te:"మీ తదుపరి అడుగును ఎంచుకోండి",en:"FIND YOUR NEXT STEP",hybrid:"FIND YOUR NEXT STEP"},
    "A MINDFUL BEGINNING":{te:"మనస్ఫూర్తిగా ఒక ప్రారంభం",en:"A MINDFUL BEGINNING",hybrid:"A MINDFUL BEGINNING"},
    "YOUR DAILY RHYTHM":{te:"మీ నిత్య దినచర్య",en:"YOUR DAILY RHYTHM",hybrid:"YOUR DAILY RHYTHM"},
    "EXPLORE THE COLLECTION":{te:"సంపుటాలను అన్వేషించండి",en:"EXPLORE THE COLLECTION",hybrid:"EXPLORE THE COLLECTION"},
    "Begin with Prayer":{te:"ప్రార్థనతో ప్రారంభించండి",en:"Begin with Prayer",hybrid:"Begin with Prayer"},
    "Learn a Mantra":{te:"ఒక మంత్రాన్ని నేర్చుకోండి",en:"Learn a Mantra",hybrid:"Learn a Mantra"},
    "Read Wisdom":{te:"జ్ఞానాన్ని చదవండి",en:"Read Wisdom",hybrid:"Read Wisdom"},
    "Practise Yoga":{te:"యోగ సాధన చేయండి",en:"Practise Yoga",hybrid:"Practise Yoga"},
    "Explore Bhajans":{te:"భజనలను అన్వేషించండి",en:"Explore Bhajans",hybrid:"Explore Bhajans"},
    "Learn a Pooja":{te:"పూజను నేర్చుకోండి",en:"Learn a Pooja",hybrid:"Learn a Pooja"},
    "Today's Practice":{te:"నేటి సాధన",en:"Today's Practice",hybrid:"Today's Practice"},
    "Today's Wisdom":{te:"నేటి జ్ఞానం",en:"Today's Wisdom",hybrid:"Today's Wisdom"},
    "Previous":{te:"మునుపటి",en:"Previous",hybrid:"Previous"},
    "Next":{te:"తదుపరి",en:"Next",hybrid:"Next"},
    "Read more":{te:"మరింత చదవండి",en:"Read more",hybrid:"Read more"},
    "More":{te:"మరిన్ని",en:"More",hybrid:"More"},
    "Close":{te:"మూసివేయండి",en:"Close",hybrid:"Close"},
    "Save":{te:"సేవ్ చేయండి",en:"Save",hybrid:"Save"},
    "Remove":{te:"తొలగించండి",en:"Remove",hybrid:"Remove"},
    "Add":{te:"జోడించండి",en:"Add",hybrid:"Add"},
    "About this section":{te:"ఈ విభాగం గురించి",en:"About this section",hybrid:"About this section"},
    "About this collection":{te:"ఈ సంపుటం గురించి",en:"About this collection",hybrid:"About this collection"},
    "About Daily Sadhana":{te:"నిత్య సాధన గురించి",en:"About Daily Sadhana",hybrid:"About Daily Sadhana"},
      "Traditional worship, explained step by step.":{te:"సాంప్రదాయ పూజా విధానం — ఒక్కో దశను వివరిస్తూ.",en:"Traditional worship, explained step by step.",hybrid:"Traditional worship, explained step by step."},
    "Sacred chants, prayers and their meanings.":{te:"పవిత్ర మంత్రాలు, ప్రార్థనలు మరియు వాటి అర్థాలు.",en:"Sacred chants, prayers and their meanings.",hybrid:"Sacred chants, prayers and their meanings."},
    "Sing with devotion. Understand every verse.":{te:"భక్తితో ఆలపించండి. ప్రతి పాదంలోని భావాన్ని తెలుసుకోండి.",en:"Sing with devotion. Understand every verse.",hybrid:"Sing with devotion. Understand every verse."},
    "Timeless teachings for thoughtful living.":{te:"వివేకవంతమైన జీవనానికి శాశ్వత బోధనలు.",en:"Timeless teachings for thoughtful living.",hybrid:"Timeless teachings for thoughtful living."},
    "Make space for a steady spiritual practice.":{te:"క్రమబద్ధమైన ఆధ్యాత్మిక సాధనకు సమయం కేటాయించండి.",en:"Make space for a steady spiritual practice.",hybrid:"Make space for a steady spiritual practice."},
    "Explore the preparations, procedures, mantras and offerings used in traditional poojas.":{te:"సాంప్రదాయ పూజల్లో ఉపయోగించే సిద్ధతలు, విధానాలు, మంత్రాలు మరియు సమర్పణలను తెలుసుకోండి.",en:"Explore the preparations, procedures, mantras and offerings used in traditional poojas.",hybrid:"Explore the preparations, procedures, mantras and offerings used in traditional poojas."},
    "A growing collection of mantras and stotrams with transliteration, meaning and chanting guidance.":{te:"లిప్యంతరీకరణ, అర్థం మరియు పఠన మార్గదర్శకంతో మంత్రాలు, స్తోత్రాల పెరుగుతున్న సంపుటం.",en:"A growing collection of mantras and stotrams with transliteration, meaning and chanting guidance.",hybrid:"A growing collection of mantras and stotrams with transliteration, meaning and chanting guidance."},
    "Find devotional songs by deity and language, with lyrics presented in a clear, readable format.":{te:"దైవం మరియు భాష ఆధారంగా భక్తి గీతాలను స్పష్టంగా చదవగలిగే సాహిత్యంతో కనుగొనండి.",en:"Find devotional songs by deity and language, with lyrics presented in a clear, readable format.",hybrid:"Find devotional songs by deity and language, with lyrics presented in a clear, readable format."},
    "Explore sacred texts with verses, translations, explanations and references.":{te:"శ్లోకాలు, అనువాదాలు, వివరణలు మరియు ఆధారాలతో పవిత్ర గ్రంథాలను అన్వేషించండి.",en:"Explore sacred texts with verses, translations, explanations and references.",hybrid:"Explore sacred texts with verses, translations, explanations and references."},
    "Simple practices for japa, meditation, reflection and a mindful daily routine.":{te:"జపం, ధ్యానం, ఆత్మపరిశీలన మరియు అవగాహనతో కూడిన దినచర్యకు సరళమైన సాధనలు.",en:"Simple practices for japa, meditation, reflection and a mindful daily routine.",hybrid:"Simple practices for japa, meditation, reflection and a mindful daily routine."},
    "Being prepared":{te:"సిద్ధమవుతోంది",en:"Being prepared",hybrid:"Being prepared"},
    "Collection":{te:"సంపుటం",en:"Collection",hybrid:"Collection"},
    "collections":{te:"సంపుటాలు",en:"collections",hybrid:"collections"},
    "practices":{te:"సాధనలు",en:"practices",hybrid:"practices"},
    "Read guide":{te:"వివరణ చదవండి",en:"Read guide",hybrid:"Read guide"},
    "Your day at a glance":{te:"మీ రోజు ఒక చూపులో",en:"Your day at a glance",hybrid:"Your day at a glance"},
    "Today's Panchangam":{te:"నేటి పంచాంగం",en:"Today's Panchangam",hybrid:"Today's Panchangam"},

    "Ayyappa Pooja Vidhanam":{te:"అయ్యప్ప పూజా విధానం",en:"Ayyappa Pooja Vidhanam",hybrid:"Ayyappa Pooja Vidhanam"},
    "అయ్యప్ప పూజా విధానం":{te:"అయ్యప్ప పూజా విధానం",en:"Ayyappa Pooja Vidhanam",hybrid:"అయ్యప్ప పూజా విధానం"},
    "Daily Prarthanas & Mantras":{te:"నిత్య ప్రార్థనలు & మంత్రాలు",en:"Daily Prarthanas & Mantras",hybrid:"Daily Prarthanas & Mantras"},
    "నిత్య ప్రార్థనలు & మంత్రాలు":{te:"నిత్య ప్రార్థనలు & మంత్రాలు",en:"Daily Prarthanas & Mantras",hybrid:"నిత్య ప్రార్థనలు & మంత్రాలు"},
    "Devata Gayatri Mantras":{te:"దేవతా గాయత్రీ మంత్రాలు",en:"Devata Gayatri Mantras",hybrid:"Devata Gayatri Mantras"},
    "దేవతా గాయత్రీ మంత్రాలు":{te:"దేవతా గాయత్రీ మంత్రాలు",en:"Devata Gayatri Mantras",hybrid:"దేవతా గాయత్రీ మంత్రాలు"},
    "Hanuman Stotrams":{te:"హనుమాన్ స్తోత్రాలు",en:"Hanuman Stotrams",hybrid:"Hanuman Stotrams"},
    "హనుమాన్ స్తోత్రాలు":{te:"హనుమాన్ స్తోత్రాలు",en:"Hanuman Stotrams",hybrid:"హనుమాన్ స్తోత్రాలు"},
    "Ayyappa Bhajans":{te:"అయ్యప్ప భజనలు",en:"Ayyappa Bhajanalu",hybrid:"Ayyappa Bhajans"},
    "అయ్యప్ప భజనలు":{te:"అయ్యప్ప భజనలు",en:"Ayyappa Bhajanalu",hybrid:"అయ్యప్ప భజనలు"},
    "Shiva Bhajans":{te:"శివ భజనలు",en:"Shiva Bhajanalu",hybrid:"Shiva Bhajans"},
    "శివ భజనలు":{te:"శివ భజనలు",en:"Shiva Bhajanalu",hybrid:"శివ భజనలు"},
    "Ganesh Bhajans":{te:"గణేశ భజనలు",en:"Ganesha Bhajanalu",hybrid:"Ganesh Bhajans"},
    "గణేశ భజనలు":{te:"గణేశ భజనలు",en:"Ganesha Bhajanalu",hybrid:"గణేశ భజనలు"},
    "Subramanya Bhajans":{te:"సుబ్రహ్మణ్య భజనలు",en:"Subramanya Bhajanalu",hybrid:"Subramanya Bhajans"},
    "సుబ్రహ్మణ్య భజనలు":{te:"సుబ్రహ్మణ్య భజనలు",en:"Subramanya Bhajanalu",hybrid:"సుబ్రహ్మణ్య భజనలు"},
    "Ammavari Bhajana":{te:"అమ్మవారి భజనలు",en:"Ammavari Bhajanalu",hybrid:"Ammavari Bhajana"},
    "అమ్మవారి భజనలు":{te:"అమ్మవారి భజనలు",en:"Ammavari Bhajanalu",hybrid:"అమ్మవారి భజనలు"},
    "Rama Bhajans":{te:"రామ భజనలు",en:"Rama Bhajanalu",hybrid:"Rama Bhajans"},
    "రామ భజనలు":{te:"రామ భజనలు",en:"Rama Bhajanalu",hybrid:"రామ భజనలు"},
    "Venkanna Bhajana":{te:"వేంకన్న భజనలు",en:"Venkanna Bhajanalu",hybrid:"వేంకన్న భజనలు"},
    "Ayyappa Bhajanalu":{te:"అయ్యప్ప భజనలు",en:"Ayyappa Bhajanalu",hybrid:"Ayyappa Bhajanalu"},
    "Shiva Bhajanalu":{te:"శివ భజనలు",en:"Shiva Bhajanalu",hybrid:"Shiva Bhajanalu"},
    "Ganesha Bhajanalu":{te:"గణేశ భజనలు",en:"Ganesha Bhajanalu",hybrid:"Ganesha Bhajanalu"},
    "Subramanya Bhajanalu":{te:"సుబ్రహ్మణ్య భజనలు",en:"Subramanya Bhajanalu",hybrid:"Subramanya Bhajanalu"},
    "Ammavari Bhajanalu":{te:"అమ్మవారి భజనలు",en:"Ammavari Bhajanalu",hybrid:"Ammavari Bhajanalu"},
    "Rama Bhajanalu":{te:"రామ భజనలు",en:"Rama Bhajanalu",hybrid:"Rama Bhajanalu"},
    "Venkanna Bhajanalu":{te:"వేంకన్న భజనలు",en:"Venkanna Bhajanalu",hybrid:"Venkanna Bhajanalu"},
    "వేంకన్న భజనలు":{te:"వేంకన్న భజనలు",en:"Venkanna Bhajanalu",hybrid:"వేంకన్న భజనలు"},
    "శ్రీ అయ్యప్ప స్వామి నిత్య పూజా క్రమము":{te:"శ్రీ అయ్యప్ప స్వామి నిత్య పూజా క్రమము",en:"Sri Ayyappa Swamy Daily Pooja Procedure",hybrid:"శ్రీ అయ్యప్ప స్వామి నిత్య పూజా క్రమము"},
    "TATTVA · AYYAPPA SWAMY":{te:"తత్త్వ · అయ్యప్ప స్వామి",en:"TATTVA · AYYAPPA SWAMY",hybrid:"TATTVA · AYYAPPA SWAMY"},
    "A devotional worship guide":{te:"భక్తితో కూడిన పూజా మార్గదర్శిని",en:"A devotional worship guide",hybrid:"A devotional worship guide"},
    "Traditional worship, explained step by step.":{te:"సాంప్రదాయ పూజా విధానం — ఒక్కో దశను వివరిస్తూ.",en:"Traditional worship, explained step by step.",hybrid:"Traditional worship, explained step by step."},
    "Telugu devotional songs and lyrics":{te:"తెలుగు భక్తి గీతాలు మరియు సాహిత్యం",en:"Telugu devotional songs and lyrics",hybrid:"Telugu devotional songs and lyrics"},
    "Telugu devotional songs to Lord Shiva":{te:"శివుని తెలుగు భక్తి గీతాలు",en:"Telugu devotional songs to Lord Shiva",hybrid:"Telugu devotional songs to Lord Shiva"},
    "Telugu devotional songs to Lord Ganesha":{te:"గణేశుని తెలుగు భక్తి గీతాలు",en:"Telugu devotional songs to Lord Ganesha",hybrid:"Telugu devotional songs to Lord Ganesha"},
    "Telugu devotional songs to Lord Subramanya":{te:"సుబ్రహ్మణ్యుని తెలుగు భక్తి గీతాలు",en:"Telugu devotional songs to Lord Subramanya",hybrid:"Telugu devotional songs to Lord Subramanya"},
    "Telugu devotional songs to the Divine Mother":{te:"అమ్మవారి తెలుగు భక్తి గీతాలు",en:"Telugu devotional songs to the Divine Mother",hybrid:"Telugu devotional songs to the Divine Mother"},
    "Telugu devotional songs to Lord Rama":{te:"శ్రీరాముని తెలుగు భక్తి గీతాలు",en:"Telugu devotional songs to Lord Rama",hybrid:"Telugu devotional songs to Lord Rama"},
    "Search across poojas, mantras, bhajans, scriptures and daily practice.":{te:"పూజలు, మంత్రాలు, భజనలు, గ్రంథాలు మరియు నిత్య సాధనలో వెతకండి.",en:"Search across poojas, mantras, bhajans, scriptures and daily practice.",hybrid:"Search across poojas, mantras, bhajans, scriptures and daily practice."},
  });
  // Resolve either the canonical English dictionary key or an already-localized
  // Telugu/English/Hybrid label. Dynamic screens often render their source label
  // in Telugu, so a one-way English-key lookup is not sufficient.
  const UI_TRANSLATION_INDEX=(()=>{
    const index=new Map();
    Object.entries(UI_DICTIONARY).forEach(([key,entry])=>{
      index.set(key,entry);
      ['te','en','hybrid'].forEach(profile=>{
        const value=entry[profile];
        if(typeof value==='string'&&!index.has(value))index.set(value,entry);
      });
    });
    return index;
  })();
  function resolveInterfaceEntry(value){
    const exact=String(value??'').trim();
    return UI_DICTIONARY[exact]||UI_TRANSLATION_INDEX.get(exact)||null;
  }
  function applyInterfaceTranslations(root=document,language=getLanguage()){
    const scope=root&&root.nodeType?root:document;
    if(!PROFILES[language])return;
    const isHybrid=language==='hybrid';
    const walker=document.createTreeWalker(scope,NodeFilter.SHOW_TEXT);
    const nodes=[];
    while(walker.nextNode())nodes.push(walker.currentNode);
    nodes.forEach(node=>{
      const parent=node.parentElement;
      if(!parent||parent.closest('script,style,textarea,input,select,option,svg,.pooja-handbook,.mantra-entry,.bhajan-lyrics,.bhajan-reader-lyrics,[data-no-translate]'))return;
      if(!Object.prototype.hasOwnProperty.call(node,'__tattvaOriginalText'))node.__tattvaOriginalText=node.nodeValue;
      const original=node.__tattvaOriginalText;
      const entry=resolveInterfaceEntry(original);
      if(!entry)return;
      const translated=isHybrid?original:entry[language];
      if(typeof translated!=='string')return;
      const leading=original.match(/^\\s*/)?.[0]||'';
      const trailing=original.match(/\\s*$/)?.[0]||'';
      node.nodeValue=leading+translated+trailing;
    });
    const elements=scope.querySelectorAll?scope.querySelectorAll('[aria-label],[title],[placeholder]'):[];
    elements.forEach(element=>{
      if(element.closest('select,option,.pooja-handbook,.mantra-entry,.bhajan-lyrics,.bhajan-reader-lyrics,[data-no-translate]'))return;
      ['aria-label','title','placeholder'].forEach(attribute=>{
        const current=element.getAttribute(attribute),storage='__tattvaOriginal_'+attribute;
        if(current&&!Object.prototype.hasOwnProperty.call(element,storage))element[storage]=current;
        const original=element[storage],entry=resolveInterfaceEntry(original);
        if(entry)element.setAttribute(attribute,isHybrid?original:entry[language]);
      });
    });
  }

  global.TattvaLanguage=Object.freeze({
    STORAGE_KEY,PROFILES,LEGACY_DATA_KEYS,
    getLanguage,readStoredLanguage,hasExistingInstallationData,needsOnboarding,
    setLanguage,translate,validateDictionary,resolveContent,resolveContentField,validateContentRecords,CONTENT_PROFILES,resolveInterfaceEntry,applyInterfaceTranslations,UI_DICTIONARY
  });
})(window);
