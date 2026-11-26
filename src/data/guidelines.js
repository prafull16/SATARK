/**
 * Official Lightning & Flood Safety Guidelines (Before / During / After)
 * Bilingual (English + Hindi) sourced from NDMA & IMD standard protocols.
 */

export const GUIDELINES_DATA = {
  lightning: {
    badge: {
      en: 'Official guidelines — provided by NDMA & IMD',
      hi: 'आधिकारिक दिशानिर्देश — NDMA एवं IMD द्वारा प्रदत्त',
    },
    before: [
      {
        id: 'l-b-1',
        icon: 'CloudLightning',
        title: {
          en: 'Monitor Local Forecasts & Enable Location Alerts',
          hi: 'स्थानीय मौसम पूर्वानुमान देखें और लोकेशन अलर्ट चालू रखें',
        },
        steps: {
          en: [
            'Check IMD nowcasts and SATARK live alerts before planning outdoor travel or farm work.',
            'Learn the 30-30 rule: if you hear thunder within 30 seconds of seeing lightning, seek shelter immediately.',
            'Identify sturdy enclosed buildings along your regular commute or campus route.',
          ],
          hi: [
            'बाहरी यात्रा या खेती के काम से पहले IMD पूर्वानुमान और सतर्क लाइव अलर्ट अवश्य देखें।',
            '30-30 नियम याद रखें: बिजली चमकने के 30 सेकंड के भीतर गरज सुनाई दे तो तुरंत सुरक्षित स्थान पर जाएं।',
            'अपने नियमित मार्ग या कैंपस में मजबूत पक्के भवनों को पहले से चिन्हित कर रखें।',
          ],
        },
      },
      {
        id: 'l-b-2',
        icon: 'ShieldCheck',
        title: {
          en: 'Prepare Home Electronics & Surge Protection',
          hi: 'घरेलू उपकरणों और सर्ज प्रोटेक्शन की तैयारी रखें',
        },
        steps: {
          en: [
            'Install surge protectors on critical appliances and ensure proper earthing in residential wiring.',
            'Keep power banks charged and store emergency flashlights in an easily reachable spot.',
            'Trim dead tree branches close to rooftops and overhead utility lines.',
          ],
          hi: [
            'जरूरी उपकरणों पर सर्ज प्रोटेक्टर लगाएं और घर की वायरिंग में सही अर्थिंग सुनिश्चित करें।',
            'पावर बैंक चार्ज रखें और आपातकालीन टॉर्च आसानी से मिलने वाली जगह पर रखें।',
            'छतों और बिजली की तारों के पास मौजूद सूखी या कमजोर डालियों की छंटाई कराएं।',
          ],
        },
      },
    ],
    during: [
      {
        id: 'l-d-1',
        icon: 'Home',
        title: {
          en: 'Indoors: Avoid Plumbing, Wired Devices & Windows',
          hi: 'घर के अंदर: पानी के पाइप, तार वाले उपकरणों और खिड़कियों से बचें',
        },
        steps: {
          en: [
            'Move indoors immediately into a fully enclosed concrete or brick building.',
            'Do NOT bathe, wash dishes, or touch metal taps—lightning travels through plumbing pipes.',
            'Unplug TVs, chargers, and routers; use battery-powered devices only.',
            'Keep away from doors, windows, and concrete floors or walls containing metal rebar.',
          ],
          hi: [
            'तुरंत किसी पूर्णतः बंद पक्के भवन (ईंट या कंक्रीट) के अंदर जाएं।',
            'नहाने, बर्तन धोने या धातु के नल छूने से बचें—बिजली पानी के पाइप से प्रवाहित हो सकती है।',
            'टीवी, चार्जर और राउटर के प्लग निकाल दें; केवल बैटरी से चलने वाले उपकरण उपयोग करें।',
            'दरवाजों, खिड़कियों और धातु की छड़ वाली दीवारों या फर्श से दूर रहें।',
          ],
        },
      },
      {
        id: 'l-d-2',
        icon: 'AlertTriangle',
        title: {
          en: 'Outdoors: Never Shelter Under Trees or Open Sheds',
          hi: 'बाहर होने पर: कभी भी पेड़ों या खुले टिन शेड के नीचे न रुकें',
        },
        steps: {
          en: [
            'If caught outside with no building nearby, get inside a hard-topped metal vehicle with windows shut.',
            'Stay clear of isolated tall trees, metal fences, tractors, bicycles, and water bodies.',
            'If your hair stands up or skin tingles, crouch low on the balls of your feet with feet together and cover ears—never lie flat.',
          ],
          hi: [
            'यदि पास में पक्का भवन न हो, तो बंद खिड़कियों वाली धातु की छत वाले वाहन के अंदर बैठें।',
            'अकेले ऊंचे पेड़ों, धातु की बाड़, ट्रैक्टर, साइकिल और तालाब या नदी से तुरंत दूर हटें।',
            'यदि बाल खड़े होने लगें या झुनझुनी महसूस हो, तो दोनों पैर मिलाकर पंजों के बल नीचे झुकें और कान ढक लें—जमीन पर सीधे न लेटें।',
          ],
        },
      },
    ],
    after: [
      {
        id: 'l-a-1',
        icon: 'Clock',
        title: {
          en: 'Wait 30 Minutes & Render Safe First Aid',
          hi: '30 मिनट प्रतीक्षा करें और सुरक्षित प्राथमिक उपचार दें',
        },
        steps: {
          en: [
            'Stay indoors for at least 30 minutes after the last thunder is heard—strikes occur even as storms depart.',
            'It is safe to touch a lightning victim; they carry no residual electrical charge. Call 112/108 immediately.',
            'Begin CPR if the person is unresponsive and not breathing, and check for burns or fallen power lines nearby.',
          ],
          hi: [
            'आखिरी गरज सुनाई देने के कम से कम 30 मिनट बाद तक अंदर रहें—तूफान जाते समय भी बिजली गिर सकती है।',
            'बिजली गिरने से घायल व्यक्ति को छूना सुरक्षित है, उनमें करंट नहीं रहता। तुरंत 112 या 108 पर कॉल करें।',
            'यदि व्यक्ति बेहोश है और सांस नहीं ले रहा तो तुरंत सीपीआर (CPR) शुरू करें और टूटे बिजली के तारों से सावधान रहें।',
          ],
        },
      },
    ],
  },
  flood: {
    badge: {
      en: 'Official guidelines — provided by NDMA & CWC',
      hi: 'आधिकारिक दिशानिर्देश — NDMA एवं केंद्रीय जल आयोग द्वारा प्रदत्त',
    },
    before: [
      {
        id: 'f-b-1',
        icon: 'Package',
        title: {
          en: 'Build a Waterproof Emergency Go-Bag',
          hi: 'वाटरप्रूफ आपातकालीन इमरजेंसी किट तैयार करें',
        },
        steps: {
          en: [
            'Pack drinking water, non-perishable food, essential medicines, flashlight, whistle, and spare batteries.',
            'Seal identity cards, property documents, and emergency cash in waterproof pouches.',
            'Save local disaster control room and ambulance contacts offline.',
          ],
          hi: [
            'पीने का पानी, सूखा भोजन, जरूरी दवाइयां, टॉर्च, सीटी और अतिरिक्त बैटरी पैक करें।',
            'पहचान पत्र, जरूरी दस्तावेज और नकदी को वाटरप्रूफ थैली में सुरक्षित रखें।',
            'स्थानीय आपदा नियंत्रण कक्ष और एम्बुलेंस के नंबर ऑफलाइन सेव कर लें।',
          ],
        },
      },
      {
        id: 'f-b-2',
        icon: 'MapPin',
        title: {
          en: 'Know Local Flood Zones & Evacuation Routes',
          hi: 'स्थानीय बाढ़ संभावित क्षेत्रों और निकासी मार्गों को जानें',
        },
        steps: {
          en: [
            'Identify whether your neighborhood sits near a spillway channel, river basin, or low-lying underpass.',
            'Move valuables, electronics, and hazardous chemicals above expected flood waterlines.',
            'Learn how to shut off main electricity, gas valves, and water lines quickly.',
          ],
          hi: [
            'जांचें कि आपका क्षेत्र किसी नाले, बांध निकासी मार्ग या निचले अंडरपास के पास तो नहीं है।',
            'कीमती सामान, इलेक्ट्रॉनिक्स और रसायनों को संभावित जल स्तर से ऊंचे स्थान पर रखें।',
            'मुख्य बिजली स्विच, गैस वाल्व और पानी की सप्लाई को तुरंत बंद करने का तरीका सीखें।',
          ],
        },
      },
    ],
    during: [
      {
        id: 'f-d-1',
        icon: 'Waves',
        title: {
          en: 'Never Walk or Drive Through Moving Floodwater',
          hi: 'बहते बाढ़ के पानी में कभी पैदल न चलें और न ही वाहन चलाएं',
        },
        steps: {
          en: [
            'Turn Around, Don’t Drown: just 15 cm of fast-moving water can knock an adult down; 30–60 cm can sweep a car away.',
            'Avoid submerged bridges, underpasses, and open manholes hidden beneath murky water.',
            'Move immediately to higher ground or upper building floors if water rises rapidly.',
          ],
          hi: [
            'मुड़ जाएं, जोखिम न लें: मात्र 15 सेमी तेज बहता पानी किसी व्यक्ति को गिरा सकता है और 30-60 सेमी पानी कार को बहा सकता है।',
            'डूबे हुए पुलों, अंडरपास और गंदे पानी में छिपे खुले मैनहोल से दूर रहें।',
            'यदि जल स्तर तेजी से बढ़ रहा हो तो तुरंत ऊंचे स्थान या भवन की ऊपरी मंजिल पर जाएं।',
          ],
        },
      },
      {
        id: 'f-d-2',
        icon: 'ZapOff',
        title: {
          en: 'Prevent Electrocution & Follow Official Evacuations',
          hi: 'बिजली के करंट से बचें और आधिकारिक निकासी निर्देश मानें',
        },
        steps: {
          en: [
            'Switch off the main electrical breaker if water enters your home or reaches damp walls.',
            'Do not touch electrical appliances while standing on wet floors or in water.',
            'Evacuate promptly when authorities issue a Red alert or spillway discharge order.',
          ],
          hi: [
            'यदि घर में पानी घुसने लगे या दीवारें गीली हों तो मुख्य बिजली ब्रेकर तुरंत बंद कर दें।',
            'गीले फर्श या पानी में खड़े होकर किसी भी बिजली के उपकरण को न छुएं।',
            'प्रशासन द्वारा रेड अलर्ट या निकासी आदेश जारी होते ही तुरंत सुरक्षित स्थान के लिए निकलें।',
          ],
        },
      },
    ],
    after: [
      {
        id: 'f-a-1',
        icon: 'Droplets',
        title: {
          en: 'Boil Water, Inspect Structures & Prevent Infections',
          hi: 'पानी उबालकर पिएं, भवन की जांच करें और संक्रमण से बचें',
        },
        steps: {
          en: [
            'Drink only boiled, chlorinated, or sealed bottled water until municipal supply is declared safe.',
            'Throw away food items that came into contact with floodwater and disinfect muddy surfaces.',
            'Wait for qualified technicians to inspect flooded wiring before turning main power back on.',
          ],
          hi: [
            'जब तक नगर निगम की जल आपूर्ति सुरक्षित घोषित न हो, केवल उबला या सीलबंद पानी ही पिएं।',
            'बाढ़ के पानी के संपर्क में आया भोजन फेंक दें और कीचड़ वाली सतहों को कीटाणुरहित करें।',
            'मुख्य बिजली चालू करने से पहले योग्य इलेक्ट्रिशियन से गीली वायरिंग की जांच अवश्य कराएं।',
          ],
        },
      },
    ],
  },
};
