/**
 * Mock real-time lightning and flood alerts around Bhopal, Madhya Pradesh.
 * Includes required schema fields plus polygon coordinates for flood zones
 * and bilingual (en / hi) content for instant language switching.
 */

export const USER_DEFAULT_LOCATION = {
  latitude: 23.2599,
  longitude: 77.4126,
  city: {
    en: 'Bhopal, Madhya Pradesh',
    hi: 'भोपाल, मध्य प्रदेश',
  },
  zone: {
    en: 'TT Nagar / New Market Sector',
    hi: 'टी.टी. नगर / न्यू मार्केट क्षेत्र',
  },
};

// Relative timestamps keep the live demo fresh whenever presented
const now = Date.now();
const minsAgo = (m) => new Date(now - m * 60 * 1000).toISOString();
const minsFromNow = (m) => new Date(now + m * 60 * 1000).toISOString();

export const MOCK_ALERTS = [
  {
    id: 'ALT-BPL-101',
    alertType: 'lightning',
    severity: 'RED',
    latitude: 23.2512,
    longitude: 77.4021,
    radius: 1800,
    startTime: minsAgo(8),
    expiryTime: minsFromNow(52),
    status: 'active',
    source: {
      en: 'IMD Bhopal & MP SDMA',
      hi: 'भारत मौसम विज्ञान विभाग (IMD) भोपाल एवं म.प्र. एसडीएमए',
    },
    title: {
      en: 'Severe Cloud-to-Ground Lightning Cluster',
      hi: 'भीषण बादल-से-ज़मीन आकाशीय बिजली चेतावनी',
    },
    affectedArea: {
      en: 'Upper Lake (Bhojtal), Shyamla Hills & TT Nagar',
      hi: 'बड़ा तालाब (भोजताल), श्यामला हिल्स और टी.टी. नगर',
    },
    description: {
      en: 'High-density thunderstorm cells producing frequent cloud-to-ground lightning strikes (18+ strikes/min) tracked moving northeast across Upper Lake.',
      hi: 'बड़े तालाब के ऊपर उत्तर-पूर्व की ओर बढ़ते हुए घने गरज-चमक वाले बादलों से लगातार बिजली गिरने (18+ बार/मिनट) की घटनाएं दर्ज की गई हैं।',
    },
    action: {
      en: 'Move indoors immediately. Stay away from open water, metal poles, and windows.',
      hi: 'तुरंत पक्के भवन के अंदर जाएं। खुले पानी, धातु के खंभों और खिड़कियों से दूर रहें।',
    },
    checklist: {
      en: [
        'Enter an enclosed building or hard-topped metal vehicle immediately.',
        'Unplug non-essential electronics and avoid corded landline phones.',
        'Keep clear of Upper Lake shoreline, boat jetties, and tall trees.',
        'Wait 30 minutes after the last thunderclap before resuming outdoor activity.',
      ],
      hi: [
        'तुरंत किसी पक्के भवन या बंद धातु की छत वाले वाहन के अंदर जाएं।',
        'गैर-जरूरी बिजली उपकरणों के प्लग निकाल दें और लैंडलाइन फोन से बचें।',
        'बड़े तालाब के किनारे, बोट जेटी और ऊंचे पेड़ों से तुरंत दूर हटें।',
        'अंतिम गरज सुनाई देने के 30 मिनट बाद तक बाहर न निकलें।',
      ],
    },
  },
  {
    id: 'ALT-BPL-102',
    alertType: 'flood',
    severity: 'RED',
    latitude: 23.2285,
    longitude: 77.4384,
    radius: 2400,
    polygon: [
      [23.237, 77.425],
      [23.241, 77.448],
      [23.226, 77.456],
      [23.218, 77.436],
      [23.225, 77.421],
    ],
    startTime: minsAgo(22),
    expiryTime: minsFromNow(140),
    status: 'active',
    source: {
      en: 'Central Water Commission & BMC Control Room',
      hi: 'केंद्रीय जल आयोग एवं भोपाल नगर निगम नियंत्रण कक्ष',
    },
    title: {
      en: 'Flash Flood & Kaliasot Spillway Discharge Warning',
      hi: 'आकस्मिक बाढ़ एवं कलियासोत बांध जल निकासी चेतावनी',
    },
    affectedArea: {
      en: 'MP Nagar Zone II, Habibganj Underpass & Kolar Nallah',
      hi: 'एम.पी. नगर ज़ोन II, हबीबगंज अंडरपास और कोलार नाला क्षेत्र',
    },
    description: {
      en: 'Rapid urban runoff combined with controlled spillway release has pushed low-lying underpasses above danger mark (1.4m waterlogging reported).',
      hi: 'तेज शहरी जलभराव और नियंत्रित बांध जल निकासी के कारण निचले अंडरपास में जल स्तर खतरे के निशान (1.4 मीटर) से ऊपर पहुंच गया है।',
    },
    action: {
      en: 'Evacuate low-lying basements and avoid submerged underpasses.',
      hi: 'निचले बेसमेंट तुरंत खाली करें और जलमग्न अंडरपास से न गुजरें।',
    },
    checklist: {
      en: [
        'Do not drive or walk through flowing floodwater across underpasses.',
        'Move vehicles, important documents, and elders to upper floors.',
        'Switch off main electrical breakers if water approaches ground outlets.',
        'Follow BMC diversion signage toward Hoshangabad Road elevated corridor.',
      ],
      hi: [
        'जलमग्न अंडरपास या बहते पानी में वाहन न चलाएं और पैदल पार न करें।',
        'वाहन, जरूरी दस्तावेज और बुजुर्गों को ऊपरी मंजिल पर सुरक्षित पहुंचाएं।',
        'यदि पानी बिजली के सॉकेट तक पहुंचे तो मुख्य बिजली स्विच बंद कर दें।',
        'नगर निगम के डायवर्जन संकेतों का पालन कर ऊंचे मार्ग का उपयोग करें।',
      ],
    },
  },
  {
    id: 'ALT-BPL-103',
    alertType: 'lightning',
    severity: 'ORANGE',
    latitude: 23.2846,
    longitude: 77.3812,
    radius: 2600,
    startTime: minsAgo(19),
    expiryTime: minsFromNow(85),
    status: 'active',
    source: {
      en: 'IMD Nowcast Bulletin #42',
      hi: 'IMD नाउकास्ट बुलेटिन #42',
    },
    title: {
      en: 'Approaching Squall Line with Lightning Risk',
      hi: 'आंधी-तूफान और बिजली गिरने का उच्च जोखिम',
    },
    affectedArea: {
      en: 'Bairagarh, Lalghati & Airport Road Corridor',
      hi: 'बैरागढ़, लालघाटी और एयरपोर्ट रोड कॉरिडोर',
    },
    description: {
      en: 'Convective storm cells with gusts up to 55 km/h and moderate-to-high cloud-to-ground lightning probability within the next 45 minutes.',
      hi: 'अगले 45 मिनट में 55 किमी/घंटा की तेज हवाओं के साथ गरज-चमक और बिजली गिरने की उच्च संभावना है।',
    },
    action: {
      en: 'Suspend outdoor sports, rooftop work, and open-field travel.',
      hi: 'बाहरी खेल, छत के काम और खुले मैदान की यात्रा तुरंत रोक दें।',
    },
    checklist: {
      en: [
        'Secure loose rooftop items and move indoors before thunder intensifies.',
        'If commuting on two-wheelers, seek shelter inside a concrete structure.',
        'Keep phones charged above 50% in case of localized power interruptions.',
      ],
      hi: [
        'छत पर रखे ढीले सामान सुरक्षित करें और गरज बढ़ने से पहले अंदर आ जाएं।',
        'दोपहिया वाहन से यात्रा कर रहे हों तो किसी पक्के भवन में शरण लें।',
        'बिजली कटौती की स्थिति के लिए मोबाइल फोन को 50% से अधिक चार्ज रखें।',
      ],
    },
  },
  {
    id: 'ALT-BPL-104',
    alertType: 'flood',
    severity: 'ORANGE',
    latitude: 23.2435,
    longitude: 77.3728,
    radius: 2100,
    polygon: [
      [23.252, 77.362],
      [23.256, 77.383],
      [23.241, 77.389],
      [23.232, 77.375],
      [23.238, 77.361],
    ],
    startTime: minsAgo(35),
    expiryTime: minsFromNow(165),
    status: 'active',
    source: {
      en: 'MP Water Resources & District Collectorate',
      hi: 'म.प्र. जल संसाधन विभाग एवं जिला प्रशासन',
    },
    title: {
      en: 'Bhadbhada Weir Overflow & Backwater Surge',
      hi: 'भदभदा वियर ओवरफ्लो एवं जलस्तर वृद्धि चेतावनी',
    },
    affectedArea: {
      en: 'Bhadbhada Road, Van Vihar Perimeter & Nehru Nagar',
      hi: 'भदभदा रोड, वन विहार परिधि और नेहरू नगर',
    },
    description: {
      en: 'Four sluice gates at Bhadbhada Dam are open following catchment rainfall, raising downstream stream levels along Kaliasot feeder channels.',
      hi: 'कैचमेंट क्षेत्र में भारी वर्षा के बाद भदभदा बांध के चार गेट खोले गए हैं, जिससे निचले नालों का जलस्तर तेजी से बढ़ रहा है।',
    },
    action: {
      en: 'Keep 200m clear of spillway banks and prepare emergency go-bag.',
      hi: 'जल निकासी किनारों से 200 मीटर दूर रहें और आपातकालीन किट तैयार रखें।',
    },
    checklist: {
      en: [
        'Avoid photography or gathering near Bhadbhada overflow gates.',
        'Pack medications, drinking water, flashlight, and ID cards.',
        'Monitor updates for any upgrade from Orange to Red alert.',
      ],
      hi: [
        'भदभदा ओवरफ्लो गेट के पास भीड़ न लगाएं और फोटो लेने से बचें।',
        'दवाइयां, पीने का पानी, टॉर्च और पहचान पत्र तैयार रखें।',
        'ऑरेंज से रेड अलर्ट में बदलाव के लिए लगातार अपडेट देखते रहें।',
      ],
    },
  },
  {
    id: 'ALT-BPL-105',
    alertType: 'lightning',
    severity: 'YELLOW',
    latitude: 23.1995,
    longitude: 77.4562,
    radius: 3000,
    startTime: minsAgo(41),
    expiryTime: minsFromNow(110),
    status: 'active',
    source: {
      en: 'IMD Lightning Network (DAMINI Sync)',
      hi: 'IMD तड़ित नेटवर्क (दामिनी सिंक)',
    },
    title: {
      en: 'Developing Cumulonimbus & Distant Lightning',
      hi: 'गरज वाले बादल और दूरस्थ बिजली की गतिविधि',
    },
    affectedArea: {
      en: 'Misrod, Bagh Mughaliya & Mandideep Highway',
      hi: 'मिसरोद, बाग मुगलिया और मंडीदीप हाईवे',
    },
    description: {
      en: 'Isolated atmospheric electrical activity detected 8–12 km south of city center. Conditions may intensify over the next hour.',
      hi: 'शहर के दक्षिण में 8-12 किमी दूर बिजली चमकने की प्रारंभिक गतिविधि देखी गई है। अगले एक घंटे में तीव्रता बढ़ सकती है।',
    },
    action: {
      en: 'Stay alert, monitor sky conditions, and plan indoor shelter nearby.',
      hi: 'सतर्क रहें, मौसम पर नजर रखें और नजदीकी सुरक्षित आश्रय चिन्हित करें।',
    },
    checklist: {
      en: [
        'Apply the 30-30 rule: if thunder follows lightning within 30s, go indoors.',
        'Postpone agricultural fieldwork and open-terrace maintenance.',
        'Enable SATARK push alerts for instant escalation warnings.',
      ],
      hi: [
        '30-30 नियम अपनाएं: बिजली चमकने के 30 सेकंड के भीतर गरज सुनाई दे तो अंदर जाएं।',
        'खेतों या खुली छत का कार्य फिलहाल स्थगित करें।',
        'तत्काल चेतावनी के लिए सतर्क पुश नोटिफिकेशन चालू रखें।',
      ],
    },
  },
  {
    id: 'ALT-BPL-106',
    alertType: 'flood',
    severity: 'YELLOW',
    latitude: 23.2682,
    longitude: 77.4621,
    radius: 2200,
    polygon: [
      [23.276, 77.451],
      [23.279, 77.472],
      [23.265, 77.477],
      [23.258, 77.461],
      [23.264, 77.448],
    ],
    startTime: minsAgo(55),
    expiryTime: minsFromNow(190),
    status: 'active',
    source: {
      en: 'Bhopal Smart City Drainage Telemetry',
      hi: 'भोपाल स्मार्ट सिटी ड्रेनेज टेलीमेट्री',
    },
    title: {
      en: 'Localized Waterlogging & Slow Drainage Advisory',
      hi: 'स्थानीय जलभराव और धीमी जल निकासी सलाह',
    },
    affectedArea: {
      en: 'Govindpura Industrial Area, BHEL & Ayodhya Bypass',
      hi: 'गोविंदपुरा औद्योगिक क्षेत्र, बीएचईएल और अयोध्या बायपास',
    },
    description: {
      en: 'Stormwater drains are operating at 78% capacity. Minor pooling expected at low intersections during continuous rain spells.',
      hi: 'वर्षा जल नालियां 78% क्षमता पर बह रही हैं। लगातार बारिश के दौरान निचले चौराहों पर पानी भरने की संभावना है।',
    },
    action: {
      en: 'Allow extra commute time and avoid parking in recessed lanes.',
      hi: 'यात्रा के लिए अतिरिक्त समय रखें और निचली गलियों में वाहन पार्क न करें।',
    },
    checklist: {
      en: [
        'Check municipal traffic advisories before crossing industrial underpasses.',
        'Do not lift manhole covers or walk near open storm drains.',
        'Keep emergency numbers (112 / 1078) accessible.',
      ],
      hi: [
        'औद्योगिक अंडरपास पार करने से पहले ट्रैफिक सलाह अवश्य देखें।',
        'मैनहोल के ढक्कन न खोलें और खुले नालों के पास न जाएं।',
        'आपातकालीन नंबर (112 / 1078) अपने पास सुरक्षित रखें।',
      ],
    },
  },
];

export const DEMO_SIMULATED_ALERT = {
  id: 'ALT-DEMO-999',
  alertType: 'lightning',
  severity: 'RED',
  latitude: 23.2599,
  longitude: 77.4126,
  radius: 1000,
  startTime: new Date().toISOString(),
  expiryTime: minsFromNow(45),
  status: 'active',
  source: {
    en: 'SATARK Live Simulation (NDMA / IMD Protocol)',
    hi: 'सतर्क लाइव सिमुलेशन (NDMA / IMD प्रोटोकॉल)',
  },
  title: {
    en: 'Severe Lightning Activity Detected Nearby',
    hi: 'नजदीक में गंभीर आकाशीय बिजली की गतिविधि दर्ज',
  },
  affectedArea: {
    en: 'Affected Area (Within 500m of Your Location)',
    hi: 'प्रभावित क्षेत्र (आपके स्थान के 500 मीटर के भीतर)',
  },
  description: {
    en: 'Severe lightning activity detected nearby. Immediate indoor shelter is required to prevent strike injury.',
    hi: 'आपके नजदीक गंभीर आकाशीय बिजली की गतिविधि का पता चला है। सुरक्षा के लिए तुरंत पक्के भवन के अंदर शरण लें।',
  },
  action: {
    en: 'Move indoors immediately.',
    hi: 'तुरंत घर या पक्के भवन के अंदर जाएं।',
  },
  checklist: {
    en: [
      'Move indoors immediately into a grounded permanent structure.',
      'Stay away from windows, metal plumbing, and electrical sockets.',
      'Do not shelter under isolated trees or open tin sheds.',
    ],
    hi: [
      'तुरंत किसी पक्के और सुरक्षित भवन के अंदर जाएं।',
      'खिड़कियों, धातु के पाइप और बिजली के सॉकेट से दूर रहें।',
      'अकेले पेड़ या खुले टिन शेड के नीचे शरण न लें।',
    ],
  },
};
