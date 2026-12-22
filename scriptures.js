/* TATTVA Scripture Library — curated, source-referenced starter edition. */
(function(){
'use strict';
const collections=[
{id:'bhagavad-gita',title:'Bhagavad Gita',sub:'18 chapters · Karma, Bhakti and Jnana',symbol:'📖',desc:'A dialogue between Sri Krishna and Arjuna on duty, discernment, devotion, meditation and self-knowledge.'},
{id:'upanishads',title:'Upanishads',sub:'Principal teachings on Atman and Brahman',symbol:'🕉',desc:'Philosophical teachings exploring the Self, ultimate reality, knowledge and liberation. Begin with selected principal Upanishads.'},
{id:'ramayana',title:'Ramayana',sub:'Dharma, devotion and ideal conduct',symbol:'🏹',desc:'The story of Sri Rama and the people whose choices illuminate duty, courage, loyalty, compassion and integrity.'},
{id:'mahabharata',title:'Mahabharata',sub:'Dharma and difficult choices',symbol:'⚔️',desc:'An epic of family, responsibility and moral complexity, containing teachings on discerning Dharma in challenging situations.'},
{id:'puranas',title:'Puranas',sub:'Stories, traditions and divine teachings',symbol:'🪔',desc:'A broad tradition of sacred narratives, cosmology, devotion and teachings associated with different forms of the Divine.'},
{id:'vedas',title:'Vedas',sub:'The four Vedic traditions',symbol:'📜',desc:'An introduction to the Rig, Yajur, Sama and Atharva Vedas, with selected mantras and explanations.'}
];
const chapters=[
['Arjuna Vishada Yoga','అర్జున విషాద యోగం'],['Sankhya Yoga','సాంఖ్య యోగం'],['Karma Yoga','కర్మ యోగం'],['Jnana Karma Sannyasa Yoga','జ్ఞాన కర్మ సన్యాస యోగం'],['Karma Sannyasa Yoga','కర్మ సన్యాస యోగం'],['Dhyana Yoga','ధ్యాన యోగం'],['Jnana Vijnana Yoga','జ్ఞాన విజ్ఞాన యోగం'],['Akshara Brahma Yoga','అక్షర బ్రహ్మ యోగం'],['Raja Vidya Raja Guhya Yoga','రాజవిద్యా రాజగుహ్య యోగం'],['Vibhuti Yoga','విభూతి యోగం'],['Vishvarupa Darshana Yoga','విశ్వరూప దర్శన యోగం'],['Bhakti Yoga','భక్తి యోగం'],['Kshetra Kshetrajna Vibhaga Yoga','క్షేత్రక్షేత్రజ్ఞ విభాగ యోగం'],['Gunatraya Vibhaga Yoga','గుణత్రయ విభాగ యోగం'],['Purushottama Yoga','పురుషోత్తమ యోగం'],['Daivasura Sampad Vibhaga Yoga','దైవాసుర సంపద్విభాగ యోగం'],['Shraddhatraya Vibhaga Yoga','శ్రద్ధాత్రయ విభాగ యోగం'],['Moksha Sannyasa Yoga','మోక్ష సన్యాస యోగం']
];
const passages=[
{id:'gita-2-47',text:'bhagavad-gita',ref:'Bhagavad Gita · 2.47',chapter:2,verse:'कर्मण्येवाधिकारस्ते मा फलेषु कदाचन। मा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि॥',iast:'karmaṇy-evādhikāras te mā phaleṣu kadācana, mā karma-phala-hetur bhūr mā te saṅgo ’stv akarmaṇi.',te:'నీకు కర్మ చేయడంలోనే అధికారం ఉంది; దాని ఫలితాలపై కాదు. ఫలితమే నీ కార్యానికి ఏకైక ప్రేరణ కాకూడదు; అలాగే కర్మ చేయకపోవడంపైనా ఆసక్తి కలిగి ఉండకూడదు.',en:'Your responsibility is to act; the results are not entirely within your control. Do not act only for the reward, and do not become attached to inaction.',reflection:'మన చేతిలో ఉన్నది శ్రద్ధతో, వివేకంతో ప్రయత్నించడం. ఫలితాలు అనేక కారణాలపై ఆధారపడతాయి. ఫలితంపై మమకారం లేకుండా మన కర్తవ్యాన్ని సంపూర్ణంగా చేయాలని ఈ శ్లోకం గుర్తుచేస్తుంది.',source:'Bhagavad Gita, Chapter 2, verse 47.'},
{id:'gita-2-48',text:'bhagavad-gita',ref:'Bhagavad Gita · 2.48',chapter:2,verse:'योगस्थः कुरु कर्माणि सङ्गं त्यक्त्वा धनञ्जय। सिद्ध्यसिद्ध्योः समो भूत्वा समत्वं योग उच्यते॥',iast:'yoga-sthaḥ kuru karmāṇi saṅgaṃ tyaktvā dhanañjaya, siddhy-asiddhyoḥ samo bhūtvā samatvaṃ yoga ucyate.',te:'ఓ ధనంజయా! ఆసక్తిని విడిచి, యోగస్థితిలో కర్మలను ఆచరించు. విజయం, అపజయం రెండింటిలో సమభావంతో ఉండటాన్నే యోగమంటారు.',en:'Established in yoga, perform your actions without attachment. Remaining even-minded in success and failure is called yoga.',reflection:'సమత్వం అంటే నిర్లక్ష్యం కాదు. ఫలితం ఏదైనా మన శక్తిమేరకు న్యాయంగా, నిబద్ధతతో పని చేస్తూ అంతరంగ సమతను నిలుపుకోవడం.',source:'Bhagavad Gita, Chapter 2, verse 48.'},
{id:'gita-6-5',text:'bhagavad-gita',ref:'Bhagavad Gita · 6.5',chapter:6,verse:'उद्धरेदात्मनात्मानं नात्मानमवसादयेत्। आत्मैव ह्यात्मनो बन्धुरात्मैव रिपुरात्मनः॥',iast:'uddhared ātmanātmānaṃ nātmānam avasādayet, ātmaiva hy ātmano bandhur ātmaiva ripur ātmanaḥ.',te:'మనిషి తనను తాను ఉన్నత స్థితికి తీసుకెళ్లాలి; తనను తాను దిగజార్చుకోకూడదు. మనస్సే మనకు మిత్రుడిగా, మనస్సే శత్రువుగా మారగలదు.',en:'One should uplift oneself and not degrade oneself; the self can be one’s friend, and the self can be one’s enemy.',reflection:'మన ఆలోచనలు, అలవాట్లు, చర్యలపై అవగాహనతో బాధ్యత తీసుకుంటే మనస్సు ఎదుగుదలకు తోడ్పడుతుంది. మనల్ని మనం నిరుత్సాహపరచకుండా, మంచి మార్గాన్ని ఎంచుకోవాలని ఈ శ్లోకం ప్రోత్సహిస్తుంది.',source:'Bhagavad Gita, Chapter 6, verse 5.'},
{id:'gita-2-14',text:'bhagavad-gita',ref:'Bhagavad Gita · 2.14',chapter:2,verse:'मात्रास्पर्शास्तु कौन्तेय शीतोष्णसुखदुःखदाः। आगमापायिनोऽनित्यास्तांस्तितिक्षस्व भारत॥',iast:'mātrā-sparśās tu kaunteya śītoṣṇa-sukha-duḥkha-dāḥ, āgamāpāyino ’nityās tāṃs titikṣasva bhārata.',te:'ఇంద్రియ సంబంధాల వల్ల చలి, వేడి, సుఖం, దుఃఖం వంటి అనుభవాలు కలుగుతాయి. అవి వచ్చిపోతూ ఉండేవి; శాశ్వతం కావు. వాటిని సహనంతో ఎదుర్కో.',en:'Experiences of heat and cold, pleasure and pain arise through contact with the senses. They come and go; learn to endure them with steadiness.',reflection:'సుఖం, కష్టం రెండూ మార్పునకు లోబడి ఉంటాయి. తాత్కాలిక అనుభవాల వల్ల మన వివేకం, ధైర్యం దెబ్బతినకుండా స్థిరంగా ఉండాలని ఈ బోధ సూచిస్తుంది.',source:'Bhagavad Gita, Chapter 2, verse 14.'},
{id:'isha-1-1',text:'upanishads',ref:'Isha Upanishad · Mantra 1',chapter:1,verse:'ईशा वास्यमिदं सर्वं यत्किञ्च जगत्यां जगत्। तेन त्यक्तेन भुञ्जीथा मा गृधः कस्यस्विद्धनम्॥',iast:'īśā vāsyam idaṃ sarvaṃ yat kiñca jagatyāṃ jagat, tena tyaktena bhuñjīthā mā gṛdhaḥ kasya svid dhanam.',te:'ఈ జగత్తులో కదిలే ప్రతి దానిలో దైవసాన్నిధ్యాన్ని దర్శించు. త్యాగభావంతో జీవించు; ఇతరుల సంపదపై ఆశపడకు.',en:'All this changing world is pervaded by the Divine. Live with a spirit of renunciation; do not covet what belongs to another.',reflection:'ప్రపంచాన్ని స్వార్థపూరిత స్వాధీన భావంతో కాకుండా గౌరవం, బాధ్యత, తృప్తితో చూడమని ఈ మంత్రం ఆహ్వానిస్తుంది. “तेन त्यक्तेन” భావంలో వ్యాఖ్యాన సంప్రదాయాల మధ్య సూక్ష్మమైన భేదాలు ఉన్నాయి.',source:'Isha Upanishad, mantra 1; commonly printed 18-mantra recension.'},
{id:'katha-1-3-14',text:'upanishads',ref:'Katha Upanishad · 1.3.14',chapter:1,verse:'उत्तिष्ठत जाग्रत प्राप्य वरान्निबोधत। क्षुरस्य धारा निशिता दुरत्यया दुर्गं पथस्तत्कवयो वदन्ति॥',iast:'uttiṣṭhata jāgrata prāpya varān nibodhata, kṣurasya dhārā niśitā duratyayā durgaṃ pathas tat kavayo vadanti.',te:'లేవండి! మేల్కొనండి! ఉత్తమ గురువులను చేరి జ్ఞానాన్ని తెలుసుకోండి. జ్ఞానమార్గం పదునైన కత్తి అంచువలె సూక్ష్మమైనది, కష్టసాధ్యమైనది అని జ్ఞానులు చెబుతారు.',en:'Arise, awake, approach the wise and learn. The path is subtle and difficult, like the sharp edge of a razor.',reflection:'ఆధ్యాత్మిక ఎదుగుదలకు మేల్కొలుపు, నిరంతర ప్రయత్నం, జ్ఞానుల మార్గదర్శకత్వం అవసరమని ఈ మంత్రం ప్రేరేపిస్తుంది.',source:'Katha Upanishad, 1.3.14.'}
];
const teluguVerses={
'gita-2-47':'కర్మణ్యేవాధికారస్తే మా ఫలేషు కదాచన। మా కర్మఫలహేతుర్భూర్ మా తే సంగోఽస్త్వకర్మణి॥',
'gita-2-48':'యోగస్థః కురు కర్మాణి సంగం త్యక్త్వా ధనంజయ। సిద్ధ్యసిద్ధ్యోః సమో భూత్వా సమత్వం యోగ ఉచ్యతే॥',
'gita-6-5':'ఉద్ధరేదాత్మనాత్మానం నాత్మానమవసాదయేత్। ఆత్మైవ హ్యాత్మనో బంధురాత్మైవ రిపురాత్మనః॥',
'gita-2-14':'మాత్రాస్పర్శాస్తు కౌంతేయ శీతోష్ణసుఖదుఃఖదాః। ఆగమాపాయినోఽనిత్యాస్తాంస్తితిక్షస్వ భారత॥',
'isha-1-1':'ఈశా వాస్యమిదం సర్వం యత్కించ జగత్యాం జగత్। తేన త్యక్తేన భుంజీథా మా గృధః కస్యస్విద్ధనం॥',
'katha-1-3-14':'ఉత్తిష్ఠత జాగ్రత ప్రాప్య వరాన్నిబోధత। క్షురస్య ధారా నిశితా దురత్యయా దుర్గం పథస్తత్కవయో వదంతి॥'
};
const topics=[
{id:'dharma',title:'Dharma',te:'ధర్మం',desc:'Right conduct, responsibility and discernment.',links:['gita-2-47','gita-2-48']},
{id:'karma',title:'Karma',te:'కర్మ',desc:'Action, intention and responsibility.',links:['gita-2-47','gita-2-48']},
{id:'bhakti',title:'Bhakti',te:'భక్తి',desc:'Devotion, surrender and loving remembrance.',links:['isha-1-1']},
{id:'jnana',title:'Jnana',te:'జ్ఞానం',desc:'Self-inquiry, learning and discernment.',links:['katha-1-3-14','isha-1-1']},
{id:'atma',title:'Atman',te:'ఆత్మ',desc:'The Self and the search for inner understanding.',links:['gita-6-5','katha-1-3-14']},
{id:'moksha',title:'Moksha',te:'మోక్షం',desc:'Freedom, wisdom and spiritual fulfilment.',links:['isha-1-1','katha-1-3-14']},
{id:'samatva',title:'Samatva',te:'సమత్వం',desc:'Steadiness through changing circumstances.',links:['gita-2-48','gita-2-14']},
{id:'self-discipline',title:'Self-discipline',te:'ఆత్మ నియంత్రణ',desc:'Steady effort and mindful habits.',links:['gita-6-5','katha-1-3-14']}
];
const glossary=[['Dharma','ధర్మం','That which sustains; duty, ethical order and right conduct in context.'],['Karma','కర్మ','Action and its consequences; also the intentional action one performs.'],['Yoga','యోగం','A discipline or path of integration, steadiness and spiritual practice.'],['Atman','ఆత్మ','The Self; its meaning and nature are explored differently across Vedanta schools.'],['Brahman','బ్రహ్మం','Ultimate reality in the Upanishadic and Vedantic traditions, interpreted in different ways.'],['Moksha','మోక్షం','Liberation or freedom from bondage; traditions explain its nature in distinct ways.'],['Bhakti','భక్తి','Devotion or loving dedication to the Divine.'],['Jnana','జ్ఞానం','Knowledge or insight; in spiritual contexts, liberating understanding.']];
const stories=[
{id:'rama-dharma',title:'Rama and the promise of Dharma',source:'Ramayana · Ayodhya Kanda',desc:'Explore how a difficult personal choice becomes a reflection on duty, commitment and care for family. This is a learning summary, not a substitute for the original Kanda.'},
{id:'bharata-paduka',title:'Bharata and the Padukas',source:'Ramayana · Ayodhya Kanda',desc:'A story of humility and responsibility: Bharata honours Rama and accepts stewardship rather than claiming the throne for himself.'},
{id:'vidura-wisdom',title:'Vidura’s counsel',source:'Mahabharata · Udyoga Parva',desc:'A selection of Vidura’s advice on self-control, wise company, truthfulness and responsible leadership.'},
{id:'nachiketa',title:'Nachiketa’s questions',source:'Katha Upanishad',desc:'A young seeker asks Yama about what lies beyond death and learns to distinguish lasting wisdom from passing pleasures.'}
];
const keyProgress='tattva-scripture-progress',keyBookmarks='tattva-scripture-bookmarks';
function progress(){try{return JSON.parse(localStorage.getItem(keyProgress)||'{}')}catch(_){return {}}}
function bookmarks(){try{return new Set(JSON.parse(localStorage.getItem(keyBookmarks)||'[]'))}catch(_){return new Set()}}
function esc(s){return String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function scriptureHeader(eyebrow,title,subtitle,back,info){
 return '<div class="pooja-reader-heading scripture-reader-heading"><button class="pooja-reader-back" type="button" data-scripture-back="'+back+'" aria-label="Go back"><span aria-hidden="true">‹</span></button><header class="sadhana-heading compact"><p class="eyebrow">'+esc(eyebrow)+'</p><h1>'+esc(title)+'</h1>'+(subtitle?'<p>'+esc(subtitle)+'</p>':'')+'</header>'+(info?'<details class="library-info scripture-info"><summary aria-label="Information" title="Information">ⓘ</summary><div class="library-info-content">'+info+'</div></details>':'')+'</div>';
}
function card(p,compact=false){
 const saved=bookmarks().has(p.id);
 return '<article class="scripture-passage-card"><div class="scripture-passage-top"><span class="eyebrow">'+esc(p.ref)+'</span><button type="button" class="scripture-bookmark '+(saved?'is-saved':'')+'" data-scripture-bookmark="'+p.id+'" aria-label="'+(saved?'Remove bookmark':'Bookmark passage')+'">'+(saved?'♥':'♡')+'</button></div><p class="scripture-sanskrit">'+esc(p.verse)+'</p><p class="scripture-telugu-verse">'+esc(teluguVerses[p.id]||'')+'</p><p class="scripture-transliteration">'+esc(p.iast)+'</p><p class="scripture-meaning">'+esc(p.te)+'</p><details class="scripture-english"><summary>English translation</summary><p>'+esc(p.en)+'</p></details>'+(compact?'':'<details class="scripture-reflection"><summary>Reflection · భావం</summary><p>'+esc(p.reflection)+'</p><p class="scripture-source">'+esc(p.source)+'</p></details>')+'<button type="button" class="text-button" data-scripture-route="passage/'+p.id+'">Read explanation <span>→</span></button></article>';
}
function go(hash){navigate(hash)}
function renderHome(){
 currentRoute={type:'scripture-home'};setNavigation('library');
 const saved=bookmarks(),state=progress(),last=passages.find(p=>p.id===state.lastPassage);
 const list=collections.map(c=>'<button class="scripture-collection" data-scripture-route="text/'+c.id+'"><span class="scripture-collection-symbol">'+c.symbol+'</span><span><strong>'+c.title+'</strong><small>'+c.sub+'</small></span><span class="entry-arrow">›</span></button>').join('');
 const topicList=topics.map(t=>'<button class="scripture-topic-chip" data-scripture-route="topic/'+t.id+'"><strong>'+t.title+'</strong><small>'+t.te+'</small></button>').join('');
 const glossaryButton='<button class="scripture-glossary-link" data-scripture-route="glossary"><span>अ</span><strong>Sanskrit word meanings</strong><small>Explore key spiritual terms</small><b>›</b></button>';
 const storyList=stories.map(s=>'<button class="scripture-story-row" data-scripture-route="story/'+s.id+'"><span><strong>'+s.title+'</strong><small>'+s.source+'</small></span><span>›</span></button>').join('');
 const continueBlock=last?'<details class="scripture-continue"><summary><strong>Continue reading</strong><span>'+esc(last.ref)+'</span></summary>'+card(last,true)+'</details>':'';
 main.innerHTML='<section class="inner-page scripture-page">'+scriptureHeader('TATTVA · KNOWLEDGE & WISDOM','Scriptures','Explore the wisdom of sacred texts, one teaching at a time.','#library','<strong>Read. Reflect. Practise.</strong><p>Original passages, Telugu meanings, clear explanations and references—presented with respect for different traditions.</p>')+continueBlock+'<section class="scripture-section"><div class="scripture-section-heading"><h2>Explore the scriptures</h2><span>6 collections</span></div><div class="scripture-collection-list">'+list+'</div></section><section class="scripture-section"><div class="scripture-section-heading"><h2>Explore by topic</h2><span>Find a teaching</span></div><div class="scripture-topic-grid">'+topicList+'</div></section><section class="scripture-section"><div class="scripture-section-heading"><h2>Stories with wisdom</h2><span>Selected episodes</span></div><div class="scripture-story-list">'+storyList+'</div></section><section class="scripture-section"><div class="scripture-section-heading"><h2>Study Sanskrit concepts</h2></div>'+glossaryButton+'</section><section class="scripture-tools"><button data-scripture-route="bookmarks"><span>♡</span><strong>Saved passages</strong><small>'+saved.size+' bookmarks</small><b>›</b></button></section><p class="scripture-editorial-note">Texts and explanations are being curated progressively. Chapter and verse references help readers consult their preferred edition and tradition.</p></section>';
}
function renderText(id){
 const c=collections.find(x=>x.id===id);if(!c)return renderHome();
 currentRoute={type:'scripture-text',id};setNavigation('library');
 const items=passages.filter(p=>p.text===id);let body='';
 if(id==='bhagavad-gita'){
  body='<section class="scripture-section"><div class="scripture-section-heading"><h2>18 chapters</h2></div><div class="scripture-chapter-list">'+chapters.map((ch,i)=>'<button class="scripture-chapter-row" data-scripture-route="chapter/'+(i+1)+'"><span class="scripture-chapter-number">'+String(i+1).padStart(2,'0')+'</span><span><strong>Chapter '+(i+1)+': '+ch[0]+'</strong><small>'+ch[1]+'</small></span><span class="entry-arrow">›</span></button>').join('')+'</div></section>';
 }else body='<section class="scripture-section"><div class="scripture-section-heading"><h2>About this text</h2><span>Introduction</span></div><p class="scripture-intro-copy">'+c.desc+'</p></section>';
 if(id==='bhagavad-gita')body+='<section class="scripture-section"><div class="scripture-section-heading"><h2>Selected verses</h2><span>Study by chapter</span></div><button class="scripture-open-section" data-scripture-route="selected-verses/all"><span><strong>Open selected verses</strong><small>Read and reflect on featured shlokas</small></span><b>›</b></button></section>';else body+='<section class="scripture-section"><div class="scripture-section-heading"><h2>Featured passages</h2><span>'+items.length+' passages</span></div>'+(items.length?items.map(p=>card(p)).join(''):'<div class="scripture-coming-soon"><strong>Selected passages are being prepared</strong><p>We will add source-checked text, Telugu meaning and explanations progressively.</p></div>')+'</section>';
 if(id==='upanishads')body+='<section class="scripture-section"><h2>Begin with</h2><p class="scripture-intro-copy">Isha, Kena, Katha, Mundaka and Taittiriya Upanishads. Passages will identify their recension and source where relevant.</p></section>';
 if(['ramayana','mahabharata','puranas','vedas'].includes(id))body+='<section class="scripture-section"><h2>Reading plan</h2><p class="scripture-intro-copy">This collection begins with selected episodes and introductory material. We will add source-specific chapters and passages progressively rather than presenting summaries as the complete original text.</p></section>';
 main.innerHTML='<section class="inner-page scripture-page">'+scriptureHeader('SCRIPTURES · READING LIBRARY',c.title,c.sub,'#category/scripture','<strong>About '+esc(c.title)+'</strong><p>'+esc(c.desc)+'</p>')+body+'</section>';
}

const gitaChapterOneLabels=["ధృతరాష్ట్రుని ప్రశ్న","దుర్యోధనుడు పాండవ సైన్యాన్ని చూడటం","పాండవ పక్షంలోని మహారథులు","పాండవ పక్షంలోని వీరులు","పాండవ పక్షంలోని వీరుల పేర్లు","మహారథుల పరిచయం","దుర్యోధనుడు ద్రోణునితో మాట్లాడటం","కౌరవ పక్షంలోని నాయకులు","యుద్ధానికి సిద్ధమైన వీరులు","రెండు సైన్యాల బలంపై దుర్యోధనుని మాట","భీష్ముని రక్షించమని ఆదేశం","భీష్ముడు శంఖం పూరించడం","యుద్ధ వాద్యాల నాదం","కృష్ణుడు, అర్జునుడు శంఖనాదం చేయడం","పంచజన్యం, దేవదత్తం, పౌండ్రం","యుధిష్ఠిరుడు, నకులుడు, సహదేవుడు","పాండవ పక్షంలోని ఇతర వీరులు","ద్రుపదుడు, ద్రౌపదేయులు శంఖాలు పూరించడం","శంఖనాదం ప్రభావం","అర్జునుడు గాండీవం ఎత్తడం","రథాన్ని మధ్యలో నిలపమని అర్జునుని కోరిక","ఎవరితో యుద్ధం చేయాలో చూడాలనే కోరిక","దుర్యోధనుని పక్షాన నిలిచినవారిని చూడటం","కృష్ణుడు రథాన్ని మధ్యలో నిలపడం","కురువంశీయులను చూడమని కృష్ణుని మాట","బంధువులు, గురువులు, స్నేహితులను చూడటం","రెండు పక్షాల్లోని బంధువులను గుర్తించడం","అర్జునునిలో కరుణ, విషాదం","శరీరంలో కలిగిన వణుకు","గాండీవం చేతి నుంచి జారిపోవడం","అశుభ సూచనలు కనిపిస్తున్నాయని అర్జునుని మాట","విజయం, రాజ్యం, సుఖాలపై ఆసక్తి లేకపోవడం","ఎవరి కోసం రాజ్యం కోరారో వారే ఎదురుగా ఉండటం","బంధువుల జాబితా","బంధువులను చంపాలనే కోరిక లేకపోవడం","చంపడంలో ఆనందం లేదని అర్జునుని మాట","బంధువులను చంపి సంతోషంగా ఉండలేమని వాదన","లోభం వల్ల ధర్మదోషాన్ని చూడకపోవడం","కుటుంబ నాశనంలోని దోషాన్ని గుర్తించడం","కుటుంబ ధర్మాలు నశించడం","అధర్మం పెరిగితే కుటుంబంపై ప్రభావం","వర్ణసంకరం, పితృకర్మలపై ఆందోళన","కుటుంబ, సామాజిక ఆచారాలు నశించడం","కుటుంబ ధర్మాలు నశించినవారి గతి","రాజ్యసుఖాల కోసం పాపకార్యానికి సిద్ధమయ్యామనే విచారం","ఆయుధం లేకుండా మరణించడమే మేలని అర్జునుని మాట","అర్జునుడు విల్లు విడిచి రథంలో కూర్చోవడం"];
const gitaChapterOneSpeakers=Array.from({length:47},(_,i)=>i===0?'ధృతరాష్ట్రుడు':i>=1&&i<=26?'సంజయుడు':i>=27&&i<=45?'అర్జునుడు':'సంజయుడు');
function renderChapterOne(){
 const rows=gitaChapterOneLabels.map((label,i)=>'<button class="scripture-chapter-row" data-scripture-route="gita1/'+(i+1)+'"><span class="scripture-chapter-number">'+String(i+1).padStart(2,'0')+'</span><span><strong>శ్లోకం 1.'+(i+1)+'</strong><small>'+esc(gitaChapterOneSpeakers[i])+' · '+esc(label)+'</small></span><span class="entry-arrow">›</span></button>').join('');
 return '<section class="scripture-section"><div class="scripture-chapter-intro"><p class="scripture-intro-copy">కురుక్షేత్ర యుద్ధభూమిలో రెండు పక్షాల సైన్యాలు ఎదురెదురుగా నిలిచిన సందర్భంతో ఈ అధ్యాయం ప్రారంభమవుతుంది. ధృతరాష్ట్రుని ప్రశ్నతో మొదలై, అర్జునుడు తన బంధువులు, గురువులు, స్నేహితులను ఎదురుగా చూసి తీవ్ర సంకటానికి లోనవడం వరకు కథ సాగుతుంది. ఈ విషాదం తరువాత శ్రీకృష్ణుని జీవనబోధకు నేపథ్యమవుతుంది.</p></div><div class="scripture-section-heading"><h2>అధ్యాయం 1 · 47 శ్లోకాలు</h2><span>ఒక్కొక్కటిగా చదవండి</span></div><div class="scripture-chapter-list">'+rows+'</div></section>';
}
function renderChapterOneVerse(v){
 v=Number(v);if(v<1||v>47)return renderChapter(1);
 const i=v-1,entry=gitaChapterOneStudy[i],sanskrit=gitaChapterOneSanskrit[i];
 currentRoute={type:'scripture-gita1-verse',verse:v};setNavigation('library');
 const prev=v>1?'<a class="scripture-verse-text-link" href="#scripture-gita1/'+(v-1)+'" data-scripture-route="gita1/'+(v-1)+'">‹ મునుపటి శ్లోకం · 1.'+(v-1)+'</a>':'<span></span>';
 const next=v<47?'<a class="scripture-verse-text-link" href="#scripture-gita1/'+(v+1)+'" data-scripture-route="gita1/'+(v+1)+'">తదుపరి శ్లోకం · 1.'+(v+1)+' ›</a>':'<span></span>';
 const names=['పదార్థం','సరళ భావం','విశద వివరణ','ఈ శ్లోకం మనకు సూచించేది'];
 const accordions=names.map((name,j)=>'<details class="scripture-verse-accordion"><summary><span><strong>'+name+'</strong></span><b>＋</b></summary><div class="scripture-verse-accordion-body"><p class="scripture-intro-copy">'+entry[j]+'</p></div></details>').join('');
 const sanskritHtml='<p class="scripture-sanskrit">'+sanskrit+'</p>';
 const transliteration='<p class="scripture-telugu-verse">'+gitaTeluguTransliteration(sanskrit)+'</p>';
 main.innerHTML='<section class="inner-page scripture-page">'+scriptureHeader('భగవద్గీత · అధ్యాయం 1','శ్లోకం 1.'+v,gitaChapterOneSpeakers[i]+' · '+gitaChapterOneLabels[i],'#scripture-chapter/1','<strong>అర్జున విషాద యోగం</strong><p>ఈ అధ్యాయం కురుక్షేత్రంలో అర్జునుడు ఎదుర్కొన్న నైతిక, భావోద్వేగ సంక్షోభాన్ని వివరిస్తుంది. ప్రతి శ్లోకాన్ని దాని సందర్భంలో చదివి, మన జీవితానికి వర్తించే బోధను పరిశీలించండి.</p>')+'<section class="scripture-section"><details class="scripture-verse-accordion" open><summary><span><strong>సంస్కృత శ్లోకం</strong></span><b>−</b></summary><div class="scripture-verse-accordion-body">'+sanskritHtml+'</div></details><details class="scripture-verse-accordion"><summary><span><strong>తెలుగు లిప్యంతరీకరణ</strong></span><b>＋</b></summary><div class="scripture-verse-accordion-body">'+transliteration+'</div></details>'+accordions+'</section><nav class="scripture-section scripture-verse-navigation" aria-label="Verse navigation">'+prev+next+'</nav></section>';
}
function renderChapter(n){
 n=Number(n);const ch=chapters[n-1];if(!ch)return renderText('bhagavad-gita');
 if(n===1){currentRoute={type:'scripture-chapter',chapter:1};setNavigation('library');main.innerHTML='<section class="inner-page scripture-page">'+scriptureHeader('BHAGAVAD GITA · CHAPTER 1',ch[0],ch[1],'#scripture-text/bhagavad-gita','<strong>అధ్యాయం పరిచయం</strong><p>కురుక్షేత్ర యుద్ధభూమిలో ఇరు పక్షాల సైన్యాలు సమకూడిన సందర్భం నుంచి అర్జునుని విషాదం వరకు ఈ అధ్యాయం సాగుతుంది.</p>')+renderChapterOne()+'</section>';return;}
 currentRoute={type:'scripture-chapter',chapter:n};setNavigation('library');
 const items=passages.filter(p=>p.text==='bhagavad-gita'&&p.chapter===n);
 main.innerHTML='<section class="inner-page scripture-page">'+scriptureHeader('BHAGAVAD GITA · CHAPTER '+n,ch[0],ch[1],'#scripture-text/bhagavad-gita','<strong>About this chapter</strong><p>This is one of the 18 chapters of the Bhagavad Gita. Complete chapter text and verse-by-verse explanations will be added in reviewed installments.</p>')+'<section class="scripture-section"><div class="scripture-section-heading"><h2>Selected verses</h2><span>'+items.length+' featured</span></div><button class="scripture-open-section" data-scripture-route="selected-verses/'+n+'"><span><strong>Open selected verses</strong><small>View featured shlokas from this chapter</small></span><b>›</b></button></section></section>';
}
function renderSelectedVerses(n){
 const all=String(n)==='all';n=all?0:Number(n);const ch=chapters[n-1];if(!all&&!ch)return renderText('bhagavad-gita');
 currentRoute={type:'scripture-selected-verses',chapter:n};setNavigation('library');
 const items=passages.filter(p=>p.text==='bhagavad-gita'&&(all||p.chapter===n));
 const accordions=items.length?items.map(p=>'<details class="scripture-verse-accordion"><summary><span><strong>'+esc(p.ref)+'</strong><small>Tap to read the shloka and meaning</small></span><b>＋</b></summary><div class="scripture-verse-accordion-body">'+card(p)+'</div></details>').join(''):'<div class="scripture-coming-soon"><strong>Selected verses are being prepared</strong><p>Source-checked Sanskrit, Telugu script, meaning and explanation will be added in a future content installment.</p></div>';
 main.innerHTML='<section class="inner-page scripture-page">'+scriptureHeader(all?'BHAGAVAD GITA · STUDY LIBRARY':'BHAGAVAD GITA · CHAPTER '+n,'Selected verses',all?'Selected shlokas from the Bhagavad Gita':ch[0]+' · '+ch[1],all?'#scripture-text/bhagavad-gita':'#scripture-chapter/'+n,'<strong>About selected verses</strong><p>Each shloka opens independently so you can read, reflect and return to the list without a long page.</p>')+'<section class="scripture-section"><div class="scripture-section-heading"><h2>Featured shlokas</h2><span>'+items.length+' verses</span></div>'+accordions+'</section></section>';
}
function renderPassage(id){
 const p=passages.find(x=>x.id===id);if(!p)return renderHome();
 currentRoute={type:'scripture-passage',id};setNavigation('library');
 const s=progress();s.lastPassage=id;localStorage.setItem(keyProgress,JSON.stringify(s));
 main.innerHTML='<section class="inner-page scripture-page">'+scriptureHeader('SCRIPTURE STUDY · '+p.ref,'Verse & meaning','Read slowly. Reflect thoughtfully.','#scripture-text/'+p.text,'<strong>Study note</strong><p>Interpretations may vary across Vedanta and other traditions. This simple study aid does not replace a full bhashya or guidance from a qualified teacher.</p>')+card(p)+'<section class="scripture-section"><h2>Apply the teaching</h2><p class="scripture-intro-copy">'+p.reflection+'</p></section><p class="scripture-editorial-note">Source: '+p.source+'</p></section>';
}
function renderTopic(id){
 const t=topics.find(x=>x.id===id);if(!t)return renderHome();
 currentRoute={type:'scripture-topic',id};setNavigation('library');
 const items=passages.filter(p=>t.links.includes(p.id));
 main.innerHTML='<section class="inner-page scripture-page">'+scriptureHeader('EXPLORE BY TOPIC',t.title,t.te,'#category/scripture','<strong>About this topic</strong><p>'+esc(t.desc)+'</p>')+'<section class="scripture-section">'+items.map(p=>card(p)).join('')+'</section></section>';
}
function renderStory(id){
 const s=stories.find(x=>x.id===id);if(!s)return renderHome();
 currentRoute={type:'scripture-story',id};setNavigation('library');
 main.innerHTML='<section class="inner-page scripture-page">'+scriptureHeader('STORIES WITH WISDOM',s.title,s.source,'#category/scripture','<strong>About this story</strong><p>'+esc(s.desc)+'</p>')+'<p class="scripture-editorial-note">This is a brief learning summary. Episode details can differ between regional recensions and translations; consult the cited source text for the full account.</p></section>';
}
function renderGlossary(){
 window.currentRoute={type:'scripture-glossary'};window.setNavigation('library');
 window.main.innerHTML='<section class="inner-page scripture-page">'+scriptureHeader('SCRIPTURE STUDY · GLOSSARY','Sanskrit word meanings','Understand key ideas used across the scriptures.','#category/scripture','<strong>About this glossary</strong><p>These are introductory meanings. A Sanskrit term can carry different shades of meaning depending on its context and philosophical tradition.</p>')+'<div class="scripture-glossary-list">'+glossary.map(x=>'<article><div><strong>'+x[0]+'</strong><small>'+x[1]+'</small></div><p>'+x[2]+'</p></article>').join('')+'</div></section>';
}
function renderBookmarks(){
 currentRoute={type:'scripture-bookmarks'};setNavigation('library');
 const ids=bookmarks(),items=passages.filter(p=>ids.has(p.id));
 main.innerHTML='<section class="inner-page scripture-page">'+scriptureHeader('YOUR STUDY LIST','Saved passages','Return to teachings you want to revisit.','#category/scripture','<strong>Saved passages</strong><p>Bookmark a passage while reading to keep it here for later study.</p>')+(items.length?items.map(p=>card(p)).join(''):'<div class="scripture-coming-soon"><strong>No saved passages yet</strong><p>Use the bookmark icon on any passage to save it here.</p></div>')+'</section>';
}
function renderRoute(hash){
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
}
const originalNavigate=navigate;
navigate=function(hash,push=true){originalNavigate(hash,push);if(hash==='#category/scripture'||hash.startsWith('#scripture-')||(hash.startsWith('#item/')&&collections.some(c=>c.id===hash.split('/')[1])))renderRoute(hash);};
const originalCategory=renderCategory;
renderCategory=function(key){if(key==='scripture')return renderHome();return originalCategory(key);};
const originalItem=renderItem;
renderItem=function(id,key){if(key==='scripture')return renderText(id);return originalItem(id,key);};
if(categories?.scripture)categories.scripture.items=collections.map(c=>({id:c.id,title:c.title,subtitle:c.sub,symbol:c.symbol,status:c.id==='bhagavad-gita'?'18 chapters':'Selected content'}));
const dailyMore=[
{id:'isha-1-1',reference:'ISHA UPANISHAD · 1',verse:'ईशा वास्यमिदं सर्वं यत्किञ्च जगत्यां जगत्। तेन त्यक्तेन भुञ्जीथा मा गृधः कस्यस्विद्धनम्॥',meaning:'īśā vāsyam idaṃ sarvaṃ yat kiñca jagatyāṃ jagat, tena tyaktena bhuñjīthā mā gṛdhaḥ kasya svid dhanam.',reflection:'ఈ జగత్తులో దైవసాన్నిధ్యాన్ని దర్శించి, తృప్తి మరియు బాధ్యతతో జీవించమని ఈ మంత్రం ఆహ్వానిస్తుంది.'},
{id:'katha-1-3-14',reference:'KATHA UPANISHAD · 1.3.14',verse:'उत्तिष्ठत जाग्रत प्राप्य वरान्निबोधत। क्षुरस्य धारा निशिता दुरत्यया दुर्गं पथस्तत्कवयो वदन्ति॥',meaning:'uttiṣṭhata jāgrata prāpya varān nibodhata, kṣurasya dhārā niśitā duratyayā durgaṃ pathas tat kavayo vadanti.',reflection:'లేవండి, మేల్కొనండి, జ్ఞానుల మార్గదర్శకత్వంలో సత్యాన్ని తెలుసుకోండి. ఆధ్యాత్మిక ఎదుగుదలకు నిరంతర సాధన అవసరమని ఈ మంత్రం ప్రేరేపిస్తుంది.'}
];
const originalDaily=renderDailyContent;
renderDailyContent=function(date){originalDaily(date);const all=dailyWisdomEntries.concat(dailyMore);const key=getIndiaDateKey(date||new Date());const i=getDailyIndex(key,all.length);const item=all[i];const set=(id,value)=>{const n=document.getElementById(id);if(n)n.textContent=value;};set('dailyWisdomReference',item.reference);set('dailyWisdomVerse',item.verse);set('dailyWisdomMeaning',item.meaning);set('dailyWisdomReflection',item.reflection);const btn=document.getElementById('dailyWisdomOpenScripture');if(btn)btn.dataset.dailyScripture=item.id||({'BHAGAVAD GITA · 2.47':'gita-2-47','BHAGAVAD GITA · 2.48':'gita-2-48','BHAGAVAD GITA · 6.5':'gita-6-5','BHAGAVAD GITA · 2.14':'gita-2-14'}[item.reference]||'gita-2-47');};
renderDailyContent(new Date());
document.addEventListener('click',function(e){
 const route=e.target.closest('[data-scripture-route]');
 if(route){e.preventDefault();const v=route.dataset.scriptureRoute.split('/');go(v[0]==='bookmarks'?'#scripture-bookmarks':v[0]==='glossary'?'#scripture-glossary':'#scripture-'+v[0]+'/'+v.slice(1).join('/'));return;}
 const back=e.target.closest('[data-scripture-back]');if(back){go(back.dataset.scriptureBack);return;}
 const daily=e.target.closest('[data-daily-scripture]');if(daily){go('#scripture-passage/'+daily.dataset.dailyScripture);return;}
 const mark=e.target.closest('[data-scripture-bookmark]');if(mark){const ids=bookmarks(),id=mark.dataset.scriptureBookmark;ids.has(id)?ids.delete(id):ids.add(id);localStorage.setItem(keyBookmarks,JSON.stringify([...ids]));renderRoute(location.hash);return;}
});
})();
