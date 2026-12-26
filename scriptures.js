/* TATTVA Scripture Library — curated, source-referenced starter edition. */
(function(){
'use strict';
let collections=[],chapters=[],passages=[],teluguVerses={},topics=[],glossary=[],stories=[];
let scriptureDescriptionsTe={collection:{},topic:{},story:{},glossary:{}};
const keyProgress='tattva-scripture-progress',keyBookmarks='tattva-scripture-bookmarks';
const loadedPassageCollections=new Set();
let chapterOneLoaded=false;
let scriptureRouteRequest=0;
async function ensureBaseData(){
 if(collections.length&&topics.length)return;
 const data=await window.TattvaScriptureData.loadHomeData();
 collections=data.index.collections||[];
 chapters=data.index.chapters||[];
 topics=data.references.topics||[];
 glossary=data.references.glossary||[];
 stories=data.references.stories||[];
 scriptureDescriptionsTe={collection:data.index.collectionDescriptionsTe||{},topic:data.references.descriptionsTe?.topic||{},glossary:data.references.descriptionsTe?.glossary||{},story:data.references.descriptionsTe?.story||{}};
 if(categories?.scripture)categories.scripture.items=collections.map(c=>({id:c.id,title:c.title,subtitle:c.sub,symbol:c.symbol,status:c.id==='bhagavad-gita'?'18 chapters':'Selected content'}));
}
async function ensurePassageCollection(collectionId){
 if(loadedPassageCollections.has(collectionId))return;
 const records=await window.TattvaScriptureData.loadCollectionPassages(collectionId);
 const normalized=records.map(p=>{
  const shared=window.TattvaSharedScripturePassages?.[p.id];
  return shared?{...p,verse:shared.verse,iast:shared.iast,teluguVerse:shared.teluguVerse}:p;
 });
 passages=passages.filter(p=>p.text!==collectionId).concat(normalized);
 normalized.forEach(p=>{if(p.teluguVerse)teluguVerses[p.id]=p.teluguVerse;});
 loadedPassageCollections.add(collectionId);
}
async function ensurePassagesForIds(ids){
 const groups=new Set((ids||[]).map(id=>typeof id==='string'?(id.startsWith('gita-')?'bhagavad-gita':id.startsWith('isha-')||id.startsWith('katha-')?'upanishads':null):null).filter(Boolean));
 await Promise.all([...groups].map(ensurePassageCollection));
}
async function ensureGitaChapterOne(){
 if(chapterOneLoaded)return;
 const data=await window.TattvaScriptureData.loadGitaChapter(1);
 if(!data)return;
 const verses=data.verses||[];
 gitaChapterOneLabels=verses.map(v=>v.labelTe);
 gitaChapterOneLabelsEn=verses.map(v=>v.labelEn);
 gitaChapterOneSpeakers=verses.map(v=>v.speakerTe);
 gitaChapterOneSanskrit=verses.map(v=>v.sanskrit);
 gitaChapterOneStudy=verses.map(v=>v.studyTe);
 gitaChapterOneStudyEn=verses.map(v=>v.studyEn||null);
 chapterOneLoaded=true;
}
async function prepareScriptureRoute(hash){
 await ensureBaseData();
 const route=String(hash||'').replace(/^#/,'').split('/');
 const type=route[0],id=route[1];
 if(type==='scripture-glossary'||type==='scripture-story')return;
 if(type==='item'||type==='scripture-text'){if(id==='upanishads')await ensurePassageCollection('upanishads');return;}
 if(type==='scripture-chapter'){await ensurePassageCollection('bhagavad-gita');if(Number(id)===1)await ensureGitaChapterOne();return;}
 if(type==='scripture-gita1'){await ensureGitaChapterOne();return;}
 if(type==='scripture-selected-verses'){await ensurePassageCollection('bhagavad-gita');return;}
 if(type==='scripture-passage'){await ensurePassagesForIds([id]);return;}
 if(type==='scripture-topic'){const topic=topics.find(x=>x.id===id);if(topic)await ensurePassagesForIds(topic.links);return;}
 if(type==='scripture-bookmarks'){let ids=[];try{ids=JSON.parse(localStorage.getItem(keyBookmarks)||'[]');}catch(_){}await ensurePassagesForIds(ids);return;}
 if(type==='category'&&id==='scripture'){const last=progress().lastPassage;if(last)await ensurePassagesForIds([last]);}
}
function scriptureDescription(section,id,englishValue){
 const lang=typeof getContentLanguage==='function'?getContentLanguage():'hybrid';
 const teluguValue=scriptureDescriptionsTe[section]?.[id];
 const record={te:teluguValue,en:englishValue,hybrid:englishValue};
 if(window.TattvaLanguage?.resolveContent)return window.TattvaLanguage.resolveContent(record,lang)||null;
 return lang==='te'?(teluguValue||null):englishValue;
}

function progress(){try{return JSON.parse(localStorage.getItem(keyProgress)||'{}')}catch(_){return {}}}
function bookmarks(){try{return new Set(JSON.parse(localStorage.getItem(keyBookmarks)||'[]'))}catch(_){return new Set()}}
function esc(s){return String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function scriptureHeader(eyebrow,title,subtitle,back,info){
 return '<div class="pooja-reader-heading scripture-reader-heading"><button class="pooja-reader-back" type="button" data-scripture-back="'+back+'" aria-label="Go back"><span aria-hidden="true">‹</span></button><header class="sadhana-heading compact"><p class="eyebrow">'+esc(eyebrow)+'</p><h1>'+esc(title)+'</h1>'+(subtitle?'<p>'+esc(subtitle)+'</p>':'')+'</header>'+(info?'<details class="library-info scripture-info"><summary aria-label="Information" title="Information">ⓘ</summary><div class="library-info-content">'+info+'</div></details>':'')+'</div>';
}
function card(p,compact=false){
 const saved=bookmarks().has(p.id),lang=typeof getContentLanguage==='function'?getContentLanguage():'hybrid',english=lang==='en',telugu=lang==='te';
 const meaning=window.TattvaLanguage?.resolveContent?window.TattvaLanguage.resolveContent({te:p.te,en:p.en,hybrid:p.te},lang):(english?p.en:p.te),reflection=window.TattvaLanguage?.resolveContent?window.TattvaLanguage.resolveContent({te:p.reflection,en:p.reflectionEn,hybrid:p.reflection},lang):(english?p.reflectionEn:p.reflection);
 const verseScript=english?'':'<p class="scripture-telugu-verse">'+esc(p.teluguVerse||teluguVerses[p.id]||'')+'</p>';
 const englishSupplement=lang==='hybrid'?'<details class="scripture-english"><summary>English translation</summary><p>'+esc(p.en)+'</p></details>':'';
 return '<article class="scripture-passage-card"><div class="scripture-passage-top"><span class="eyebrow">'+esc(p.ref)+'</span><button type="button" class="scripture-bookmark '+(saved?'is-saved':'')+'" data-scripture-bookmark="'+p.id+'" aria-label="'+(saved?(telugu?'భద్రపరచినదాన్ని తొలగించండి':'Remove bookmark'):(telugu?'శ్లోకాన్ని భద్రపరచండి':'Bookmark passage'))+'">'+(saved?'♥':'♡')+'</button></div><p class="scripture-sanskrit">'+esc(p.verse)+'</p>'+verseScript+'<p class="scripture-transliteration">'+esc(p.iast)+'</p><p class="scripture-meaning">'+esc(meaning)+'</p>'+englishSupplement+(compact?'':'<details class="scripture-reflection"><summary>'+(english?'Reflection':telugu?'భావం':'Reflection · భావం')+'</summary><p>'+esc(reflection)+'</p><p class="scripture-source">'+esc(p.source)+'</p></details>')+'<button type="button" class="text-button" data-scripture-route="passage/'+p.id+'">'+(english?'Read explanation':telugu?'వివరణ చదవండి':'Read explanation')+' <span>→</span></button></article>';
}
function go(hash){navigate(hash)}
function renderHome(){
 currentRoute={type:'scripture-home'};setNavigation('library');
 const lang=typeof getContentLanguage==='function'?getContentLanguage():'hybrid',english=lang==='en',telugu=lang==='te';
 const saved=bookmarks(),state=progress(),last=passages.find(p=>p.id===state.lastPassage);
 const namesTe={'bhagavad-gita':'భగవద్గీత',upanishads:'ఉపనిషత్తులు',ramayana:'రామాయణం',mahabharata:'మహాభారతం',puranas:'పురాణాలు',vedas:'వేదాలు'};
 const subsTe={'bhagavad-gita':'18 అధ్యాయాలు · కర్మ, భక్తి, జ్ఞాన మార్గాలు',upanishads:'ఆత్మ, బ్రహ్మం గురించిన ప్రధాన బోధనలు',ramayana:'ధర్మం, భక్తి, ఆదర్శ ప్రవర్తన',mahabharata:'ధర్మం మరియు క్లిష్టమైన నిర్ణయాలు',puranas:'కథలు, సంప్రదాయాలు, దైవిక బోధనలు',vedas:'నాలుగు వేద సంప్రదాయాలు'};
 const storyNamesTe={'rama-dharma':'రాముడు మరియు ధర్మపాలన వాగ్దానం','bharata-paduka':'భరతుడు మరియు పాదుకలు','vidura-wisdom':'విదురుని హితవు','nachiketa':'నచికేతుని ప్రశ్నలు'};
 const list=collections.map(c=>'<button class="scripture-collection" data-scripture-route="text/'+c.id+'"><span class="scripture-collection-symbol">'+c.symbol+'</span><span><strong>'+(telugu?namesTe[c.id]:c.title)+'</strong><small>'+(telugu?subsTe[c.id]:c.sub)+'</small></span><span class="entry-arrow">›</span></button>').join('');
 const topicList=topics.map(t=>'<button class="scripture-topic-chip" data-scripture-route="topic/'+t.id+'"><strong>'+(telugu?t.te:t.title)+'</strong>'+(lang==='hybrid'?'<small>'+t.te+'</small>':'')+'</button>').join('');
 const glossaryButton='<button class="scripture-glossary-link" data-scripture-route="glossary"><span>अ</span><strong>'+(english?'Sanskrit word meanings':telugu?'సంస్కృత పదాల అర్థాలు':'Sanskrit word meanings')+'</strong><small>'+(english?'Explore key spiritual terms':telugu?'ముఖ్యమైన ఆధ్యాత్మిక పదాలను తెలుసుకోండి':'Explore key spiritual terms')+'</small><b>›</b></button>';
 const storyList=stories.map(story=>'<button class="scripture-story-row" data-scripture-route="story/'+story.id+'"><span><strong>'+(telugu?storyNamesTe[story.id]:story.title)+'</strong><small>'+story.source+'</small></span><span>›</span></button>').join('');
 const continueBlock=last?'<details class="scripture-continue"><summary><strong>'+(english?'Continue reading':telugu?'చదవడం కొనసాగించండి':'Continue reading')+'</strong><span>'+esc(last.ref)+'</span></summary>'+card(last,true)+'</details>':'';
 const label=(en,te)=>english?en:telugu?te:en;
 const header=scriptureHeader(label('TATTVA · KNOWLEDGE & WISDOM','తత్త్వ · జ్ఞానం మరియు విజ్ఞానం'),label('Scriptures','గ్రంథాలు'),label('Explore the wisdom of sacred texts, one teaching at a time.','పవిత్ర గ్రంథాల జ్ఞానాన్ని ఒక్కో బోధన ద్వారా తెలుసుకోండి.'),'#library','<strong>'+label('Read. Reflect. Practise.','చదవండి. మననం చేయండి. ఆచరించండి.')+'</strong><p>'+label('Original passages, Telugu meanings, clear explanations and references—presented with respect for different traditions.','మూల పాఠ్యాలు, తెలుగు అర్థాలు, స్పష్టమైన వివరణలు, ఆధార సూచనలు — విభిన్న సంప్రదాయాలను గౌరవిస్తూ.')+'</p>');
 main.innerHTML='<section class="inner-page scripture-page">'+header+continueBlock+'<section class="scripture-section"><div class="scripture-section-heading"><h2>'+label('Explore the scriptures','గ్రంథాలను అన్వేషించండి')+'</h2><span>'+label('6 collections','6 సంపుటాలు')+'</span></div><div class="scripture-collection-list">'+list+'</div></section><section class="scripture-section"><div class="scripture-section-heading"><h2>'+label('Explore by topic','విషయం ఆధారంగా తెలుసుకోండి')+'</h2><span>'+label('Find a teaching','బోధనను కనుగొనండి')+'</span></div><div class="scripture-topic-grid">'+topicList+'</div></section><section class="scripture-section"><div class="scripture-section-heading"><h2>'+label('Stories with wisdom','జ్ఞానాన్ని అందించే కథలు')+'</h2><span>'+label('Selected episodes','ఎంపిక చేసిన ఘట్టాలు')+'</span></div><div class="scripture-story-list">'+storyList+'</div></section><section class="scripture-section"><div class="scripture-section-heading"><h2>'+label('Study Sanskrit concepts','సంస్కృత భావాలను అధ్యయనం చేయండి')+'</h2></div>'+glossaryButton+'</section><section class="scripture-tools"><button data-scripture-route="bookmarks"><span>♡</span><strong>'+label('Saved passages','భద్రపరచిన శ్లోకాలు')+'</strong><small>'+(telugu?saved.size+' భద్రపరచినవి':saved.size+' bookmarks')+'</small><b>›</b></button></section><p class="scripture-editorial-note">'+label('Texts and explanations are being curated progressively. Chapter and verse references help readers consult their preferred edition and tradition.','గ్రంథ పాఠ్యాలు, వివరణలు దశలవారీగా సమకూర్చబడుతున్నాయి. అధ్యాయం, శ్లోక సూచనలు పాఠకులు తమకు ఇష్టమైన సంచిక, సంప్రదాయాన్ని పరిశీలించేందుకు సహాయపడతాయి.')+'</p></section>';
}
function renderText(id){
 const c=collections.find(x=>x.id===id);if(!c)return renderHome();
 const lang=typeof getContentLanguage==='function'?getContentLanguage():'hybrid',english=lang==='en',telugu=lang==='te';
 const namesTe={'bhagavad-gita':'భగవద్గీత',upanishads:'ఉపనిషత్తులు',ramayana:'రామాయణం',mahabharata:'మహాభారతం',puranas:'పురాణాలు',vedas:'వేదాలు'};
 currentRoute={type:'scripture-text',id};setNavigation('library');
 const items=passages.filter(p=>p.text===id);let body='';
 if(id==='bhagavad-gita'){
  body='<section class="scripture-section"><div class="scripture-section-heading"><h2>'+(english?'18 chapters':telugu?'18 అధ్యాయాలు':'18 chapters')+'</h2></div><div class="scripture-chapter-list">'+chapters.map((ch,i)=>{
   const title=english?ch[0]:telugu?ch[1]:ch[0],sub=lang==='hybrid'?ch[1]:'';
   return '<button class="scripture-chapter-row" data-scripture-route="chapter/'+(i+1)+'"><span class="scripture-chapter-number">'+String(i+1).padStart(2,'0')+'</span><span><strong>'+(english?'Chapter '+(i+1)+': ':telugu?'అధ్యాయం '+(i+1)+': ':'Chapter '+(i+1)+': ')+title+'</strong>'+(sub?'<small>'+sub+'</small>':'')+'</span><span class="entry-arrow">›</span></button>';
  }).join('')+'</div></section>';
 }else body='<section class="scripture-section"><div class="scripture-section-heading"><h2>'+(english?'About this text':telugu?'ఈ గ్రంథం గురించి':'About this text')+'</h2><span>'+(english?'Introduction':telugu?'పరిచయం':'Introduction')+'</span></div><p class="scripture-intro-copy">'+esc(scriptureDescription('collection',c.id,c.desc)||'')+'</p></section>';
 if(id==='bhagavad-gita')body+='<section class="scripture-section"><div class="scripture-section-heading"><h2>'+(english?'Selected verses':telugu?'ఎంపిక చేసిన శ్లోకాలు':'Selected verses')+'</h2><span>'+(english?'Study by chapter':telugu?'అధ్యాయం వారీగా అధ్యయనం':'Study by chapter')+'</span></div><button class="scripture-open-section" data-scripture-route="selected-verses/all"><span><strong>'+(english?'Open selected verses':telugu?'ఎంపిక చేసిన శ్లోకాలను తెరవండి':'Open selected verses')+'</strong><small>'+(english?'Read and reflect on featured shlokas':telugu?'ముఖ్యమైన శ్లోకాలను చదివి మననం చేయండి':'Read and reflect on featured shlokas')+'</small></span><b>›</b></button></section>';
 else body+='<section class="scripture-section"><div class="scripture-section-heading"><h2>'+(english?'Featured passages':telugu?'ముఖ్యమైన శ్లోకాలు':'Featured passages')+'</h2><span>'+items.length+' '+(english?'passages':telugu?'శ్లోకాలు':'passages')+'</span></div>'+(items.length?items.map(p=>card(p)).join(''):'<div class="scripture-coming-soon"><strong>'+(english?'Selected passages are being prepared':telugu?'ఎంపిక చేసిన శ్లోకాలు సిద్ధం చేయబడుతున్నాయి':'Selected passages are being prepared')+'</strong><p>'+(english?'Source-checked text, Telugu meaning and explanations will be added progressively.':telugu?'మూలాధారంతో కూడిన పాఠ్యం, తెలుగు అర్థాలు, వివరణలను దశలవారీగా చేర్చుతాము.':'We will add source-checked text, Telugu meaning and explanations progressively.')+'</p></div>')+'</section>';
 if(id==='upanishads')body+='<section class="scripture-section"><h2>'+(telugu?'వీటితో ప్రారంభించండి':'Begin with')+'</h2><p class="scripture-intro-copy">'+(telugu?'ఈశ, కేన, కఠ, ముండక, తైత్తిరీయ ఉపనిషత్తులతో ప్రారంభించండి. అవసరమైన చోట ప్రతి మంత్రానికి సంబంధించిన పాఠాంతరం, మూలాన్ని సూచిస్తాము.':'Isha, Kena, Katha, Mundaka and Taittiriya Upanishads. Passages will identify their recension and source where relevant.')+'</p></section>';
 if(['ramayana','mahabharata','puranas','vedas'].includes(id))body+='<section class="scripture-section"><h2>'+(telugu?'పఠన ప్రణాళిక':'Reading plan')+'</h2><p class="scripture-intro-copy">'+(telugu?'ఈ సంపుటంలో ఎంపిక చేసిన ఘట్టాలు, పరిచయ విషయాలతో ప్రారంభిస్తాము. సారాంశాలను సంపూర్ణ మూలగ్రంథంగా చూపకుండా, మూలాధారాలతో కూడిన అధ్యాయాలు, పాఠ్యభాగాలను దశలవారీగా చేర్చుతాము.':'This collection begins with selected episodes and introductory material. We will add source-specific chapters and passages progressively rather than presenting summaries as the complete original text.')+'</p></section>';
 const title=english?c.title:telugu?namesTe[c.id]:c.title;
 main.innerHTML='<section class="inner-page scripture-page">'+scriptureHeader(english?'SCRIPTURES · READING LIBRARY':telugu?'గ్రంథాలు · పఠన విభాగం':'SCRIPTURES · READING LIBRARY',title,lang==='hybrid'?c.sub:'','#category/scripture','<strong>'+(!telugu?'About ':'')+esc(title)+'</strong><p>'+esc(scriptureDescription('collection',c.id,c.desc)||'')+'</p>')+body+'</section>';
}
let gitaChapterOneLabels=[],gitaChapterOneLabelsEn=[],gitaChapterOneSpeakers=[],gitaChapterOneSanskrit=[],gitaChapterOneStudy=[],gitaChapterOneStudyEn=[];
const gitaDevanagariToTelugu={'अ':'అ','आ':'ఆ','इ':'ఇ','ई':'ఈ','उ':'ఉ','ऊ':'ఊ','ऋ':'ఋ','ए':'ఏ','ऐ':'ఐ','ओ':'ఓ','औ':'ఔ','क':'క','ख':'ఖ','ग':'గ','घ':'ఘ','ङ':'ఙ','च':'చ','छ':'ఛ','ज':'జ','झ':'ఝ','ञ':'ఞ','ट':'ట','ठ':'ఠ','ड':'డ','ढ':'ఢ','ण':'ణ','त':'త','थ':'థ','द':'ద','ध':'ధ','न':'న','प':'ప','फ':'ఫ','ब':'బ','भ':'భ','म':'మ','य':'య','र':'ర','ल':'ల','व':'వ','श':'శ','ष':'ష','स':'స','ह':'హ','ळ':'ళ','ा':'ా','ि':'ి','ी':'ీ','ु':'ు','ू':'ూ','ृ':'ృ','े':'ే','ै':'ై','ो':'ో','ौ':'ౌ','्':'్','ं':'ం','ः':'ః','ँ':'ఁ','ऽ':'ఽ','।':'।','॥':'॥','०':'౦','१':'౧','२':'౨','३':'౩','४':'౪','५':'౫','६':'౬','७':'౭','८':'౮','९':'౯'};
function gitaTeluguTransliteration(s){return Array.from(s).map(ch=>gitaDevanagariToTelugu[ch]||ch).join('');}



function renderChapterOne(){
 const lang=typeof getContentLanguage==='function'?getContentLanguage():'hybrid',english=lang==='en';
 const speakerEn=['Dhritarashtra',...Array.from({length:26},()=> 'Sanjaya'),...Array.from({length:19},()=> 'Arjuna'),'Sanjaya'];
 const rows=gitaChapterOneLabels.map((label,i)=>{
  const speaker=english?speakerEn[i]:gitaChapterOneSpeakers[i],detail=english?(speaker+' · '+gitaChapterOneLabelsEn[i]):(speaker+' · '+label);
  return '<button class="scripture-chapter-row" data-scripture-route="gita1/'+(i+1)+'"><span class="scripture-chapter-number">'+String(i+1).padStart(2,'0')+'</span><span><strong>'+(english?'Verse 1.':'శ్లోకం 1.')+(i+1)+'</strong><small>'+esc(detail)+'</small></span><span class="entry-arrow">›</span></button>';
 }).join('');
 const intro=english?'This chapter opens with the two armies assembled at Kurukshetra. It begins with Dhritarashtra’s question and follows Arjuna as he sees his relatives, teachers and friends among those gathered for battle. His grief and moral crisis set the stage for Krishna’s teaching.':'కురుక్షేత్ర యుద్ధభూమిలో రెండు పక్షాల సైన్యాలు ఎదురెదురుగా నిలిచిన సందర్భంతో ఈ అధ్యాయం ప్రారంభమవుతుంది. ధృతరాష్ట్రుని ప్రశ్నతో మొదలై, అర్జునుడు తన బంధువులు, గురువులు, స్నేహితులను ఎదురుగా చూసి తీవ్ర సంకటానికి లోనవడం వరకు కథ సాగుతుంది. ఈ విషాదం తరువాత శ్రీకృష్ణుని జీవనబోధకు నేపథ్యమవుతుంది.';
 return '<section class="scripture-section"><div class="scripture-chapter-intro"><p class="scripture-intro-copy">'+intro+'</p></div><div class="scripture-section-heading"><h2>'+(english?'Chapter 1 · 47 verses':'అధ్యాయం 1 · 47 శ్లోకాలు')+'</h2><span>'+(english?'Read one verse at a time':'ఒక్కొక్కటిగా చదవండి')+'</span></div><div class="scripture-chapter-list">'+rows+'</div></section>';
}
function renderChapterOneVerse(v){
 v=Number(v);if(v<1||v>47)return renderChapter(1);
 const i=v-1,entry=gitaChapterOneStudy[i],sanskrit=gitaChapterOneSanskrit[i];
 const lang=typeof getContentLanguage==='function'?getContentLanguage():'hybrid',english=lang==='en';
 currentRoute={type:'scripture-gita1-verse',verse:v};setNavigation('library');
 const prev=v>1?'<a class="scripture-verse-text-link" href="#scripture-gita1/'+(v-1)+'" data-scripture-route="gita1/'+(v-1)+'">'+(english?'‹ Previous verse · 1.':'‹ మునుపటి శ్లోకం · 1.')+(v-1)+'</a>':'<span></span>';
 const next=v<47?'<a class="scripture-verse-text-link" href="#scripture-gita1/'+(v+1)+'" data-scripture-route="gita1/'+(v+1)+'">'+(english?'Next verse · 1.':'తదుపరి శ్లోకం · 1.')+(v+1)+' ›</a>':'<span></span>';
 const names=english?['Word meanings','Simple meaning','Detailed explanation','Practical reflection']:['పదార్థం','సరళ భావం','విశద వివరణ','ఈ శ్లోకం మనకు సూచించేది'];
 const pending='The English explanation for this verse is being prepared and has not yet been reviewed. The Sanskrit source and Telugu explanation remain available in the Telugu profile.';
 const accordions=names.map((name,j)=>{
  const profileValue=window.TattvaLanguage?.resolveContent?window.TattvaLanguage.resolveContent({te:entry[j],en:gitaChapterOneStudyEn[i]?.[j],hybrid:entry[j]},lang):((english?gitaChapterOneStudyEn[i]?.[j]:entry[j])||null);
  return '<details class="scripture-verse-accordion"><summary><span><strong>'+name+'</strong></span><b>＋</b></summary><div class="scripture-verse-accordion-body"><p class="scripture-intro-copy">'+esc(profileValue|| (english?pending:'ఈ వివరణ ప్రస్తుతం అందుబాటులో లేదు.'))+'</p></div></details>';
 }).join('');
 const speaker=english?(i===0?'Dhritarashtra':i<=26?'Sanjaya':i<=45?'Arjuna':'Sanjaya'):gitaChapterOneSpeakers[i];
 const about=english?'This chapter explores Arjuna’s moral and emotional crisis at Kurukshetra. Read each verse in context and consider its relevance to human life.':'ఈ అధ్యాయం కురుక్షేత్రంలో అర్జునుడు ఎదుర్కొన్న నైతిక, భావోద్వేగ సంక్షోభాన్ని వివరిస్తుంది. ప్రతి శ్లోకాన్ని దాని సందర్భంలో చదివి, మన జీవితానికి వర్తించే బోధను పరిశీలించండి.';
 const sanskritHtml='<p class="scripture-sanskrit">'+sanskrit+'</p>';
 const transliteration='<p class="scripture-telugu-verse">'+gitaTeluguTransliteration(sanskrit)+'</p>';
 main.innerHTML='<section class="inner-page scripture-page">'+scriptureHeader(english?'BHAGAVAD GITA · CHAPTER 1':'భగవద్గీత · అధ్యాయం 1',english?'Verse 1.'+v:'శ్లోకం 1.'+v,speaker+' · '+(english?'Verse ':'శ్లోకం ')+v,'#scripture-chapter/1','<strong>'+(english?'Arjuna’s Despondency':'అర్జున విషాద యోగం')+'</strong><p>'+about+'</p>')+'<section class="scripture-section"><details class="scripture-verse-accordion" open><summary><span><strong>'+(english?'Sanskrit verse':'సంస్కృత శ్లోకం')+'</strong></span><b>−</b></summary><div class="scripture-verse-accordion-body">'+sanskritHtml+'</div></details><details class="scripture-verse-accordion"><summary><span><strong>'+(english?'Telugu transliteration':'తెలుగు లిప్యంతరీకరణ')+'</strong></span><b>＋</b></summary><div class="scripture-verse-accordion-body">'+transliteration+'</div></details>'+accordions+'</section><nav class="scripture-section scripture-verse-navigation" aria-label="Verse navigation">'+prev+next+'</nav></section>';
}
function renderChapter(n){
 n=Number(n);const ch=chapters[n-1];if(!ch)return renderText('bhagavad-gita');
 const lang=typeof getContentLanguage==='function'?getContentLanguage():'hybrid',english=lang==='en',telugu=lang==='te';
 const title=english?ch[0]:telugu?ch[1]:ch[0],subtitle=lang==='hybrid'?ch[1]:'';
 if(n===1){currentRoute={type:'scripture-chapter',chapter:1};setNavigation('library');main.innerHTML='<section class="inner-page scripture-page">'+scriptureHeader(english?'BHAGAVAD GITA · CHAPTER 1':telugu?'భగవద్గీత · అధ్యాయం 1':'BHAGAVAD GITA · CHAPTER 1',title,subtitle,'#scripture-text/bhagavad-gita','<strong>'+(english?'Chapter introduction':'అధ్యాయం పరిచయం')+'</strong><p>'+(english?'This chapter moves from the assembly of both armies at Kurukshetra to Arjuna’s despondency.':'కురుక్షేత్ర యుద్ధభూమిలో ఇరు పక్షాల సైన్యాలు సమకూడిన సందర్భం నుంచి అర్జునుని విషాదం వరకు ఈ అధ్యాయం సాగుతుంది.')+'</p>')+renderChapterOne()+'</section>';return;}
 currentRoute={type:'scripture-chapter',chapter:n};setNavigation('library');
 const items=passages.filter(p=>p.text==='bhagavad-gita'&&p.chapter===n);
 main.innerHTML='<section class="inner-page scripture-page">'+scriptureHeader(english?'BHAGAVAD GITA · CHAPTER '+n:telugu?'భగవద్గీత · అధ్యాయం '+n:'BHAGAVAD GITA · CHAPTER '+n,title,subtitle,'#scripture-text/bhagavad-gita','<strong>'+(telugu?'ఈ అధ్యాయం గురించి':'About this chapter')+'</strong><p>'+(telugu?'ఇది భగవద్గీతలోని 18 అధ్యాయాల్లో ఒకటి. పూర్తి అధ్యాయ పాఠ్యం, శ్లోకం వారీ వివరణలను సమీక్షించిన విడతలుగా చేర్చుతాము.':'This is one of the 18 chapters of the Bhagavad Gita. Complete chapter text and verse-by-verse explanations will be added in reviewed installments.')+'</p>')+'<section class="scripture-section"><div class="scripture-section-heading"><h2>'+(english?'Selected verses':telugu?'ఎంపిక చేసిన శ్లోకాలు':'Selected verses')+'</h2><span>'+items.length+' '+(english?'featured':telugu?'ఎంపిక చేసినవి':'featured')+'</span></div><button class="scripture-open-section" data-scripture-route="selected-verses/'+n+'"><span><strong>'+(english?'Open selected verses':telugu?'ఎంపిక చేసిన శ్లోకాలను తెరవండి':'Open selected verses')+'</strong><small>'+(english?'View featured shlokas from this chapter':telugu?'ఈ అధ్యాయంలోని ముఖ్యమైన శ్లోకాలను చూడండి':'View featured shlokas from this chapter')+'</small></span><b>›</b></button></section></section>';
}
function renderSelectedVerses(n){
 const lang=typeof getContentLanguage==='function'?getContentLanguage():'hybrid',english=lang==='en',telugu=lang==='te';
 const all=String(n)==='all';n=all?0:Number(n);const ch=chapters[n-1];if(!all&&!ch)return renderText('bhagavad-gita');
 currentRoute={type:'scripture-selected-verses',chapter:n};setNavigation('library');
 const items=passages.filter(p=>p.text==='bhagavad-gita'&&(all||p.chapter===n));
 const accordions=items.length?items.map(p=>'<details class="scripture-verse-accordion"><summary><span><strong>'+esc(p.ref)+'</strong><small>'+(english?'Tap to read the verse and meaning':telugu?'శ్లోకం, అర్థం చదవడానికి తాకండి':'Tap to read the shloka and meaning')+'</small></span><b>＋</b></summary><div class="scripture-verse-accordion-body">'+card(p)+'</div></details>').join(''):'<div class="scripture-coming-soon"><strong>'+(english?'Selected verses are being prepared':telugu?'ఎంపిక చేసిన శ్లోకాలు సిద్ధం చేయబడుతున్నాయి':'Selected verses are being prepared')+'</strong><p>'+(english?'Source-checked Sanskrit, Telugu script, meaning and explanation will be added in a future content installment.':telugu?'మూలాధారంతో కూడిన సంస్కృత శ్లోకం, తెలుగు లిపి, అర్థం, వివరణలను తదుపరి విడతలో చేర్చుతాము.':'Source-checked Sanskrit, Telugu script, meaning and explanation will be added in a future content installment.')+'</p></div>';
 const title=english?'Selected verses':telugu?'ఎంపిక చేసిన శ్లోకాలు':'Selected verses';
 const subtitle=all?(english?'Selected shlokas from the Bhagavad Gita':telugu?'భగవద్గీత నుంచి ఎంపిక చేసిన శ్లోకాలు':'Selected shlokas from the Bhagavad Gita'):(english?ch[0]:telugu?ch[1]:ch[0]+' · '+ch[1]);
 const eyebrow=english?(all?'BHAGAVAD GITA · STUDY LIBRARY':'BHAGAVAD GITA · CHAPTER '+n):telugu?(all?'భగవద్గీత · అధ్యయన గ్రంథాలయం':'భగవద్గీత · అధ్యాయం '+n):'BHAGAVAD GITA · STUDY LIBRARY';
 main.innerHTML='<section class="inner-page scripture-page">'+scriptureHeader(eyebrow,title,subtitle,all?'#scripture-text/bhagavad-gita':'#scripture-chapter/'+n,'<strong>'+(english?'About selected verses':telugu?'ఎంపిక చేసిన శ్లోకాల గురించి':'About selected verses')+'</strong><p>'+(english?'Each verse opens independently so you can read, reflect and return to the list without a long page.':telugu?'ప్రతి శ్లోకాన్ని విడిగా తెరిచి చదవవచ్చు, మననం చేయవచ్చు; తరువాత జాబితాకు తిరిగి రావచ్చు.':'Each verse opens independently so you can read, reflect and return to the list without a long page.')+'</p>')+'<section class="scripture-section"><div class="scripture-section-heading"><h2>'+(english?'Featured shlokas':telugu?'ముఖ్యమైన శ్లోకాలు':'Featured shlokas')+'</h2><span>'+items.length+' '+(english?'verses':telugu?'శ్లోకాలు':'verses')+'</span></div>'+accordions+'</section></section>';
}
function renderPassage(id){
 const p=passages.find(x=>x.id===id);if(!p)return renderHome();
 currentRoute={type:'scripture-passage',id};setNavigation('library');
 const s=progress();s.lastPassage=id;localStorage.setItem(keyProgress,JSON.stringify(s));
 const lang=typeof getContentLanguage==='function'?getContentLanguage():'hybrid',english=lang==='en',telugu=lang==='te';
 const reflection=window.TattvaLanguage?.resolveContent?window.TattvaLanguage.resolveContent({te:p.reflection,en:p.reflectionEn,hybrid:p.reflection},lang):null;
 main.innerHTML='<section class="inner-page scripture-page">'+scriptureHeader((telugu?'గ్రంథ అధ్యయనం · ':'SCRIPTURE STUDY · ')+p.ref,telugu?'శ్లోకం & భావం':'Verse & meaning',telugu?'నెమ్మదిగా చదవండి. ఆలోచనతో మననం చేయండి.':'Read slowly. Reflect thoughtfully.','#scripture-text/'+p.text,'<strong>'+(telugu?'అధ్యయన గమనిక':'Study note')+'</strong><p>'+(telugu?'వేదాంతం మరియు ఇతర సంప్రదాయాల్లో వ్యాఖ్యానాలు భిన్నంగా ఉండవచ్చు. ఈ సరళమైన అధ్యయన సహాయం సంపూర్ణ భాష్యానికి లేదా అర్హత కలిగిన గురువు మార్గదర్శకత్వానికి ప్రత్యామ్నాయం కాదు.':'Interpretations may vary across Vedanta and other traditions. This simple study aid does not replace a full bhashya or guidance from a qualified teacher.')+'</p>')+card(p)+'<section class="scripture-section"><h2>'+(telugu?'ఆచరణలో అన్వయించుకోండి':'Apply the teaching')+'</h2><p class="scripture-intro-copy">'+esc(reflection)+'</p></section><p class="scripture-editorial-note">'+(telugu?'మూలం: ':'Source: ')+esc(p.source)+'</p></section>';
}
function renderTopic(id){
 const t=topics.find(x=>x.id===id);if(!t)return renderHome();
 const lang=typeof getContentLanguage==='function'?getContentLanguage():'hybrid',english=lang==='en',telugu=lang==='te';
 currentRoute={type:'scripture-topic',id};setNavigation('library');
 const items=passages.filter(p=>t.links.includes(p.id));
 const title=english?t.title:telugu?t.te:t.title,subtitle=lang==='hybrid'?t.te:'';
 const desc=scriptureDescription('topic',t.id,t.desc)||'';
 main.innerHTML='<section class="inner-page scripture-page">'+scriptureHeader(english?'EXPLORE BY TOPIC':telugu?'విషయం ఆధారంగా తెలుసుకోండి':'EXPLORE BY TOPIC',title,subtitle,'#category/scripture','<strong>'+(english?'About this topic':telugu?'ఈ విషయం గురించి':'About this topic')+'</strong><p>'+esc(desc)+'</p>')+'<section class="scripture-section">'+items.map(p=>card(p)).join('')+'</section></section>';
}
function renderStory(id){
 const story=stories.find(x=>x.id===id);if(!story)return renderHome();
 const lang=typeof getContentLanguage==='function'?getContentLanguage():'hybrid',english=lang==='en',telugu=lang==='te';
 currentRoute={type:'scripture-story',id};setNavigation('library');
 const title=english?story.title:telugu?({'rama-dharma':'రాముడు మరియు ధర్మపాలన వాగ్దానం','bharata-paduka':'భరతుడు మరియు పాదుకలు','vidura-wisdom':'విదురుని హితవు','nachiketa':'నచికేతుని ప్రశ్నలు'}[story.id]):story.title;
 const desc=scriptureDescription('story',story.id,story.desc)||'';
 const note=english?'This is a brief learning summary. Episode details can differ between regional recensions and translations; consult the cited source text for the full account.':telugu?'ఇది సంక్షిప్త అధ్యయన సారాంశం మాత్రమే. ప్రాంతీయ పాఠాంతరాలు, అనువాదాల్లో ఘట్టాల వివరాలు మారవచ్చు; పూర్తి వివరాల కోసం సూచించిన మూలగ్రంథాన్ని చూడండి.':'This is a brief learning summary. Episode details can differ between regional recensions and translations; consult the cited source text for the full account.';
 main.innerHTML='<section class="inner-page scripture-page">'+scriptureHeader(english?'STORIES WITH WISDOM':telugu?'జ్ఞానాన్ని అందించే కథలు':'STORIES WITH WISDOM',title,story.source,'#category/scripture','<strong>'+(english?'About this story':telugu?'ఈ కథ గురించి':'About this story')+'</strong><p>'+esc(desc)+'</p>')+'<p class="scripture-editorial-note">'+note+'</p></section>';
}
function renderGlossary(){
 const lang=typeof getContentLanguage==='function'?getContentLanguage():'hybrid',english=lang==='en',telugu=lang==='te';
 window.currentRoute={type:'scripture-glossary'};window.setNavigation('library');
 const heading=english?'Sanskrit word meanings':telugu?'సంస్కృత పదాల అర్థాలు':'Sanskrit word meanings';
 const intro=english?'Understand key ideas used across the scriptures.':telugu?'గ్రంథాలలోని ముఖ్య భావాలను అర్థం చేసుకోండి.':'Understand key ideas used across the scriptures.';
 const note=english?'These are introductory meanings. A Sanskrit term can carry different shades of meaning depending on its context and philosophical tradition.':telugu?'ఇవి ప్రాథమిక అర్థాలు మాత్రమే. సందర్భం, తాత్విక సంప్రదాయాన్ని బట్టి సంస్కృత పదానికి వివిధ భావాలు ఉండవచ్చు.':'These are introductory meanings. A Sanskrit term can carry different shades of meaning depending on its context and philosophical tradition.';
 const termsTe={'Dharma':'ధర్మం','Karma':'కర్మ','Yoga':'యోగం','Atman':'ఆత్మ','Brahman':'బ్రహ్మం','Moksha':'మోక్షం','Bhakti':'భక్తి','Jnana':'జ్ఞానం'};
 const list=glossary.map(x=>'<article><div><strong>'+(english?x[0]:telugu?x[1]:x[0])+'</strong>'+(lang==='hybrid'?'<small>'+x[1]+'</small>':'')+'</div><p>'+esc(scriptureDescription('glossary',x[0],x[2])||'')+'</p></article>').join('');
 window.main.innerHTML='<section class="inner-page scripture-page">'+scriptureHeader(english?'SCRIPTURE STUDY · GLOSSARY':telugu?'గ్రంథ అధ్యయనం · పదకోశం':'SCRIPTURE STUDY · GLOSSARY',heading,intro,'#category/scripture','<strong>'+(english?'About this glossary':telugu?'ఈ పదకోశం గురించి':'About this glossary')+'</strong><p>'+note+'</p>')+'<div class="scripture-glossary-list">'+list+'</div></section>';
}
function renderBookmarks(){
 const lang=typeof getContentLanguage==='function'?getContentLanguage():'hybrid',english=lang==='en',telugu=lang==='te';
 currentRoute={type:'scripture-bookmarks'};setNavigation('library');
 const ids=bookmarks(),items=passages.filter(p=>ids.has(p.id));
 const title=english?'Saved passages':telugu?'భద్రపరచిన శ్లోకాలు':'Saved passages';
 const intro=english?'Return to teachings you want to revisit.':telugu?'మళ్లీ చదవాలనుకునే బోధనలను ఇక్కడ చూడండి.':'Return to teachings you want to revisit.';
 const empty=english?'No saved passages yet':telugu?'ఇంకా శ్లోకాలు భద్రపరచలేదు':'No saved passages yet';
 const hint=english?'Use the bookmark icon on any passage to save it here.':telugu?'శ్లోకంపై భద్రపరచు గుర్తును ఎంచుకుంటే అది ఇక్కడ కనిపిస్తుంది.':'Use the bookmark icon on any passage to save it here.';
 main.innerHTML='<section class="inner-page scripture-page">'+scriptureHeader(english?'YOUR STUDY LIST':telugu?'మీ అధ్యయన జాబితా':'YOUR STUDY LIST',title,intro,'#category/scripture','<strong>'+title+'</strong><p>'+(english?'Bookmark a passage while reading to keep it here for later study.':telugu?'చదువుతున్నప్పుడు శ్లోకాన్ని భద్రపరిస్తే తరువాత అధ్యయనం కోసం ఇక్కడ కనిపిస్తుంది.':'Bookmark a passage while reading to keep it here for later study.')+'</p>')+(items.length?items.map(p=>card(p)).join(''):'<div class="scripture-coming-soon"><strong>'+empty+'</strong><p>'+hint+'</p></div>')+'</section>';
}
async function renderRoute(hash){
 const request=++scriptureRouteRequest;
 try{
  await prepareScriptureRoute(hash);
  if(request!==scriptureRouteRequest||String(location.hash||'')!==String(hash||''))return;
  const r=hash.replace(/^#/,'').split('/');
  if(r[0]==='category'&&r[1]==='scripture')return renderHome();
  if(r[0]==='item'&&collections.some(c=>c.id===r[1]))return renderText(r[1]);
  if(r[0]==='scripture-text')return renderText(r[1]);
  if(r[0]==='scripture-chapter')return renderChapter(r[1]);
  if(r[0]==='scripture-gita1')return renderChapterOneVerse(r[1]);
  if(r[0]==='scripture-selected-verses')return renderSelectedVerses(r[1]);
  if(r[0]==='scripture-passage')return renderPassage(r[1]);
  if(r[0]==='scripture-topic')return renderTopic(r[1]);
  if(r[0]==='scripture-story')return renderStory(r[1]);
  if(r[0]==='scripture-bookmarks')return renderBookmarks();
  if(r[0]==='scripture-glossary')return renderGlossary();
 }catch(error){
  if(request!==scriptureRouteRequest)return;
  const lang=typeof getContentLanguage==='function'?getContentLanguage():'hybrid';
  const backHash=(history.state?.tattva&&history.state.parentHash)||fallbackParentHash(hash);
  main.innerHTML='<section class="inner-page scripture-page"><button class="pooja-reader-back" type="button" data-scripture-back="'+esc(backHash)+'"><span aria-hidden="true">‹</span> '+(lang==='te'?'వెనక్కి':'Back')+'</button><p class="page-note">'+(lang==='te'?'గ్రంథ సమాచారం ప్రస్తుతం లోడ్ కాలేదు. దయచేసి మళ్లీ ప్రయత్నించండి.':'Scripture content could not be loaded. Please try again.')+'</p><button class="text-button" type="button" onclick="location.reload()">'+(lang==='te'?'మళ్లీ ప్రయత్నించండి':'Try again')+'</button></section>';
 }
}
 const originalNavigate=navigate;
navigate=function(hash,push=true){originalNavigate(hash,push);if(hash==='#category/scripture'||hash.startsWith('#scripture-')||(hash.startsWith('#item/')&&['bhagavad-gita','upanishads','ramayana','mahabharata','puranas','vedas'].includes(hash.split('/')[1])))renderRoute(hash);};
const originalCategory=renderCategory;
renderCategory=function(key){if(key==='scripture')return renderHome();return originalCategory(key);};
const originalItem=renderItem;
renderItem=function(id,key){if(key==='scripture')return renderText(id);return originalItem(id,key);};
if(categories?.scripture)categories.scripture.items=collections.map(c=>({id:c.id,title:c.title,subtitle:c.sub,symbol:c.symbol,status:c.id==='bhagavad-gita'?'18 chapters':'Selected content'}));
const dailyMore=[
{id:'isha-1-1',reference:'ISHA UPANISHAD · 1',verse:'ईशा वास्यमिदं सर्वं यत्किञ्च जगत्यां जगत्। तेन त्यक्तेन भुञ्जीथा मा गृधः कस्यस्विद्धनम्॥',meaning:'īśā vāsyam idaṃ sarvaṃ yat kiñca jagatyāṃ jagat, tena tyaktena bhuñjīthā mā gṛdhaḥ kasya svid dhanam.',reflection:'ఈ జగత్తులో దైవసాన్నిధ్యాన్ని దర్శించి, తృప్తి మరియు బాధ్యతతో జీవించమని ఈ మంత్రం ఆహ్వానిస్తుంది.',reflectionEn:'This mantra invites us to recognise the presence of the Divine throughout the world and to live with contentment, restraint and responsibility.'},
{id:'katha-1-3-14',reference:'KATHA UPANISHAD · 1.3.14',verse:'उत्तिष्ठत जाग्रत प्राप्य वरान्निबोधत। क्षुरस्य धारा निशिता दुरत्यया दुर्गं पथस्तत्कवयो वदन्ति॥',meaning:'uttiṣṭhata jāgrata prāpya varān nibodhata, kṣurasya dhārā niśitā duratyayā durgaṃ pathas tat kavayo vadanti.',reflection:'లేవండి, మేల్కొనండి, జ్ఞానుల మార్గదర్శకత్వంలో సత్యాన్ని తెలుసుకోండి. ఆధ్యాత్మిక ఎదుగుదలకు నిరంతర సాధన అవసరమని ఈ మంత్రం ప్రేరేపిస్తుంది.',reflectionEn:'The mantra calls us to awaken, seek the guidance of the wise and pursue understanding with perseverance. Spiritual growth asks for alertness, sustained effort and a willingness to learn.'}
];
const originalDaily=renderDailyContent;
renderDailyContent=function(date){originalDaily(date);const all=dailyWisdomEntries.concat(dailyMore);const key=getIndiaDateKey(date||new Date());const i=getDailyIndex(key,all.length);const item=all[i];const passage=window.TattvaSharedScripturePassages?.[item.id];const set=(id,value)=>{const n=document.getElementById(id);if(n)n.textContent=value;};set('dailyWisdomReference',passage?.reference||item.reference||'');set('dailyWisdomVerse',passage?.verse||item.verse||'');set('dailyWisdomMeaning',passage?.iast||item.meaning||'');set('dailyWisdomReflection',localizedText(item.reflection,item.reflectionEn||''));const btn=document.getElementById('dailyWisdomOpenScripture');if(btn)btn.dataset.dailyScripture=item.id||'gita-2-47';};
renderDailyContent(new Date());
document.addEventListener('click',function(e){
 const route=e.target.closest('[data-scripture-route]');
 if(route){e.preventDefault();const v=route.dataset.scriptureRoute.split('/');go(v[0]==='bookmarks'?'#scripture-bookmarks':v[0]==='glossary'?'#scripture-glossary':'#scripture-'+v[0]+'/'+v.slice(1).join('/'));return;}
 const back=e.target.closest('[data-scripture-back]');if(back){navigateToParent(back.dataset.scriptureBack);return;}
 const daily=e.target.closest('[data-daily-scripture]');if(daily){go('#scripture-passage/'+daily.dataset.dailyScripture);return;}
 const mark=e.target.closest('[data-scripture-bookmark]');if(mark){const ids=bookmarks(),id=mark.dataset.scriptureBookmark;ids.has(id)?ids.delete(id):ids.add(id);localStorage.setItem(keyBookmarks,JSON.stringify([...ids]));renderRoute(location.hash);return;}
});

/* Scripture module interface localization. Source verses, IAST and references are excluded. */



const SCRIPTURE_UI_TE={"Scriptures":"గ్రంథాలు","Explore the scriptures":"గ్రంథాలను అన్వేషించండి","Explore by topic":"విషయం ఆధారంగా తెలుసుకోండి","Find a teaching":"బోధనను కనుగొనండి","Stories with wisdom":"జ్ఞానాన్ని అందించే కథలు","Selected episodes":"ఎంపిక చేసిన ఘట్టాలు","Study Sanskrit concepts":"సంస్కృత భావాలను తెలుసుకోండి","Sanskrit word meanings":"సంస్కృత పదాల అర్థాలు","Explore key spiritual terms":"ముఖ్యమైన ఆధ్యాత్మిక పదాలను తెలుసుకోండి","Continue reading":"చదవడం కొనసాగించండి","Saved passages":"భద్రపరచిన శ్లోకాలు","SCRIPTURES · READING LIBRARY":"గ్రంథాలు · పఠన విభాగం","18 chapters":"18 అధ్యాయాలు","About this text":"ఈ గ్రంథం గురించి","Introduction":"పరిచయం","Selected verses":"ఎంపిక చేసిన శ్లోకాలు","Study by chapter":"అధ్యాయం వారీగా అధ్యయనం","Open selected verses":"ఎంపిక చేసిన శ్లోకాలను తెరవండి","Read and reflect on featured shlokas":"ఎంపిక చేసిన శ్లోకాలను చదివి మననం చేయండి","Featured passages":"ముఖ్యమైన శ్లోకాలు","Begin with":"వీటితో ప్రారంభించండి","Reading plan":"పఠన ప్రణాళిక","SCRIPTURE STUDY · GLOSSARY":"గ్రంథ అధ్యయనం · పదకోశం","Understand key ideas used across the scriptures.":"గ్రంథాలలోని ముఖ్య భావాలను అర్థం చేసుకోండి.","About this glossary":"ఈ పదకోశం గురించి","STORIES WITH WISDOM":"జ్ఞానాన్ని అందించే కథలు","About this story":"ఈ కథ గురించి","YOUR STUDY LIST":"మీ అధ్యయన జాబితా","Return to teachings you want to revisit.":"మళ్లీ చదవాలనుకునే బోధనలను ఇక్కడ చూడండి.","No saved passages yet":"ఇంకా శ్లోకాలు భద్రపరచలేదు","Use the bookmark icon on any passage to save it here.":"శ్లోకంపై భద్రపరచు గుర్తును ఎంచుకుంటే అది ఇక్కడ కనిపిస్తుంది.","Tap to read the shloka and meaning":"శ్లోకం, అర్థం చదవడానికి తాకండి","Read explanation":"వివరణ చదవండి","Apply the teaching":"ఈ బోధను ఆచరణలో పెట్టండి","Study note":"అధ్యయన గమనిక","Verse & meaning":"శ్లోకం మరియు భావం","Read slowly. Reflect thoughtfully.":"నెమ్మదిగా చదవండి. ఆలోచనతో మననం చేయండి.","Reflection":"భావం","Reflection · భావం":"భావం","Source:":"మూలం:","About this chapter":"ఈ అధ్యాయం గురించి","Selected shlokas from the Bhagavad Gita":"భగవద్గీత నుంచి ఎంపిక చేసిన శ్లోకాలు","About selected verses":"ఎంపిక చేసిన శ్లోకాల గురించి","Featured shlokas":"ఎంపిక చేసిన శ్లోకాలు","verses":"శ్లోకాలు","Dharma":"ధర్మం","Karma":"కర్మ","Bhakti":"భక్తి","Jnana":"జ్ఞానం","Atman":"ఆత్మ","Moksha":"మోక్షం","Samatva":"సమత్వం","Self-discipline":"ఆత్మ నియంత్రణ","Bhagavad Gita":"భగవద్గీత","Upanishads":"ఉపనిషత్తులు","Ramayana":"రామాయణం","Mahabharata":"మహాభారతం","Puranas":"పురాణాలు","Vedas":"వేదాలు","Arjuna Vishada Yoga":"అర్జున విషాద యోగం","Sankhya Yoga":"సాంఖ్య యోగం","Karma Yoga":"కర్మ యోగం","Jnana Karma Sannyasa Yoga":"జ్ఞాన కర్మ సన్యాస యోగం","Karma Sannyasa Yoga":"కర్మ సన్యాస యోగం","Dhyana Yoga":"ధ్యాన యోగం","Jnana Vijnana Yoga":"జ్ఞాన విజ్ఞాన యోగం","Akshara Brahma Yoga":"అక్షర బ్రహ్మ యోగం","Raja Vidya Raja Guhya Yoga":"రాజవిద్యా రాజగుహ్య యోగం","Vibhuti Yoga":"విభూతి యోగం","Vishvarupa Darshana Yoga":"విశ్వరూప దర్శన యోగం","Bhakti Yoga":"భక్తి యోగం","Kshetra Kshetrajna Vibhaga Yoga":"క్షేత్రక్షేత్రజ్ఞ విభాగ యోగం","Gunatraya Vibhaga Yoga":"గుణత్రయ విభాగ యోగం","Purushottama Yoga":"పురుషోత్తమ యోగం","Daivasura Sampad Vibhaga Yoga":"దైవాసుర సంపద్విభాగ యోగం","Shraddhatraya Vibhaga Yoga":"శ్రద్ధాత్రయ విభాగ యోగం","Moksha Sannyasa Yoga":"మోక్ష సన్యాస యోగం","Rama and the promise of Dharma":"రాముడు మరియు ధర్మపాలన వాగ్దానం","Bharata and the Padukas":"భరతుడు మరియు పాదుకలు","Vidura’s counsel":"విదురుని హితవు","Nachiketa’s questions":"నచికేతుని ప్రశ్నలు"};
Object.assign(SCRIPTURE_UI_TE,{
 '18 chapters · Karma, Bhakti and Jnana':'18 అధ్యాయాలు · కర్మ, భక్తి, జ్ఞాన మార్గాలు',
 'Principal teachings on Atman and Brahman':'ఆత్మ, బ్రహ్మం గురించి ప్రధాన బోధనలు',
 'Dharma, devotion and ideal conduct':'ధర్మం, భక్తి, ఆదర్శ ప్రవర్తన',
 'Dharma and difficult choices':'ధర్మం మరియు క్లిష్ట నిర్ణయాలు',
 'Stories, traditions and divine teachings':'కథలు, సంప్రదాయాలు, దైవబోధనలు',
 'The four Vedic traditions':'నాలుగు వేద సంప్రదాయాలు',
 '6 collections':'6 సంపుటాలు',
 'Explore the wisdom of sacred texts, one teaching at a time.':'పవిత్ర గ్రంథాల జ్ఞానాన్ని ఒక్కో బోధ ద్వారా తెలుసుకోండి.',
 'Original passages, Telugu meanings, clear explanations and references—presented with respect for different traditions.':'మూల శ్లోకాలు, తెలుగు అర్థాలు, స్పష్టమైన వివరణలు, ఆధార సూచనలు — విభిన్న సంప్రదాయాలను గౌరవిస్తూ.',
 'About this topic':'ఈ విషయం గురించి',
 'About this story':'ఈ కథ గురించి',
 'Explore by topic':'విషయం ఆధారంగా తెలుసుకోండి',
 'Selected passages are being prepared':'ఎంపిక చేసిన శ్లోకాలు సిద్ధం చేయబడుతున్నాయి',
 'No saved passages yet':'ఇంకా శ్లోకాలు భద్రపరచలేదు',
 'Your study list':'మీ అధ్యయన జాబితా',
 'Saved passages':'భద్రపరచిన శ్లోకాలు',
 'bookmark':'భద్రపరచు',
 'Remove bookmark':'భద్రపరచిన దానిని తొలగించు',
 'Bookmark passage':'శ్లోకాన్ని భద్రపరచు',
 'Verse navigation':'శ్లోక నావిగేషన్',
 'Chapter 1':'అధ్యాయం 1',
 'Chapter 2':'అధ్యాయం 2',
 'Chapter 3':'అధ్యాయం 3',
 'Chapter 4':'అధ్యాయం 4',
 'Chapter 5':'అధ్యాయం 5',
 'Chapter 6':'అధ్యాయం 6',
 'Chapter 7':'అధ్యాయం 7',
 'Chapter 8':'అధ్యాయం 8',
 'Chapter 9':'అధ్యాయం 9',
 'Chapter 10':'అధ్యాయం 10',
 'Chapter 11':'అధ్యాయం 11',
 'Chapter 12':'అధ్యాయం 12',
 'Chapter 13':'అధ్యాయం 13',
 'Chapter 14':'అధ్యాయం 14',
 'Chapter 15':'అధ్యాయం 15',
 'Chapter 16':'అధ్యాయం 16',
 'Chapter 17':'అధ్యాయం 17',
 'Chapter 18':'అధ్యాయం 18',
 'TATTVA · KNOWLEDGE & WISDOM':'తత్త్వ · జ్ఞానం మరియు విజ్ఞానం',
 'Read. Reflect. Practise.':'చదవండి. మననం చేయండి. ఆచరించండి.',
 'Original passages, Telugu meanings, clear explanations and references—presented with respect for different traditions.':'మూల పాఠ్యాలు, తెలుగు అర్థాలు, స్పష్టమైన వివరణలు, ఆధార సూచనలు — విభిన్న సంప్రదాయాలను గౌరవిస్తూ.',
 'Explore the scriptures':'గ్రంథాలను అన్వేషించండి',
 '6 collections':'6 సంపుటాలు',
 'Stories with wisdom':'జ్ఞానాన్ని అందించే కథలు',
 'Selected episodes':'ఎంపిక చేసిన ఘట్టాలు',
 'Study Sanskrit concepts':'సంస్కృత భావాలను అధ్యయనం చేయండి',
 'Read. Reflect. Practise.':'చదవండి. మననం చేయండి. ఆచరించండి.',
 'Texts and explanations are being curated progressively. Chapter and verse references help readers consult their preferred edition and tradition.':'గ్రంథ పాఠ్యాలు, వివరణలు దశలవారీగా సమకూర్చబడుతున్నాయి. అధ్యాయం, శ్లోక సూచనలు పాఠకులు తమకు ఇష్టమైన సంచిక, సంప్రదాయాన్ని పరిశీలించేందుకు సహాయపడతాయి.',
 'Tap to read the verse and meaning':'శ్లోకం, అర్థం చదవడానికి తాకండి',
 'Source:':'మూలం:'
});
const SCRIPTURE_UI_EN=Object.fromEntries(Object.entries(SCRIPTURE_UI_TE).map(([en,te])=>[te,en]));
/* Resolve intentional duplicate Telugu labels with the most useful English UI wording. */
Object.assign(SCRIPTURE_UI_EN,{
 'జ్ఞానాన్ని అందించే కథలు':'Stories with wisdom',
 'భావం':'Reflection',
 'ఎంపిక చేసిన శ్లోకాలు':'Selected verses',
 'మీ అధ్యయన జాబితా':'Your study list',
 'శ్లోకం, అర్థం చదవడానికి తాకండి':'Tap to read the verse and meaning'
});
function applyScriptureUiLanguage(root=main){
 const lang=typeof getContentLanguage==='function'?getContentLanguage():'hybrid';
 if(!root||!root.querySelectorAll||lang==='hybrid')return;
 const dict=lang==='te'?SCRIPTURE_UI_TE:SCRIPTURE_UI_EN;
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),nodes=[];
 while(walker.nextNode())nodes.push(walker.currentNode);
 nodes.forEach(node=>{
  const parent=node.parentElement;
  if(!parent||parent.closest('script,style,textarea,input,select,option,.scripture-sanskrit,.scripture-transliteration,.scripture-telugu-verse,[data-no-translate]'))return;
  if(!Object.prototype.hasOwnProperty.call(node,'__scriptureOriginal'))node.__scriptureOriginal=node.nodeValue;
  const original=node.__scriptureOriginal,trimmed=original.trim();
  if(Object.prototype.hasOwnProperty.call(dict,trimmed)){
   const leading=original.match(/^\\s*/)?.[0]||'',trailing=original.match(/\\s*$/)?.[0]||'';
   node.nodeValue=leading+dict[trimmed]+trailing;
  }
 });
 root.querySelectorAll('[aria-label],[title]').forEach(el=>['aria-label','title'].forEach(attr=>{
  const key='__scripture_'+attr;
  if(!Object.prototype.hasOwnProperty.call(el,key))el[key]=el.getAttribute(attr);
  if(Object.prototype.hasOwnProperty.call(dict,el[key]))el.setAttribute(attr,dict[el[key]]);
 }));
}
function withScriptureLocalization(fn){return function(...args){const result=fn.apply(this,args);applyScriptureUiLanguage(main);return result;};}
renderHome=withScriptureLocalization(renderHome);
renderText=withScriptureLocalization(renderText);
renderChapter=withScriptureLocalization(renderChapter);
renderChapterOne=withScriptureLocalization(renderChapterOne);
renderChapterOneVerse=withScriptureLocalization(renderChapterOneVerse);
renderSelectedVerses=withScriptureLocalization(renderSelectedVerses);
renderPassage=withScriptureLocalization(renderPassage);
renderTopic=withScriptureLocalization(renderTopic);
renderStory=withScriptureLocalization(renderStory);
renderGlossary=withScriptureLocalization(renderGlossary);
renderBookmarks=withScriptureLocalization(renderBookmarks);

/* Explicit coverage report: incomplete Chapter 1 commentary must not be mistaken for translated content. */
window.TattvaScriptureLocalizationAudit=async()=>{
  await ensureBaseData();
  await Promise.all([ensurePassageCollection('bhagavad-gita'),ensurePassageCollection('upanishads'),ensureGitaChapterOne()]);
 const missing=[];
 const check=(id,field,values)=>{
  ['te','en','hybrid'].forEach(profile=>{
   const value=values?.[profile];
   if(typeof value!=='string'||!value.trim())missing.push({id,field,profile});
  });
 };
 const collectionTe={'bhagavad-gita':'భగవద్గీత',upanishads:'ఉపనిషత్తులు',ramayana:'రామాయణం',mahabharata:'మహాభారతం',puranas:'పురాణాలు',vedas:'వేదాలు'};
 collections.forEach(c=>{
  check(c.id,'title',{te:collectionTe[c.id],en:c.title,hybrid:c.title});
  check(c.id,'subtitle',{te:SCRIPTURE_UI_TE[c.sub],en:c.sub,hybrid:c.sub});
  check(c.id,'description',{te:scriptureDescriptionsTe.collection[c.id],en:c.desc,hybrid:c.desc});
 });
 topics.forEach(t=>{
  check(t.id,'title',{te:t.te,en:t.title,hybrid:t.title+' · '+t.te});
  check(t.id,'description',{te:scriptureDescriptionsTe.topic[t.id],en:t.desc,hybrid:t.desc});
 });
 stories.forEach(story=>{
  check(story.id,'title',{te:SCRIPTURE_UI_TE[story.title],en:story.title,hybrid:story.title});
  check(story.id,'description',{te:scriptureDescriptionsTe.story[story.id],en:story.desc,hybrid:story.desc});
 });
 glossary.forEach(item=>{
  check(item[0],'term',{te:item[1],en:item[0],hybrid:item[0]});
  check(item[0],'definition',{te:scriptureDescriptionsTe.glossary[item[0]],en:item[2],hybrid:item[2]});
 });
 passages.forEach(p=>{
  check(p.id,'meaning',{te:p.te,en:p.en,hybrid:p.te});
  check(p.id,'reflection',{te:p.reflection,en:p.reflectionEn,hybrid:p.reflection});
 });
 chapters.forEach((chapter,index)=>check('gita-chapter-'+(index+1),'title',{te:chapter[1],en:chapter[0],hybrid:chapter[0]+' · '+chapter[1]}));
 for(let i=0;i<gitaChapterOneStudy.length;i++){
  check('gita-1-'+(i+1),'verseLabel',{te:gitaChapterOneLabels[i],en:gitaChapterOneLabelsEn[i],hybrid:gitaChapterOneLabels[i]});
  ['wordMeanings','simpleMeaning','detailedExplanation','practicalReflection'].forEach((field,j)=>{
   check('gita-1-'+(i+1),field,{te:gitaChapterOneStudy[i]?.[j],en:gitaChapterOneStudyEn[i]?.[j],hybrid:gitaChapterOneStudy[i]?.[j]});
  });
 }
 return {
  module:'scriptures',profileFields:['te','en','hybrid'],
  collectionRecords:collections.length,topicRecords:topics.length,storyRecords:stories.length,glossaryRecords:glossary.length,
  passageRecords:passages.length,chapterRecords:chapters.length,chapterOneVerses:gitaChapterOneStudy.length,
  chapterOneEnglishTranslatedVerses:gitaChapterOneStudyEn.filter(Boolean).length,
  chapterOneEnglishVerseLabels:gitaChapterOneLabelsEn.filter(Boolean).length,
  scriptureUiDictionaryEntries:Object.keys(SCRIPTURE_UI_TE).length,
  checkedProfileFields:collections.length*3+topics.length*2+stories.length*2+glossary.length*2+passages.length*2+chapters.length,
  missing
 };
};;
})();
