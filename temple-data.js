(function(g){'use strict';
const S={
 ttd:'https://tirumala.org/TTDTempleHistory.aspx',
 varaha:'https://www.tirumala.org/Varaha_TempleLegend.aspx/Sliding/Scrolltotop/Contactus.aspx',
 tirupati:'https://www.tirumala.org/TemplesAtTirupathi.aspx',
 district:'https://tirupati.ap.gov.in/religious-tourism/',
 kapila:'https://tirupati.ap.gov.in/tourist-place/sri-kapileswara-swamy-temple/',
 kanipakam:'https://chittoor.ap.gov.in/tourist-place/kanipakam/',
 kanipakamIndia:'https://www.incredibleindia.gov.in/en/andhra-pradesh/chittoor/kanipakam-vinayaka-temple',
 srikalahasti:'https://www.incredibleindia.gov.in/en/andhra-pradesh/tirupati/srikalahasti-temple',
 kalyana:'https://www.tirumala.org/MoreTemples.aspx',
 kalyanaNews:'https://news.tirumala.org/sakshatkara-vaibhavam/',
 prasanna:'https://ttdevasthanams.ap.gov.in/temple/SPVST_AG',
 govinda:'https://www.incredibleindia.gov.in/en/andhra-pradesh/tirupati/sri-govindaraja-swamy-temple',
 historyBook:'https://ebooks.tirumala.org/download?id=102',
 imageLicense:'https://commons.wikimedia.org/wiki/File:Tirumala_Venkateswara_temple_entrance_09062015.JPG'
};
g.TattvaTemples={
collections:[
{id:'jyotirlingas',title:'Jyotirlingas',subtitle:'The twelve sacred Jyotirlinga shrines of Lord Shiva',templeIds:[]},
{id:'shakti-peethas',title:'Shakti Peethas',subtitle:'The traditional eighteen celebrated Shakti Peethas',templeIds:[]},
{id:'divya-desams',title:'Divya Desams',subtitle:'The 108 sacred Vishnu temples praised by the Azhwars',templeIds:[]},
{id:'major-temples',title:'Major Temples Across India',subtitle:'A curated collection of prominent temples across India',templeIds:[]},
{id:'tirupati-temples',title:'Tirupati & Surrounding Sacred Temples',subtitle:'Sacred temples in and around Tirupati',templeIds:['tirumala-venkateswara','bhu-varaha-tirumala','govindaraja-tirupati','kalyana-venkateswara','prasanna-venkateswara','kapileswara','srikalahasti','varasiddhi-vinayaka']}
],
temples:{
'tirumala-venkateswara':{
title:'Tirumala Venkateswara Temple',shortAddress:'Tirumala, Tirupati, Andhra Pradesh',location:'Sri Venkateswara Temple, Tirumala, Tirupati district, Andhra Pradesh, India. The shrine stands on Venkatadri, the seventh of the Seshachalam hills, beside Swami Pushkarini.',
deity:'Lord Venkateswara — also revered as Srinivasa, Balaji and Venkatachalapati.',
image:'https://upload.wikimedia.org/wikipedia/commons/d/d9/Tirumala_Venkateswara_temple_entrance_09062015.JPG',imageCredit:'Photograph: Nikhil B · Wikimedia Commons · CC BY-SA 4.0',imageLicense:S.imageLicense,
history:[
{heading:'A long history, not a single foundation date',body:'The antiquity of worship at Venkatadri is deep, but the exact date when the present stone temple was first established is not known. The sacred hill appears in early Tamil literary memory as Vengadam, while the Alvar poet-saints later praise the Lord of the hill in their devotional hymns. These references establish the place’s early religious importance; they do not by themselves establish the date of every surviving temple structure.'},
{heading:'The inscription of Samavai — 966 CE',body:'One of the clearest early records of organised temple worship is the inscription associated with the Pallava princess Samavai (also called Kadavan Perundevi), dated to 966 CE. It records her gift of a silver processional image, ornaments, land and endowments for offerings and festivals. This inscription provides concrete evidence for the temple’s ritual life, wealth, patronage and festival organisation in the tenth century.'},
{heading:'Growth under successive dynasties',body:'The temple developed over many centuries through the support of regional rulers, queens, officers, merchants and devotees. Chola-period inscriptions record endowments and arrangements for temple services. Later Yadavaraya and Vijayanagara rulers contributed to the shrine, its enclosures, gateways, mandapas, festivals and daily worship. The architecture visible today is the result of successive phases of construction, renovation and embellishment rather than the work of one founder.'},
{heading:'Vijayanagara patronage and modern administration',body:'The Vijayanagara period left a particularly visible mark on Tirumala. Records associate rulers including Sri Krishnadevaraya and Achyutaraya with visits, gifts and temple works. In the nineteenth century, administration passed to the Hathiramji Mutt Mahants; in 1933, the Tirumala Tirupati Devasthanams system was established to administer the temple and associated shrines. This is one chapter in a much longer history of changing patronage and institutional care.'},
{heading:'What the evidence can and cannot tell us',body:'Inscriptions and architectural phases demonstrate a flourishing shrine by the medieval period and a continuing tradition of worship that is older still. They do not verify a precise five-thousand-year construction date. Such very ancient dates belong to sacred chronology and traditional belief, and should be read in that context rather than presented as an archaeological conclusion.'}
],
sthalaPurana:[
{heading:'Venkatadri and the Varaha tradition',body:'The sacred narrative identifies Tirumala as Adi Varaha Kshetra, the abode of Sri Bhu Varaha, the form of Vishnu who rescued Bhudevi, the Earth. In this tradition, the hill is already sanctified by the presence of the Lord before Srinivasa’s arrival.'},
{heading:'The arrival of Srinivasa',body:'Puranic and local narratives describe Srinivasa manifesting on Venkatadri during the present age. In the widely recited account, the Lord’s earthly sojourn is connected with the departure of Lakshmi from Vaikuntha and his subsequent meeting with Padmavati, daughter of Akasa Raja. Details vary across tellings and textual traditions; this is presented as sacred narrative, not as a datable historical event.'},
{heading:'The marriage of Srinivasa and Padmavati',body:'The divine marriage at Narayanavanam is central to Tirumala’s sacred geography. Vakula Devi, who cares for Srinivasa, is associated with arranging the marriage, while Padmavati is revered as an embodiment of the Divine Mother. The story links Tirumala with nearby shrines and pilgrimage places, showing how the region is understood as one connected sacred landscape.'},
{heading:'The hill as a place of refuge and grace',body:'In devotional understanding, Venkateswara remains on the hill in the age of Kali so that people may approach the Divine through worship, surrender and remembrance. Srinivasa is commonly understood as the abode of Sri, while Venkateswara identifies the Lord with the sacred Venkata hill. These meanings belong to theological interpretation and devotional tradition.'}
],
significance:'Tirumala is a major centre of Sri Vaishnava and wider Hindu pilgrimage. Its living tradition joins temple worship, the hymns of the Alvars, the Vaikhanasa Agama, daily service and large public festivals. The image of Venkateswara is approached by devotees as the Lord who receives all people without distinction of learning or status. Read spiritually, the pilgrimage invites humility, discipline, gratitude and surrender: the outer ascent of the hill can become an occasion to examine the inner movement from self-centredness towards trust and clarity.',
sources:[['TTD — Temple History',S.ttd],['TTD — History of Tirupati (religious publication)',S.historyBook],['TTD — Brahmotsavam inscription history','https://news.tirumala.org/srivari-brahmotsavams-a-millennium-festive-grandeur-_-%E0%B0%B6%E0%B0%BE%E0%B0%B8%E0%B0%A8%E0%B0%BE%E0%B0%B2%E0%B1%8D%E0%B0%B2%E0%B1%8B-%E0%B0%B6%E0%B1%8D%E0%B0%B0%E0%B1%80%E0%B0%B5%E0%B0%BE/']]
},
'bhu-varaha-tirumala':{
title:'Sri Bhu Varaha Swamy Temple',shortAddress:'Tirumala, beside Swami Pushkarini, Andhra Pradesh',location:'Sri Bhu Varaha Swamy Temple, on the north-western side of Swami Pushkarini, north of the Sri Venkateswara Temple, Tirumala, Tirupati district, Andhra Pradesh, India.',
deity:'Sri Bhu Varaha Swamy — the Varaha form of Lord Vishnu, with Bhudevi.',image:'https://upload.wikimedia.org/wikipedia/commons/3/32/VarahaSwamyTemple.JPG',imageCredit:'Photograph: Raji.srinivas · Wikimedia Commons · Public domain',imageLicense:'https://commons.wikimedia.org/wiki/File:VarahaSwamyTemple.JPG',
history:[
{heading:'The shrine beside Swami Pushkarini',body:'The Bhu Varaha shrine stands beside the sacred temple tank, Swami Pushkarini, to the north of the main Venkateswara shrine. Its location is integral to Tirumala’s sacred layout: the Varaha shrine and the Venkateswara temple are understood together in ritual practice and in the traditional account of the hill.'},
{heading:'Historical evidence and its limits',body:'The temple is an established part of the Tirumala complex and is maintained within the TTD temple system. TTD historical material notes that inscriptions do not securely establish the shrine’s existence before 1380 CE. The shrine’s traditional antiquity is much greater in sacred memory, while surviving epigraphical evidence provides a more limited historical horizon.'},
{heading:'Iconography and worship',body:'The sanctum houses Varaha with the characteristic boar form associated with Vishnu’s rescue of the Earth; depictions also show Bhudevi. The temple’s worship is linked to the daily ritual sequence at Tirumala, in which the first honours are offered here before darshan and offerings at the Venkateswara shrine.'}
],
sthalaPurana:[
{heading:'Adi Varaha Kshetra',body:'The Varaha Purana tradition describes the Lord as rescuing Bhudevi from the cosmic waters and establishing his presence on the hill. Tirumala is therefore remembered as Adi Varaha Kshetra — the sacred ground of the primordial Varaha.'},
{heading:'The granting of the hill',body:'According to the Brahma Purana account followed by the temple tradition, Srinivasa approaches Varaha and asks permission to reside on the hill. Varaha grants the request. In gratitude, Srinivasa grants Varaha the first darshan and first naivedya from pilgrims. Visiting Bhu Varaha before Venkateswara remains a living expression of this story.'},
{heading:'The meaning of Varaha',body:'Varaha is the form that raises the Earth from the depths and restores it to a place of stability. In spiritual reflection, this image can suggest the recovery of clarity when life feels submerged in confusion. This is a reflection drawn from the traditional narrative, not a replacement for the story itself.'}
],
significance:'The shrine gives the Tirumala pilgrimage an important ritual and theological context. It reminds devotees that the sacred hill is associated first with Varaha and that worship at Tirumala follows a traditional order of reverence. Its story also places the protection and restoration of the Earth at the centre of Vishnu’s divine work.',
sources:[['TTD — Bhu Varaha Temple Legend',S.varaha],['TTD — History of Tirupati, Varaha shrine',S.historyBook]]
},
'govindaraja-tirupati':{
title:'Sri Govindaraja Swamy Temple',shortAddress:'Tirupati, Andhra Pradesh',location:'Sri Govindaraja Swamy Temple, central Tirupati, near Tirupati Railway Station, Tirupati district, Andhra Pradesh, India.',
deity:'Lord Govindaraja Swamy — Lord Vishnu in the reclining Anantashayana form.',image:'https://upload.wikimedia.org/wikipedia/commons/8/85/Sri_Govinda_Raja_Swamy_Temple_in_Tirupati.jpg',imageCredit:'Photograph: eclicks_by_bunny · Wikimedia Commons · CC BY-SA 4.0',imageLicense:'https://commons.wikimedia.org/wiki/File:Sri_Govinda_Raja_Swamy_Temple_in_Tirupati.jpg',
history:[
{heading:'The temple and the growth of Tirupati town',body:'The Govindaraja Swamy Temple is among the oldest and largest temple complexes in Tirupati. The Tirupati District administration describes the present temple as a twelfth-century foundation, consecrated in 1130 CE by Sri Ramanujacharya. The settlement that grew around the shrine became a centre of worship, residence, trade and service for pilgrims travelling to the hill temple.'},
{heading:'Ramanuja and Sri Vaishnava tradition',body:'The temple is closely associated with Ramanujacharya, whose influence shaped worship and religious organisation across the region. TTD historical publications describe his role in establishing the Govindaraja shrine and organising a settlement around it. The temple belongs to the history of Sri Vaishnava institutions and pilgrimage networks in the Tirupati region.'},
{heading:'Architecture and later patronage',body:'The complex developed through successive periods of patronage. Its prominent multi-tiered gopuram, pillared spaces, subsidiary shrines and festival traditions reflect the layered growth of South Indian temple architecture. Later rulers and local patrons contributed to the complex, while TTD now administers the temple.'},
{heading:'The reclining form',body:'The principal image represents Vishnu in Anantashayana, resting on Adisesha. This form connects the temple’s iconography with the cosmic image of Vishnu as the sustaining ground of creation. The temple’s scale and ritual life made it a major sacred centre in the plains below Tirumala.'}
],
sthalaPurana:[
{heading:'Govindaraja and the sacred landscape',body:'Local Vaishnava tradition popularly reveres Govindaraja as the elder brother of Venkateswara. This relationship is part of the devotional identity of the region and is not a claim about ordinary historical kinship.'},
{heading:'Ramanuja in local memory',body:'Temple tradition remembers Ramanujacharya as the teacher who established the shrine and gave shape to the settlement around it. The account expresses the place of acharya guidance in Sri Vaishnava worship: devotion is supported by disciplined practice, community and the transmission of knowledge.'},
{heading:'Anantashayana as a sacred image',body:'The reclining Lord is contemplated as the one who remains steady while the worlds arise and dissolve. Adisesha represents the cosmic support on which Vishnu rests. In devotional contemplation, the image invites the seeker to look beyond restless change towards the sustaining reality that underlies it.'}
],
significance:'Govindaraja Swamy Temple anchors the sacred identity of Tirupati town and complements the hill shrine of Venkateswara. Its history brings together acharya tradition, temple-centred urban life and the theology of Vishnu as the sustainer. The reclining form offers a contemplative reminder of steadiness beneath the movement of the world.',
sources:[['Tirupati District — Religious Tourism',S.district],['TTD — History of Tirupati',S.historyBook],['Incredible India — Govindaraja Swamy Temple',S.govinda]]
},
'kalyana-venkateswara':{
title:'Sri Kalyana Venkateswara Swamy Temple',shortAddress:'Srinivasa Mangapuram, near Tirupati, Andhra Pradesh',location:'Sri Kalyana Venkateswara Swamy Temple, Srinivasa Mangapuram, approximately 12 km west of Tirupati, Tirupati district, Andhra Pradesh, India.',
deity:'Lord Kalyana Venkateswara Swamy — the auspicious form of Lord Venkateswara associated with the divine marriage.',image:'https://upload.wikimedia.org/wikipedia/commons/f/f5/Kalyana_Venkateshwara_Swamy_Temple_View.jpg',imageCredit:'Photograph: Ramya Srivastav · Wikimedia Commons · CC BY-SA 4.0',imageLicense:'https://commons.wikimedia.org/wiki/File:Kalyana_Venkateshwara_Swamy_Temple_View.jpg',
history:[
{heading:'An ancient shrine with a documented revival',body:'The temple at Srinivasa Mangapuram is recognised as an ancient shrine and is protected as a monument by the Archaeological Survey of India. TTD records that it has maintained the temple since 1967 and that regular utsavams and rituals under its administration began in 1981. These modern administrative dates should be distinguished from the older sacred history of the site.'},
{heading:'The 1510 inscription',body:'TTD reports an inscription dated 22 March 1510 on the right door-jamb of the temple entrance. It records the renovation and restoration of worship (jeernoddharana) associated with Chinna Tirumalacharyulu, grandson of the saint-poet Tallapaka Annamacharya. This inscription provides a firm historical reference for the shrine’s restoration in the Vijayanagara period.'},
{heading:'A period of neglect and renewed worship',body:'TTD’s account records that the shrine had fallen into a dilapidated condition. In 1940, an archaka named Sundararajan is said to have revived daily worship after reporting a dream in which the Lord directed him to restore the temple. The dream belongs to devotional memory; the renewed worship from 1940 is part of its more recent history.'},
{heading:'The temple today',body:'The shrine is maintained by TTD and is an important part of the pilgrimage circuit around Tirupati. Its architecture, inscriptional record and continuing rituals connect the Tallapaka family’s legacy with the living worship tradition.'}
],
sthalaPurana:[
{heading:'The divine couple after the wedding',body:'According to local sthala tradition, after the marriage of Srinivasa and Padmavati, the divine couple stayed for a period in the region near the ashram of Sage Agastya, before the Lord proceeded to Tirumala. Srinivasa Mangapuram is identified with this sacred episode.'},
{heading:'The meaning of Kalyana Venkateswara',body:'The name Kalyana Venkateswara recalls the Lord in the auspicious state following the divine marriage. Devotees approach the shrine with prayers connected with marriage and family harmony. These are devotional associations, not guaranteed outcomes.'},
{heading:'A sacred geography of relationship',body:'The temple forms part of a wider sacred landscape that includes Narayanavanam, Tiruchanur and Tirumala. The pilgrimage narrative links the marriage of the Divine Couple with the Lord’s residence on the hill, turning the surrounding region into a sequence of places remembered through the story.'}
],
significance:'The shrine is especially associated with the divine marriage of Venkateswara and Padmavati and is visited by devotees praying for harmony in family life. Its deeper teaching can be approached through the ideal of kalyana: a relationship grounded in commitment, mutual regard and dharma rather than desire alone.',
sources:[['TTD — Temples at Tirumala / Kalyana Venkateswara',S.kalyana],['TTD News — Inscription and restoration',S.kalyanaNews]]
},
'prasanna-venkateswara':{
title:'Sri Prasanna Venkateswara Swamy Temple',shortAddress:'Appalayagunta, Tirupati district, Andhra Pradesh',location:'Sri Prasanna Venkateswara Swamy Temple, Appalayagunta, near Puttur, Tirupati district, Andhra Pradesh, India; approximately 16 km from Tirupati.',
deity:'Lord Prasanna Venkateswara — the gracious form of Venkateswara shown in Abhaya Hasta, the gesture of reassurance.',image:'https://upload.wikimedia.org/wikipedia/commons/3/30/Appalayagunta_Tirupathi_2024.jpg',imageCredit:'Photograph: Muralikrishna m · Wikimedia Commons · CC0 1.0',imageLicense:'https://commons.wikimedia.org/wiki/File:Appalayagunta_Tirupathi_2024.jpg',
history:[
{heading:'A temple with a thirteenth-century record',body:'TTD’s temple account identifies the shrine as having been constructed in 1232 CE by Venkata Perumalaraju Brahmadeva Maharaj of Karvetinagaram. This dated construction reference is more useful historically than repeating broad claims of an unspecified age.'},
{heading:'Patronage and temple complex',body:'The temple’s development is associated with the rulers of Karvetinagaram. The complex includes shrines for Goddess Padmavati and Andal (Goda Devi), while a shrine to Anjaneya stands outside. TTD records that the temple was brought under its administration in 1988 and that worship follows the Vaikhanasa Agama tradition.'},
{heading:'Ritual life',body:'Annual Brahmotsavams are observed in Jyestha, along with festivals including Radha Saptami, Ugadi, Pavitrotsavams and Vaikuntha Ekadashi. These observances show how the temple’s identity is sustained through recurring worship, not only through its architecture or founding date.'}
],
sthalaPurana:[
{heading:'The Lord’s visit to Appalayagunta',body:'According to the temple’s traditional account, after marrying Padmavati at Narayanavanam, Venkateswara travelled towards Tirumala to meet Vakula Mata. On the way, he visited the place where Siddheswara and other sages were engaged in penance. At their request, the Lord appeared in the gracious form now worshipped as Prasanna Venkateswara.'},
{heading:'Abhaya Hasta — the gesture of fearlessness',body:'The deity’s right hand is shown in Abhaya Hasta, the open-palm gesture that conveys protection and reassurance. The name Prasanna evokes graciousness and clarity. In spiritual reflection, the gesture can remind the devotee to meet difficulty with steadiness, while seeking refuge in what is wise and enduring.'},
{heading:'The sacred memory of the sages',body:'The narrative places the shrine within a landscape of tapas, or disciplined spiritual effort. The Lord’s appearance in response to the sages is understood as grace meeting sincere practice. This is a traditional devotional interpretation, not a historical report of an event that can be independently dated.'}
],
significance:'The Abhaya Hasta form gives this temple a distinctive devotional character. It is approached as a place to seek reassurance and the courage to face life responsibly. The image does not promise a life without difficulty; it points towards fearlessness rooted in trust, discernment and dharma.',
sources:[['TTD — Sri Prasanna Venkateswara Swamy Temple',S.prasanna],['TTD — Temples at Tirupati',S.tirupati]]
},
'kapileswara':{
title:'Sri Kapileswara Swamy Temple',shortAddress:'Kapila Theertham, Tirupati, Andhra Pradesh',location:'Sri Kapileswara Swamy Temple, Kapila Theertham, at the foothills of the Seshachalam range, Tirupati, Tirupati district, Andhra Pradesh, India.',
deity:'Lord Shiva as Kapileswara — worshipped as a self-manifested (Svayambhu) Shiva Linga in the temple tradition.',image:'https://upload.wikimedia.org/wikipedia/commons/f/ff/Kapila_theertham.jpg',imageCredit:'Photograph: Srilakshmi1991 · Wikimedia Commons · CC BY 4.0',imageLicense:'https://commons.wikimedia.org/wiki/File:Kapila_theertham.jpg',
history:[
{heading:'A Shaiva shrine at the foot of the hills',body:'Kapileswara Swamy Temple stands where a mountain stream descends from the Seshachalam hills into the temple tank known as Kapila Theertham. The natural setting of rock face, waterfall, water body and shrine is central to the identity of this pilgrimage place. The Tirupati District administration identifies it as a prominent Shaiva temple and sacred water site.'},
{heading:'Inscriptions and patronage',body:'TTD’s published account records references to the greatness of Kapileswara in inscriptions associated with the Chola ruler Kulothunga and identifies the earliest inscriptions at the temple as belonging to the tenth century. The shrine received development and patronage across different periods, including Pallava and Vijayanagara rule and the later administration of the Tirumala Mahants.'},
{heading:'Theertham and continuing worship',body:'The sacred tank receives water from the hill stream and waterfall beside the shrine. The combination of temple and natural water source has shaped the site’s ritual identity. Kartika Purnima is especially associated with the belief that sacred waters converge at Kapila Theertham; this is a religious observance and belief, not a hydrological claim.'}
],
sthalaPurana:[
{heading:'Kapila Muni’s penance',body:'The temple tradition associates the shrine with Sage Kapila, who is said to have performed intense tapas here in worship of Lord Shiva. Pleased by his devotion, Shiva and Parvati appeared and blessed the sage. The deity came to be revered as Kapileswara, and the sacred water body as Kapila Theertham.'},
{heading:'The cave and sacred spring',body:'Local sacred accounts connect the rocky cleft or cave near the water with the sage’s presence and emergence. The waterfall and tank are therefore not treated merely as natural features; they are woven into the memory of the sage’s austerity and the Lord’s grace.'},
{heading:'Tapas and inner stillness',body:'Kapila’s story places disciplined inquiry and contemplation at the centre of the shrine’s meaning. In a philosophical reading, tapas is not simply physical hardship; it is the steady refinement of attention, desire and understanding. The story invites the seeker to turn outward ritual into inward discipline.'}
],
significance:'Kapileswara is a distinctive Shaiva centre within a region more widely known for Vaishnava pilgrimage. The shrine and its theertham bring together worship, the natural landscape and the memory of tapas. Its presence reminds the pilgrim that sincere spiritual inquiry is honoured in more than one form and tradition.',
sources:[['TTD — Kapileswara Swamy Temple history',S.tirupati],['Tirupati District — Kapileswara Swamy Temple',S.kapila]]
},
'srikalahasti':{
title:'Srikalahasti Temple',shortAddress:'Srikalahasti, Tirupati district, Andhra Pradesh',location:'Sri Kalahasteeswara Temple, Srikalahasti town, on the banks of the Swarnamukhi River, Tirupati district, Andhra Pradesh, India; approximately 36 km from Tirupati.',
deity:'Lord Shiva as Sri Kalahasteeswara — worshipped as the Vayu Linga, representing the element of air.',image:'https://upload.wikimedia.org/wikipedia/commons/d/da/SrikalahastiGaligopuram.jpg',imageCredit:'Photograph: Ravichandra · Wikimedia Commons · CC BY-SA 3.0',imageLicense:'https://commons.wikimedia.org/wiki/File:SrikalahastiGaligopuram.jpg',
history:[
{heading:'An ancient Shaiva centre',body:'Srikalahasti is an important Shaiva pilgrimage centre of Andhra Pradesh and is traditionally counted among the Pancha Bhoota Sthalams. Government of India tourism material describes an early inner shrine and later phases of construction, while the visible complex reflects several centuries of additions and renovation.'},
{heading:'Chola contributions',body:'The main temple structure and its development are associated with Chola patronage. The eleventh-century Chola period is especially important in the temple’s architectural history, and inscriptions and sculptural features preserve traces of royal support and religious life.'},
{heading:'Vijayanagara period and the great gopuram',body:'The temple received further patronage during the Vijayanagara period. The monumental Rajagopuram is associated with the sixteenth century and the reign of Krishnadevaraya. Its later structural history includes collapse and reconstruction, so the present appearance should not be assumed to be wholly medieval.'},
{heading:'A living centre of worship',body:'The temple continues to be known for its Vayu Linga worship and Rahu-Ketu ritual tradition. The sanctum’s lamp is popularly associated with the subtle movement of air, though such devotional descriptions should not be confused with a scientific measurement of the element.'}
],
sthalaPurana:[
{heading:'The devotion of Sri, Kala and Hasti',body:'The best-known sthala narrative tells of three devotees: a spider (Sri), a serpent (Kala) and an elephant (Hasti), each worshipping Shiva in its own way. Their devotion leads to conflict because their offerings differ, but the Lord recognises the sincerity behind each act and grants liberation. The name Srikalahasti is traditionally explained through these three names.'},
{heading:'Kannappa Nayanar',body:'Another central tradition is the story of Kannappa, the hunter whose devotion to Shiva transcended formal ritual knowledge. When he sees the Lord’s eye bleeding, he offers his own eye; when the second eye is threatened, Shiva intervenes and accepts his devotion. Shaiva bhakti literature celebrates this as wholehearted love that is not measured by social position or ritual learning.'},
{heading:'Vayu Linga and the five elements',body:'Srikalahasti is revered as the Vayu Sthala among the Pancha Bhoota temples, where Shiva is worshipped in association with air. The five-element framework is a traditional way of contemplating the material world and the body. Here, air can be reflected upon through breath, movement and the life that animates the body; this is philosophical reflection, not a claim that the temple physically contains or measures a cosmic element.'}
],
significance:'Srikalahasti brings together the theology of Shiva as the five-element reality and the bhakti ideal that sincerity matters more than outward status. The stories of the spider, serpent, elephant and Kannappa invite reflection on the many forms devotion can take. Its Vayu association offers a natural point for contemplation of breath, life and the subtle presence that sustains movement.',
sources:[['Incredible India — Srikalahasti Temple',S.srikalahasti],['Tirupati District — Religious Tourism',S.district]]
},
'varasiddhi-vinayaka':{
title:'Sri Varasidhi Vinayaka Swamy Temple',shortAddress:'Kanipakam, Chittoor district, Andhra Pradesh',location:'Sri Varasiddhi Vinayaka Swamy Temple, Kanipakam village, Irala Mandal, Chittoor district, Andhra Pradesh, India; about 11 km from Chittoor and 68 km from Tirupati.',
deity:'Lord Ganesha as Varasiddhi Vinayaka — the form worshipped as the giver of auspicious fulfilment and remover of obstacles.',image:'https://upload.wikimedia.org/wikipedia/commons/0/00/Sri_Varasidhi_Vinayaka_Temple%2C_Kanipakam%2C_Andhra_Pradesh.jpg',imageCredit:'Photograph: K.Venkataramana · Wikimedia Commons · CC0 1.0',imageLicense:'https://commons.wikimedia.org/wiki/File:Sri_Varasidhi_Vinayaka_Temple,_Kanipakam,_Andhra_Pradesh.jpg',
history:[
{heading:'An eleventh-century Chola foundation',body:'The Government of India’s Incredible India portal records that the original temple was constructed in the early eleventh century CE by the Chola emperor Kulottunga Chola I. It also records later expansion under Vijayanagara patronage in 1336 CE. These dates give the shrine a clearer historical frame than the much older chronology found in its sacred origin story.'},
{heading:'The sanctum and the water-filled well',body:'The defining feature of the temple is the image of Vinayaka worshipped within a well that remains filled with water. The deity is revered as Swayambhu, or self-manifested, in the temple tradition. The shrine’s architecture and facilities have expanded over time, while the well and image remain central to its identity.'},
{heading:'A major regional pilgrimage',body:'The temple is located near Chittoor and forms part of the pilgrimage circuit around Tirupati. Its annual Brahmotsavam, beginning around Vinayaka Chavithi, is a major festival in the local religious calendar. The temple is an important public centre of Ganesha worship.'}
],
sthalaPurana:[
{heading:'The three brothers and the well',body:'The traditional account tells of three brothers who were blind, deaf and mute. While digging a well to irrigate their field, their tool struck a hard object. When they continued digging, blood is said to have emerged from the ground, and the brothers’ disabilities were healed. The villagers gathered and discovered an image of Ganesha in the well.'},
{heading:'The self-manifested image',body:'The story continues that the villagers tried to uncover the full base of the image but could not reach its end. Water filled the well, and the deity remained there. Devotees understand this as the Lord’s self-manifestation and as the reason the sanctum preserves the unusual relationship between the image and the water.'},
{heading:'The belief that the image grows',body:'A local belief holds that the image has gradually increased in size; devotees sometimes point to an old silver covering that is said no longer to fit. This is a reported devotional belief, not a conclusion established by archaeological measurement. TATTVA records it as living tradition without presenting it as verified fact.'}
],
significance:'Vinayaka is approached at the beginning of undertakings as the one who helps remove obstacles and makes discernment possible. At Kanipakam, the story of the brothers gives the shrine a particular association with healing and restored capacity. Its deeper spiritual invitation is to begin with humility, seek clarity before action and recognise that wisdom must guide strength.',
sources:[['Incredible India — Kanipakam Vinayaka Temple',S.kanipakamIndia],['Chittoor District — Kanipakam',S.kanipakam]]
}
}};
})(window);