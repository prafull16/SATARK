/**
 * Bilingual mock Q&A knowledge base for SATARK Sahayak.
 * Each entry provides a formal heading, numbered safety steps,
 * verified Official Guideline primary box, and separated AI-assisted explanation.
 */

export const CHAT_SUGGESTIONS = [
  {
    id: 'sug-1',
    en: 'What should I do during lightning?',
    hi: 'बिजली चमकते समय मुझे क्या करना चाहिए?',
  },
  {
    id: 'sug-2',
    en: 'Is it safe to drive through floodwater?',
    hi: 'क्या बाढ़ के पानी में गाड़ी चलाना सुरक्षित है?',
  },
  {
    id: 'sug-3',
    en: 'What if I am stuck outdoors with no shelter?',
    hi: 'यदि मैं बिना आश्रय के बाहर फंस जाऊं तो क्या करूं?',
  },
  {
    id: 'sug-4',
    en: 'How does SATARK verify active alerts?',
    hi: 'सतर्क सक्रिय अलर्ट की पुष्टि कैसे करता है?',
  },
  {
    id: 'sug-5',
    en: 'Can I touch someone struck by lightning?',
    hi: 'क्या बिजली से घायल व्यक्ति को छूना सुरक्षित है?',
  },
  {
    id: 'sug-6',
    en: 'What items belong in an emergency go-bag?',
    hi: 'आपातकालीन इमरजेंसी बैग में क्या रखना चाहिए?',
  },
];

export const CHAT_QA_PAIRS = [
  {
    id: 'qa-lightning-during',
    keywords: ['lightning', 'thunder', 'bijli', 'बिजली', 'तड़ित', 'shelter', 'indoors', 'कड़क'],
    question: {
      en: 'What should I do during lightning?',
      hi: 'बिजली चमकते समय मुझे क्या करना चाहिए?',
    },
    heading: {
      en: 'Immediate Lightning Shelter Protocol',
      hi: 'आकाशीय बिजली के दौरान तत्काल सुरक्षा नियम',
    },
    steps: {
      en: [
        'Enter an enclosed concrete/brick building or a hard-topped metal vehicle with windows closed.',
        'Stay away from windows, doors, water taps, plumbing pipes, and wired electronics.',
        'Wait at least 30 minutes after the last sound of thunder before going back outside.',
      ],
      hi: [
        'तुरंत किसी पूर्णतः बंद पक्के भवन या बंद खिड़कियों वाले धातु की छत वाले वाहन के अंदर जाएं।',
        'खिड़कियों, दरवाजों, पानी के नल, पाइपलाइन और तार वाले बिजली उपकरणों से दूर रहें।',
        'अंतिम गरज सुनाई देने के कम से कम 30 मिनट बाद तक बाहर न निकलें।',
      ],
    },
    officialGuideline: {
      source: {
        en: 'NDMA Lightning Safety Protocol (Sec. 2.1)',
        hi: 'NDMA तड़ित सुरक्षा प्रोटोकॉल (अनुभाग 2.1)',
      },
      text: {
        en: 'Move immediately into an enclosed concrete building or hard-topped metal vehicle. Do not take shelter under isolated trees or open tin sheds.',
        hi: 'तुरंत किसी बंद पक्के भवन या धातु की छत वाले वाहन के अंदर जाएं। अकेले पेड़ों या खुले टिन शेड के नीचे शरण न लें।',
      },
    },
    aiExplanation: {
      en: 'Lightning seeks the path of least resistance—tall objects, metal water pipes, and electrical wiring can conduct dangerous surge currents indoors.',
      hi: 'आकाशीय बिजली सबसे आसान मार्ग से जमीन तक जाती है—ऊंचे पेड़, पानी के पाइप और बिजली की तारें करंट को घर के अंदर ला सकती हैं।',
    },
  },
  {
    id: 'qa-flood-driving',
    keywords: ['drive', 'car', 'vehicle', 'floodwater', 'underpass', 'गाड़ी', 'वाहन', 'बाढ़', 'पानी'],
    question: {
      en: 'Is it safe to drive through floodwater?',
      hi: 'क्या बाढ़ के पानी में गाड़ी चलाना सुरक्षित है?',
    },
    heading: {
      en: 'Floodwater Travel & Underpass Advisory',
      hi: 'बाढ़ के पानी में वाहन संचालन संबंधी निर्देश',
    },
    steps: {
      en: [
        'Stop immediately before entering any submerged road or waterlogged underpass.',
        'Never attempt to gauge depth visually—turn around and use an elevated alternate route.',
        'If your vehicle stalls in rising water, abandon it at once and move to higher ground.',
      ],
      hi: [
        'किसी भी डूबी हुई सड़क या जलमग्न अंडरपास में प्रवेश करने से पहले ही रुक जाएं।',
        'अंदाज़े से गहराई न मापें—तुरंत मुड़ जाएं और किसी ऊंचे वैकल्पिक मार्ग का उपयोग करें।',
        'यदि बढ़ते पानी में वाहन बंद हो जाए, तो तुरंत वाहन छोड़कर ऊंचे सुरक्षित स्थान पर जाएं।',
      ],
    },
    officialGuideline: {
      source: {
        en: 'NDMA Urban Flood Guidelines (Sec. 4.3)',
        hi: 'NDMA शहरी बाढ़ दिशानिर्देश (अनुभाग 4.3)',
      },
      text: {
        en: 'Never drive, ride, or walk through moving or standing floodwater of unknown depth. Turn around and take an elevated alternate route immediately.',
        hi: 'अज्ञात गहराई वाले बहते या ठहरे हुए बाढ़ के पानी में कभी वाहन न चलाएं और न पैदल चलें। तुरंत मुड़ जाएं और किसी ऊंचे वैकल्पिक मार्ग का उपयोग करें।',
      },
    },
    aiExplanation: {
      en: 'Just 30 cm of moving water can float a car off the road, and murky floodwater often conceals washed-out pavement or open storm manholes.',
      hi: 'मात्र 30 सेमी गहरा बहता पानी कार को बहा सकता है, और गंदे पानी में धंसी सड़क या खुले मैनहोल दिखाई नहीं देते।',
    },
  },
  {
    id: 'qa-outdoors-stuck',
    keywords: ['outdoors', 'outside', 'field', 'tree', 'crouch', 'बाहर', 'मैदान', 'पेड़', 'खुले'],
    question: {
      en: 'What if I am stuck outdoors with no shelter?',
      hi: 'यदि मैं बिना आश्रय के बाहर फंस जाऊं तो क्या करूं?',
    },
    heading: {
      en: 'Emergency Outdoor Lightning Position',
      hi: 'खुले स्थान पर फंसने की स्थिति में आपात सुरक्षा',
    },
    steps: {
      en: [
        'Move away from isolated tall trees, open water, hilltops, metal fences, and tractors.',
        'Head to low-lying ground away from tall objects.',
        'Crouch low on the balls of your feet with heels touching, head tucked, and ears covered—never lie flat.',
      ],
      hi: [
        'अकेले ऊंचे पेड़ों, खुले पानी, ऊंची जगह, धातु की बाड़ और ट्रैक्टर से दूर हटें।',
        'ऊंची वस्तुओं से दूर निचली जमीन की ओर जाएं।',
        'दोनों एड़ियां मिलाकर पंजों के बल नीचे झुकें, सिर नीचे करें और कान ढक लें—जमीन पर सीधे न लेटें।',
      ],
    },
    officialGuideline: {
      source: {
        en: 'IMD / NDMA Outdoor Lightning Advisory',
        hi: 'IMD / NDMA बाहरी तड़ित सलाह',
      },
      text: {
        en: 'Avoid high ground, open water, metal fences, and solitary trees. Crouch on the balls of your feet with heels touching if a strike feels imminent.',
        hi: 'ऊंची जगह, खुले पानी, धातु की बाड़ और अकेले पेड़ों से दूर रहें। बिजली गिरने का आभास होने पर पंजों के बल एड़ियां मिलाकर झुक जाएं।',
      },
    },
    aiExplanation: {
      en: 'Crouching with feet together minimizes ground-current voltage across your body compared to lying flat on wet soil.',
      hi: 'दोनों पैर मिलाकर झुकने से जमीन के माध्यम से शरीर में करंट फैलने का खतरा काफी कम हो जाता है।',
    },
  },
  {
    id: 'qa-how-satark-verifies',
    keywords: ['verify', 'alert', 'satark', 'source', 'accurate', 'पुष्टि', 'सतर्क', 'अलर्ट', 'स्रोत'],
    question: {
      en: 'How does SATARK verify active alerts?',
      hi: 'सतर्क सक्रिय अलर्ट की पुष्टि कैसे करता है?',
    },
    heading: {
      en: 'Alert Verification & Integrity Checks',
      hi: 'अलर्ट सत्यापन एवं विश्वसनीयता प्रक्रिया',
    },
    steps: {
      en: [
        'Every alert carries issuing authority attribution (IMD, CWC, NDMA, or MP SDMA).',
        'Payloads enforce geographic coordinates, radius/polygon bounds, and strict expiry timestamps.',
        'Deduplication keys prevent repeated identical notifications during active events.',
      ],
      hi: [
        'प्रत्येक अलर्ट में जारीकर्ता विभाग (IMD, CWC, NDMA या म.प्र. एसडीएमए) का नाम दर्ज होता है।',
        'अलर्ट में भौगोलिक निर्देशांक, क्षेत्र सीमा और समाप्ति समय (Expiry) की जांच की जाती है।',
        'डुप्लीकेट कुंजी के माध्यम से एक ही चेतावनी के बार-बार आने से बचाव होता है।',
      ],
    },
    officialGuideline: {
      source: {
        en: 'SATARK Alert Integrity Policy',
        hi: 'सतर्क अलर्ट विश्वसनीयता नीति',
      },
      text: {
        en: 'All active alerts are validated with geographic bounds, official issuing department metadata, and automatic expiry timestamps before reaching users.',
        hi: 'प्रत्येक सक्रिय अलर्ट को उपयोगकर्ता तक भेजने से पहले भौगोलिक सीमा, जारीकर्ता विभाग और स्वचालित समाप्ति समय के आधार पर सत्यापित किया जाता है।',
      },
    },
    aiExplanation: {
      en: 'In the assistant too, verified guidelines are always fetched before AI adds contextual explanation, minimizing misinformation.',
      hi: 'चैटबॉट में भी पहले सत्यापित निर्देश निकाले जाते हैं और उसके बाद ही AI सरल व्याख्या जोड़ता है।',
    },
  },
  {
    id: 'qa-first-aid-lightning',
    keywords: ['first aid', 'struck', 'victim', 'cpr', 'touch', 'घायल', 'प्राथमिक', 'उपचार', 'छूना'],
    question: {
      en: 'Can I touch someone struck by lightning?',
      hi: 'क्या बिजली से घायल व्यक्ति को छूना सुरक्षित है?',
    },
    heading: {
      en: 'Lightning Strike First Aid & CPR',
      hi: 'बिजली आघात प्राथमिक उपचार एवं CPR',
    },
    steps: {
      en: [
        'Dial 112 or 108 immediately to request emergency medical rescue.',
        'It is completely safe to touch the victim—they carry no residual electrical charge.',
        'Move the victim to a safe indoor spot if storms persist and start CPR if unresponsive and not breathing.',
      ],
      hi: [
        'आपातकालीन चिकित्सा सहायता के लिए तुरंत 112 या 108 पर कॉल करें।',
        'घायल व्यक्ति को छूना पूरी तरह सुरक्षित है—उनके शरीर में कोई करंट नहीं रहता।',
        'खतरा जारी हो तो उन्हें सुरक्षित अंदर ले जाएं और सांस न चलने पर तुरंत CPR शुरू करें।',
      ],
    },
    officialGuideline: {
      source: {
        en: 'NDMA Emergency Medical Response',
        hi: 'NDMA आपातकालीन चिकित्सा सहायता',
      },
      text: {
        en: 'Lightning victims do not carry an electrical charge and are safe to touch. Call 112/108 immediately and begin CPR if the victim is not breathing.',
        hi: 'बिजली गिरने से घायल व्यक्ति के शरीर में करंट नहीं रहता, इसलिए उन्हें छूना सुरक्षित है। तुरंत 112/108 पर कॉल करें और सांस न चलने पर CPR दें।',
      },
    },
    aiExplanation: {
      en: 'Lightning can temporarily stun heart rhythm or breathing, so immediate CPR during the first few minutes is critical until medical responders arrive.',
      hi: 'बिजली का झटका अस्थायी रूप से दिल या सांस रोक सकता है, इसलिए शुरुआती मिनटों में दिया गया CPR जीवन बचा सकता है।',
    },
  },
  {
    id: 'qa-flood-electricity',
    keywords: ['electricity', 'breaker', 'power', 'shock', 'wire', 'करंट', 'तार', 'स्विच', 'बिजली उपकरण'],
    question: {
      en: 'What should I do with home electricity when floodwater enters?',
      hi: 'घर में बाढ़ का पानी आने पर बिजली के संबंध में क्या सावधानी बरतें?',
    },
    heading: {
      en: 'Electrical Safety During Flooding',
      hi: 'बाढ़ के दौरान घरेलू विद्युत सुरक्षा',
    },
    steps: {
      en: [
        'Turn off the main electrical breaker only if the area around the panel is dry and safe.',
        'Never touch electrical switches, cords, or appliances while standing on wet floors or in water.',
        'If water has already reached outlets or the breaker box, evacuate upward and contact authorities.',
      ],
      hi: [
        'यदि पैनल के आसपास का स्थान सूखा और सुरक्षित हो, तभी मुख्य बिजली ब्रेकर बंद करें।',
        'गीले फर्श या पानी में खड़े होकर कभी स्विच, तार या बिजली उपकरण न छुएं।',
        'यदि पानी सॉकेट या पैनल तक पहुंच चुका हो, तो ऊपरी मंजिल पर जाएं और प्रशासन को सूचित करें।',
      ],
    },
    officialGuideline: {
      source: {
        en: 'NDMA Flood Electrical Safety Directive',
        hi: 'NDMA बाढ़ विद्युत सुरक्षा निर्देश',
      },
      text: {
        en: 'Switch off the main supply before water reaches ground outlets if safe to do so. Wait for qualified inspection before restoring power after floods.',
        hi: 'सुरक्षित होने पर पानी सॉकेट तक पहुंचने से पहले मुख्य बिजली आपूर्ति बंद करें। बाढ़ के बाद योग्य जांच के बिना बिजली चालू न करें।',
      },
    },
    aiExplanation: {
      en: 'Floodwater conducts electricity easily across wet walls and metal conduits, creating invisible electrocution hazards.',
      hi: 'बाढ़ का पानी गीली दीवारों और धातु के पाइपों के जरिए करंट फैला सकता है, जिससे गंभीर खतरा होता है।',
    },
  },
  {
    id: 'qa-flood-water-safety',
    keywords: ['drink', 'boil', 'drinking water', 'contaminated', 'food', 'पीने', 'उबाल', 'दूषित', 'भोजन'],
    question: {
      en: 'Is tap water safe to drink after a flood?',
      hi: 'बाढ़ के बाद नल का पानी पीना सुरक्षित है क्या?',
    },
    heading: {
      en: 'Post-Flood Drinking Water & Food Safety',
      hi: 'बाढ़ के बाद पेयजल एवं भोजन सुरक्षा',
    },
    steps: {
      en: [
        'Assume municipal tap water may be contaminated until authorities issue an official all-clear.',
        'Boil drinking water vigorously for at least 1 minute or use sealed bottled / chlorinated water.',
        'Discard any unpackaged food that came in contact with floodwater.',
      ],
      hi: [
        'जब तक प्रशासन सुरक्षित घोषित न करे, नल के पानी को संभावित रूप से दूषित मानें।',
        'पीने के पानी को कम से कम 1 मिनट तक अच्छी तरह उबालें या सीलबंद बोतल/क्लोरीनयुक्त पानी उपयोग करें।',
        'बाढ़ के पानी के संपर्क में आया खुला भोजन तुरंत फेंक दें।',
      ],
    },
    officialGuideline: {
      source: {
        en: 'MoHFW & NDMA Post-Flood Sanitation Guidelines',
        hi: 'स्वास्थ्य मंत्रालय एवं NDMA बाढ़ोत्तर स्वच्छता दिशानिर्देश',
      },
      text: {
        en: 'Drink only boiled, chlorinated, or sealed bottled water after flooding until local water supply is officially cleared.',
        hi: 'बाढ़ के बाद जब तक स्थानीय जल आपूर्ति सुरक्षित घोषित न हो, केवल उबला, क्लोरीनयुक्त या सीलबंद पानी ही पिएं।',
      },
    },
    aiExplanation: {
      en: 'Stormwater runoff frequently mixes sewage into damaged pipes and wells, increasing risk of waterborne illness.',
      hi: 'बाढ़ का पानी क्षतिग्रस्त पाइपों और कुओं में सीवेज मिला सकता है, जिससे जलजनित रोग फैल सकते हैं।',
    },
  },
  {
    id: 'qa-emergency-kit',
    keywords: ['kit', 'pack', 'bag', 'prepare', 'items', 'documents', 'किट', 'सामान', 'तैयारी', 'दस्तावेज'],
    question: {
      en: 'What items belong in an emergency go-bag?',
      hi: 'आपातकालीन इमरजेंसी बैग में क्या रखना चाहिए?',
    },
    heading: {
      en: 'Essential Household Emergency Go-Bag',
      hi: 'आवश्यक पारिवारिक आपातकालीन किट',
    },
    steps: {
      en: [
        'Pack 3 days of drinking water, dry food, regular prescriptions, and a basic first-aid kit.',
        'Include a flashlight, whistle, spare batteries, charged power bank, and emergency cash.',
        'Store identity cards and key documents inside sealed waterproof pouches near the exit.',
      ],
      hi: [
        '3 दिनों का पीने का पानी, सूखा भोजन, नियमित दवाइयां और प्राथमिक उपचार किट पैक करें।',
        'टॉर्च, सीटी, अतिरिक्त बैटरी, चार्ज पावर बैंक और कुछ नकदी साथ रखें।',
        'पहचान पत्र और जरूरी दस्तावेज वाटरप्रूफ थैली में सील कर मुख्य दरवाजे के पास रखें।',
      ],
    },
    officialGuideline: {
      source: {
        en: 'NDMA Household Preparedness Checklist',
        hi: 'NDMA पारिवारिक आपदा तैयारी सूची',
      },
      text: {
        en: 'Maintain a waterproof go-bag with water, dry rations, medicines, flashlight, whistle, power bank, and essential ID copies.',
        hi: 'पानी, सूखा राशन, दवाइयां, टॉर्च, सीटी, पावर बैंक और जरूरी पहचान पत्रों की प्रतियों वाला वाटरप्रूफ बैग तैयार रखें।',
      },
    },
    aiExplanation: {
      en: 'Keeping one ready bag near your doorway lets everyone evacuate in under two minutes during sudden night-time alerts.',
      hi: 'दरवाजे के पास तैयार बैग रखने से रात के समय अचानक अलर्ट आने पर परिवार दो मिनट में सुरक्षित निकल सकता है।',
    },
  },
  {
    id: 'qa-30-30-rule',
    keywords: ['30-30', 'rule', 'distance', 'how far', 'नियम', 'दूरी', 'कितनी दूर'],
    question: {
      en: 'What is the 30-30 lightning safety rule?',
      hi: 'बिजली सुरक्षा का 30-30 नियम क्या है?',
    },
    heading: {
      en: 'The 30-30 Lightning Safety Rule',
      hi: 'आकाशीय बिजली सुरक्षा का 30-30 नियम',
    },
    steps: {
      en: [
        'Count seconds between seeing lightning and hearing thunder.',
        'If the gap is 30 seconds or less (within ~10 km), move indoors immediately.',
        'Wait 30 full minutes after the final thunderclap before returning outdoors.',
      ],
      hi: [
        'बिजली चमकने और गरज सुनाई देने के बीच के सेकंड गिनें।',
        'यदि अंतर 30 सेकंड या उससे कम है (लगभग 10 किमी के भीतर), तो तुरंत अंदर जाएं।',
        'अंतिम गरज सुनाई देने के पूरे 30 मिनट बाद ही बाहर निकलें।',
      ],
    },
    officialGuideline: {
      source: {
        en: 'IMD & NDMA Public Awareness Standard',
        hi: 'IMD एवं NDMA जन-जागरूकता मानक',
      },
      text: {
        en: 'Go indoors if thunder follows lightning within 30 seconds, and remain inside until 30 minutes after the last thunder.',
        hi: 'यदि बिजली चमकने के 30 सेकंड के भीतर गरज सुनाई दे तो अंदर जाएं, और अंतिम गरज के 30 मिनट बाद तक अंदर रहें।',
      },
    },
    aiExplanation: {
      en: 'Sound travels about 1 km every 3 seconds, so a 30-second gap places the storm roughly 10 km away—well within strike reach.',
      hi: 'ध्वनि लगभग 3 सेकंड में 1 किमी चलती है, इसलिए 30 सेकंड का अंतर बताता है कि तूफान ~10 किमी के खतरनाक दायरे में है।',
    },
  },
];

export const CHAT_FALLBACK_RESPONSE = {
  heading: {
    en: 'General Lightning & Flood Safety Advisory',
    hi: 'सामान्य तड़ित एवं बाढ़ सुरक्षा सलाह',
  },
  steps: {
    en: [
      'Check Live Alerts and the Risk Map for active warnings in your immediate area.',
      'During lightning, shelter inside a concrete building; during floods, move to higher ground.',
      'Call 112 immediately if anyone requires emergency rescue.',
    ],
    hi: [
      'अपने क्षेत्र की सक्रिय चेतावनियों के लिए लाइव अलर्ट और जोखिम मानचित्र देखें।',
      'बिजली चमकते समय पक्के भवन में शरण लें; बाढ़ के दौरान ऊंचे सुरक्षित स्थान पर जाएं।',
      'तत्काल बचाव सहायता के लिए तुरंत 112 पर कॉल करें।',
    ],
  },
  officialGuideline: {
    source: {
      en: 'NDMA General Disaster Advisory',
      hi: 'NDMA सामान्य आपदा सलाह',
    },
    text: {
      en: 'Follow official IMD/SDMA advisories first. Never shelter under trees during lightning and never cross moving floodwater.',
      hi: 'हमेशा आधिकारिक IMD/SDMA सलाह का पालन करें। बिजली में पेड़ों के नीचे न रुकें और बहता बाढ़ का पानी पार न करें।',
    },
  },
  aiExplanation: {
    en: 'Your query did not match a specific topic tag. Please select an option from the Main Menu or ask about lightning shelter, floodwater driving, first aid, or emergency kits.',
    hi: 'आपका प्रश्न किसी विशिष्ट श्रेणी से मेल नहीं खाया। कृपया मुख्य मेनू से विकल्प चुनें या बिजली, बाढ़, प्राथमिक उपचार या इमरजेंसी किट के बारे में पूछें।',
  },
};
