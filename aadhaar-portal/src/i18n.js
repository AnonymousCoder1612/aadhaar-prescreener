export const UI_TEXT = {
  en: {
    brandTitle: "National Citizen Portal",
    brandSubtitle: "AI Document Pre-Screening Hub",
    aiReady: "AI Engine Ready",
    navHome: "Home",
    navSchemes: "Government Schemes",
    navServices: "Online Services",

    heroBadge: "Verify Before You Submit • Zero Rejected Applications",
    heroTitle: "Where Government Information Converges",
    heroSubtitle: "Single-window access to citizen-centric services and verified government schemes.",
    searchPlaceholder: "Search Aadhaar update, schemes, services...",
    explore: "Explore",

    govSchemes: "Government Schemes",
    schemesCount: (n) => `${n} Schemes`,
    schemesCardDesc: (stateUt, central) =>
      `Browse ${stateUt} State/UT and ${central} Central schemes with eligibility & FAQs.`,
    browseSchemes: "Browse Schemes",

    onlineServices: "Online Services",
    liveAiVerification: "Live AI Verification",
    servicesCardDesc:
      "Explore 15 service categories and launch the Aadhaar Address Update AI Pre-Screener.",
    openServices: "Open Services",

    howTitle: "How In-Portal Pre-Screening Works",
    howSubtitle:
      "We audit your documents here first — you are only forwarded to the official portal once verified.",
    how1Title: "1. Master Name Anchor",
    how1Desc:
      "Upload your 10th class certificate so AI extracts the exact printed name, spacing, and word order.",
    how2Title: "2. 9-Point UIDAI Audit",
    how2Desc:
      "Your application form is checked for block letters, damage, watermarks, cross-sign alignment, stamps, checkboxes, and validity.",
    how3Title: "3. Gated Official Handoff",
    how3Desc:
      "Failed forms stay here with exact rejection remarks. Only verified, compliant forms unlock the official myAadhaar link.",

    backHome: "Back to Home",
    backServices: "Back to Services",
    backMyAadhaar: "Back to myAadhaar",
    backUpdateServices: "Back to Update Services",
    servicesSubtitle:
      "Select Aadhaar (myAadhaar) under Identity & Aadhaar to start AI pre-screening.",
    servicesCount: (n) => `${n} services`,
    liveBadge: "LIVE",
    displayOnly: "Display only",

    myAadhaarTag: "Mera Aadhaar, Meri Pehchaan",
    myAadhaarTitle: "myAadhaar Portal",
    myAadhaarSubtitle:
      "Pre-screen documents locally before submitting on the official UIDAI portal.",
    updateServicesCardDesc:
      "Includes Address Update AI Pre-Screener and 7 other update options.",
    openUpdateServices: "Open Update Services",

    updateServices: "Update Services",
    updateServicesSubtitle:
      "Select Update Address to run the 4-step document verification workflow.",
    updateAddress: "Update Address",
    updateAddressDesc:
      "AI pre-screening against 10th certificate & 8 UIDAI rules before official submission.",
    liveAiPreScreener: "Live AI Pre-Screener",
    atCentre: "At an Aadhaar centre",
    docCheck: "Document check",
    stepGuide: "Step-by-step guide",

    addressSubtitle:
      "In-portal AI audit — official link unlocks only after a verified PASS.",
    feeBadge: "₹75 fee*",
    daysBadge: "Up to 30 days",
    noDigitsBadge: "No digits stored",

    step1: "Documents Required",
    step2: "10th Certificate",
    step3: "Application Form",
    step4: "Score & Remarks",

    docsReqTitle: "Documents Required",
    docsReqDesc:
      "Keep both documents ready. Your full name must match exactly (including spaces and word order) on both documents.",
    doc1Title: "1. 10th Class Certificate",
    doc1Desc: "Used as the master reference to extract your exact printed full name.",
    doc2Title: "2. Application Form",
    doc2Desc:
      "UIDAI Certificate for Aadhaar Enrolment/Update, audited across all 8 compliance rules.",
    startWith10th: "Start with 10th Certificate",

    upload10thTitle: "1. Submit 10th Class Certificate",
    upload10thDesc:
      "Upload a clear image so the AI engine can extract your exact printed name.",
    clickUpload10th: "Click to upload 10th Certificate",
    fileTypes: "JPEG, PNG, or WebP",
    extractingName: "Extracting exact name...",
    backBtn: "← Back",
    extractContinue: "Extract Name & Continue →",
    readingName: "Reading Name...",

    uploadFormTitle: "2. Submit Application Form",
    uploadFormDesc:
      "Upload your completed UIDAI Certificate for full 9-point AI compliance screening.",
    masterNameLabel: "Master name from 10th Certificate:",
    clickUploadForm: "Click to upload Application Form",
    runningAudit: "Running 9-point audit...",
    verifyAppBtn: "Verify Application →",

    verifiedReady: "Verified • Ready to Submit",
    blockedFix: "Blocked • Fix Issues First",
    passedAll: "Application Passed All Checks",
    rejectedTitle: (n) => `Rejected (${n} issue${n === 1 ? "" : "s"} found)`,
    passedDesc:
      "Your documents meet UIDAI pre-screening standards. You can now proceed to the official portal.",
    rejectedDesc:
      "External redirect is locked until all red items below are resolved and re-verified.",
    proceedOfficial: "Proceed to Official myAadhaar Portal",
    verifyAnother: "Verify Another Application",

    sidebarTitle: "9-Point AI Compliance Audit",
    rules: [
      "Exact name match (spaces & word order)",
      "All details filled in BLOCK letters",
      "Zero scribbles, folds, burns, or watermarks",
      "Applicant (1×) & Certifier (2×) centered signs",
      "Cross-sign starts center below neck → paper",
      "Double stamp (below sign + certifier box)",
      "Top checklist & certifier cadre boxes ticked",
      "Issued within last 3 months (90 days)",
      "Passport photo has a light background",
    ],
    redirectTitle: "Redirect Protection",
    redirectDesc:
      "To prevent wasted submissions, the official UIDAI link stays locked until your documents pass all checks on this portal.",
    footerText:
      "National Citizen Portal Prototype • Hybrid AI Verification (FastAPI + Gemini 3.5 Flash-Lite + Deterministic Rule Engine) • No Aadhaar numbers are stored or returned.",
  },

  hi: {
    brandTitle: "राष्ट्रीय नागरिक पोर्टल",
    brandSubtitle: "एआई दस्तावेज़ पूर्व-जाँच केंद्र",
    aiReady: "एआई इंजन तैयार है",
    navHome: "होम",
    navSchemes: "सरकारी योजनाएँ",
    navServices: "ऑनलाइन सेवाएँ",

    heroBadge: "जमा करने से पहले जाँचें • शून्य अस्वीकृत आवेदन",
    heroTitle: "जहाँ सरकारी जानकारी एक साथ मिलती है",
    heroSubtitle: "नागरिक-केंद्रित सेवाओं और सत्यापित सरकारी योजनाओं तक एक ही स्थान पर पहुँच।",
    searchPlaceholder: "आधार अपडेट, योजनाएँ, सेवाएँ खोजें...",
    explore: "खोजें",

    govSchemes: "सरकारी योजनाएँ",
    schemesCount: (n) => `${n} योजनाएँ`,
    schemesCardDesc: (stateUt, central) =>
      `पात्रता और सामान्य प्रश्नों के साथ ${stateUt} राज्य/केंद्र शासित और ${central} केंद्रीय योजनाएँ देखें।`,
    browseSchemes: "योजनाएँ देखें",

    onlineServices: "ऑनलाइन सेवाएँ",
    liveAiVerification: "लाइव एआई सत्यापन",
    servicesCardDesc:
      "15 सेवा श्रेणियाँ देखें और आधार पता अपडेट एआई पूर्व-जाँच शुरू करें।",
    openServices: "सेवाएँ खोलें",

    howTitle: "पोर्टल पर पूर्व-जाँच कैसे काम करती है",
    howSubtitle:
      "हम पहले यहीं आपके दस्तावेज़ों की जाँच करते हैं — सत्यापन होने के बाद ही आपको आधिकारिक पोर्टल पर भेजा जाता है।",
    how1Title: "1. मुख्य नाम मिलान",
    how1Desc:
      "अपना 10वीं का प्रमाणपत्र अपलोड करें ताकि एआई छपा हुआ सटीक नाम, स्पेस और क्रम निकाल सके।",
    how2Title: "2. 9-बिंदु यूआईडीएआई जाँच",
    how2Desc:
      "आपके आवेदन फ़ॉर्म की बड़े अक्षर, कटा-फटा/नुकसान, वॉटरमार्क, क्रॉस-साइन, मोहर, चेकबॉक्स और वैधता के लिए जाँच होती है।",
    how3Title: "3. सुरक्षित आधिकारिक लिंक",
    how3Desc:
      "असफल फ़ॉर्म सटीक कारणों के साथ यहीं रुक जाते हैं। केवल सत्यापित फ़ॉर्म के लिए ही आधिकारिक मायआधार लिंक खुलता है।",

    backHome: "होम पर वापस जाएं",
    backServices: "सेवाओं पर वापस जाएं",
    backMyAadhaar: "मायआधार पर वापस जाएं",
    backUpdateServices: "अपडेट सेवाओं पर वापस जाएं",
    servicesSubtitle:
      "एआई पूर्व-जाँच शुरू करने के लिए पहचान और आधार के अंतर्गत आधार (मायआधार) चुनें।",
    servicesCount: (n) => `${n} सेवाएँ`,
    liveBadge: "लाइव",
    displayOnly: "केवल देखने के लिए",

    myAadhaarTag: "मेरा आधार, मेरी पहचान",
    myAadhaarTitle: "मायआधार पोर्टल",
    myAadhaarSubtitle:
      "आधिकारिक यूआईडीएआई पोर्टल पर जमा करने से पहले दस्तावेज़ों की यहीं जाँच करें।",
    updateServicesCardDesc:
      "इसमें पता अपडेट एआई पूर्व-जाँच और 7 अन्य अपडेट विकल्प शामिल हैं।",
    openUpdateServices: "अपडेट सेवाएँ खोलें",

    updateServices: "अपडेट सेवाएँ",
    updateServicesSubtitle:
      "4-चरणीय दस्तावेज़ सत्यापन शुरू करने के लिए पता अपडेट चुनें।",
    updateAddress: "पता अपडेट करें",
    updateAddressDesc:
      "आधिकारिक सबमिशन से पहले 10वीं प्रमाणपत्र और 8 यूआईडीएआई नियमों से एआई जाँच।",
    liveAiPreScreener: "लाइव एआई पूर्व-जाँच",
    atCentre: "आधार केंद्र पर",
    docCheck: "दस्तावेज़ जाँच",
    stepGuide: "चरण-दर-चरण मार्गदर्शिका",

    addressSubtitle:
      "पोर्टल एआई जाँच — आधिकारिक लिंक केवल पास होने के बाद ही खुलेगा।",
    feeBadge: "₹75 शुल्क*",
    daysBadge: "30 दिन तक",
    noDigitsBadge: "कोई अंक सहेजा नहीं जाता",

    step1: "आवश्यक दस्तावेज़",
    step2: "10वीं प्रमाणपत्र",
    step3: "आवेदन फ़ॉर्म",
    step4: "स्कोर और टिप्पणी",

    docsReqTitle: "आवश्यक दस्तावेज़",
    docsReqDesc:
      "दोनों दस्तावेज़ तैयार रखें। दोनों दस्तावेज़ों पर आपका पूरा नाम बिल्कुल एक जैसा (स्पेस और क्रम सहित) होना चाहिए।",
    doc1Title: "1. 10वीं कक्षा का प्रमाणपत्र",
    doc1Desc: "सटीक नाम निकालने के लिए मुख्य संदर्भ के रूप में उपयोग किया जाता है।",
    doc2Title: "2. आवेदन फ़ॉर्म",
    doc2Desc: "आधार नामांकन/अपडेट प्रमाणपत्र, जिसकी सभी 8 नियमों के अनुसार जाँच की जाती है।",
    startWith10th: "10वीं प्रमाणपत्र से शुरू करें",

    upload10thTitle: "1. 10वीं कक्षा का प्रमाणपत्र जमा करें",
    upload10thDesc: "एक साफ़ फ़ोटो अपलोड करें ताकि एआई आपका सटीक नाम पढ़ सके।",
    clickUpload10th: "10वीं प्रमाणपत्र अपलोड करने के लिए क्लिक करें",
    fileTypes: "JPEG, PNG, या WebP",
    extractingName: "सटीक नाम पढ़ा जा रहा है...",
    backBtn: "← वापस",
    extractContinue: "नाम निकालें और आगे बढ़ें →",
    readingName: "नाम पढ़ा जा रहा है...",

    uploadFormTitle: "2. आवेदन फ़ॉर्म जमा करें",
    uploadFormDesc: "पूरी 9-बिंदु एआई जाँच के लिए अपना भरा हुआ यूआईडीएआई प्रमाणपत्र अपलोड करें।",
    masterNameLabel: "10वीं प्रमाणपत्र से मुख्य नाम:",
    clickUploadForm: "आवेदन फ़ॉर्म अपलोड करने के लिए क्लिक करें",
    runningAudit: "9-बिंदु जाँच चल रही है...",
    verifyAppBtn: "आवेदन सत्यापित करें →",

    verifiedReady: "सत्यापित • जमा करने के लिए तैयार",
    blockedFix: "अवरुद्ध • पहले त्रुटियाँ सुधारें",
    passedAll: "आवेदन सभी जाँचों में उत्तीर्ण",
    rejectedTitle: (n) => `अस्वीकृत (${n} त्रुटियाँ मिलीं)`,
    passedDesc:
      "आपके दस्तावेज़ यूआईडीएआई मानकों पर खरे उतरते हैं। अब आप आधिकारिक पोर्टल पर जा सकते हैं।",
    rejectedDesc:
      "नीचे दिए गए सभी लाल बिंदु ठीक करके पुनः जाँच होने तक बाहरी लिंक बंद रहेगा।",
    proceedOfficial: "आधिकारिक मायआधार पोर्टल पर जाएँ",
    verifyAnother: "दूसरा आवेदन जाँचें",

    sidebarTitle: "9-बिंदु एआई अनुपालन जाँच",
    rules: [
      "सटीक नाम मिलान (स्पेस और शब्दों का क्रम)",
      "सभी विवरण केवल बड़े अक्षरों (BLOCK) में",
      "कोई काँट-छाँट, मोड़, जलना या वॉटरमार्क नहीं",
      "आवेदक (1×) और प्रमाणक (2×) केंद्र में हस्ताक्षर",
      "फ़ोटो पर गर्दन के नीचे केंद्र से पेपर तक क्रॉस-साइन",
      "दो मोहरें (हस्ताक्षर के नीचे + प्रमाणक बॉक्स में)",
      "ऊपरी सभी चेकबॉक्स और प्रमाणक संवर्ग बॉक्स टिक",
      "पिछले 3 महीनों (90 दिन) के भीतर जारी",
      "पासपोर्ट फ़ोटो की पृष्ठभूमि हल्की/साफ़ हो",
    ],
    redirectTitle: "रीडायरेक्ट सुरक्षा",
    redirectDesc:
      "व्यर्थ सबमिशन से बचने के लिए, जब तक आपके दस्तावेज़ यहाँ सभी जाँच पास नहीं करते, आधिकारिक यूआईडीएआई लिंक बंद रहता है।",
    footerText:
      "राष्ट्रीय नागरिक पोर्टल प्रोटोटाइप • हाइब्रिड एआई सत्यापन (FastAPI + Gemini 3.5 Flash-Lite) • कोई आधार नंबर सहेजा या वापस नहीं किया जाता।",
  },

  te: {
    brandTitle: "జాతీయ పౌర పోర్టల్",
    brandSubtitle: "AI పత్రాల ముందస్తు తనిఖీ కేంద్రం",
    aiReady: "AI ఇంజిన్ సిద్ధంగా ఉంది",
    navHome: "హోమ్",
    navSchemes: "ప్రభుత్వ పథకాలు",
    navServices: "ఆన్‌లైన్ సేవలు",

    heroBadge: "సమర్పించే ముందే తనిఖీ చేయండి • తిరస్కరణలు లేకుండా",
    heroTitle: "ప్రభుత్వ సమాచారం కలిసే చోటు",
    heroSubtitle: "పౌర-కేంద్రీకృత సేవలు మరియు ధృవీకరించబడిన ప్రభుత్వ పథకాలకు సింగిల్-విండో యాక్సెస్.",
    searchPlaceholder: "ఆధార్ అప్‌డేట్, పథకాలు, సేవలు వెతకండి...",
    explore: "అన్వేషించండి",

    govSchemes: "ప్రభుత్వ పథకాలు",
    schemesCount: (n) => `${n} పథకాలు`,
    schemesCardDesc: (stateUt, central) =>
      `అర్హత మరియు తరచుగా అడిగే ప్రశ్నలతో ${stateUt} రాష్ట్ర/UT మరియు ${central} కేంద్ర పథకాలను చూడండి.`,
    browseSchemes: "పథకాలు చూడండి",

    onlineServices: "ఆన్‌లైన్ సేవలు",
    liveAiVerification: "లైవ్ AI ధృవీకరణ",
    servicesCardDesc:
      "15 సేవా విభాగాలను చూడండి మరియు ఆధార్ చిరునామా అప్‌డేట్ AI తనిఖీని ప్రారంభించండి.",
    openServices: "సేవలు తెరవండి",

    howTitle: "పోర్టల్‌లో ముందస్తు తనిఖీ ఎలా పనిచేస్తుంది",
    howSubtitle:
      "మేము ముందుగా మీ పత్రాలను ఇక్కడే తనిఖీ చేస్తాము — ధృవీకరించబడిన తర్వాతే అధికారిక పోర్టల్‌కు పంపుతాము.",
    how1Title: "1. ప్రధాన పేరు పోలిక",
    how1Desc:
      "మీ 10వ తరగతి సర్టిఫికెట్ అప్‌లోడ్ చేయండి; AI ఖచ్చితమైన పేరు, స్పేస్‌లు మరియు క్రమాన్ని సేకరిస్తుంది.",
    how2Title: "2. 9-పాయింట్ల UIDAI తనిఖీ",
    how2Desc:
      "బ్లాక్ లెటర్స్, డ్యామేజ్, వాటర్‌మార్క్‌లు, క్రాస్-సైన్, స్టాంపులు, చెక్‌బాక్స్‌లు మరియు గడువు తనిఖీ చేయబడతాయి.",
    how3Title: "3. సురక్షిత అధికారిక లింక్",
    how3Desc:
      "తప్పులు ఉన్న దరఖాస్తులు ఇక్కడే ఆగిపోతాయి. అన్ని తనిఖీలు పాస్ అయిన తర్వాతే అధికారిక myAadhaar లింక్ తెరుచుకుంటుంది.",

    backHome: "హోమ్‌కు తిరిగి వెళ్ళండి",
    backServices: "సేవలకు తిరిగి వెళ్ళండి",
    backMyAadhaar: "myAadhaar కు తిరిగి వెళ్ళండి",
    backUpdateServices: "అప్‌డేట్ సేవలకు తిరిగి వెళ్ళండి",
    servicesSubtitle:
      "AI ముందస్తు తనిఖీ ప్రారంభించడానికి ఆధార్ (myAadhaar) ఎంచుకోండి.",
    servicesCount: (n) => `${n} సేవలు`,
    liveBadge: "లైవ్",
    displayOnly: "చూడటానికి మాత్రమే",

    myAadhaarTag: "మేరా ఆధార్, మేరీ పెహచాన్",
    myAadhaarTitle: "myAadhaar పోర్టల్",
    myAadhaarSubtitle:
      "అధికారిక UIDAI పోర్టల్‌లో సమర్పించే ముందు పత్రాలను ఇక్కడే తనిఖీ చేయండి.",
    updateServicesCardDesc:
      "చిరునామా అప్‌డేట్ AI తనిఖీ మరియు మరో 7 అప్‌డేట్ ఎంపికలు ఉన్నాయి.",
    openUpdateServices: "అప్‌డేట్ సేవలు తెరవండి",

    updateServices: "అప్‌డేట్ సేవలు",
    updateServicesSubtitle:
      "4-దశల పత్ర ధృవీకరణ కోసం చిరునామా అప్‌డేట్ ఎంచుకోండి.",
    updateAddress: "చిరునామా అప్‌డేట్ చేయండి",
    updateAddressDesc:
      "అధికారిక సమర్పణకు ముందు 10వ తరగతి సర్టిఫికెట్ మరియు 8 UIDAI నియమాల తనిఖీ.",
    liveAiPreScreener: "లైవ్ AI తనిఖీ",
    atCentre: "ఆధార్ కేంద్రంలో",
    docCheck: "పత్ర తనిఖీ",
    stepGuide: "దశలవారీ గైడ్",

    addressSubtitle:
      "పోర్టల్ AI తనిఖీ — పాస్ అయిన తర్వాతే అధికారిక లింక్ తెరుచుకుంటుంది.",
    feeBadge: "₹75 రుసుము*",
    daysBadge: "30 రోజుల వరకు",
    noDigitsBadge: "నంబర్లు సేవ్ చేయబడవు",

    step1: "అవసరమైన పత్రాలు",
    step2: "10వ తరగతి సర్టిఫికెట్",
    step3: "దరఖాస్తు ఫారమ్",
    step4: "స్కోర్ & వ్యాఖ్యలు",

    docsReqTitle: "అవసరమైన పత్రాలు",
    docsReqDesc:
      "రెండు పత్రాలను సిద్ధంగా ఉంచుకోండి. రెండింటిపైనా మీ పూర్తి పేరు ఖచ్చితంగా (స్పేస్‌లు మరియు క్రమంతో సహా) ఒకేలా ఉండాలి.",
    doc1Title: "1. 10వ తరగతి సర్టిఫికెట్",
    doc1Desc: "మీ ఖచ్చితమైన పేరును సేకరించడానికి ప్రధాన ఆధారంగా ఉపయోగించబడుతుంది.",
    doc2Title: "2. దరఖాస్తు ఫారమ్",
    doc2Desc: "UIDAI ఆధార్ సర్టిఫికెట్, ఇది మొత్తం 8 నియమాల ప్రకారం తనిఖీ చేయబడుతుంది.",
    startWith10th: "10వ సర్టిఫికెట్‌తో ప్రారంభించండి",

    upload10thTitle: "1. 10వ తరగతి సర్టిఫికెట్ సమర్పించండి",
    upload10thDesc: "AI మీ ఖచ్చితమైన పేరును చదవడానికి స్పష్టమైన చిత్రాన్ని అప్‌లోడ్ చేయండి.",
    clickUpload10th: "10వ సర్టిఫికెట్ అప్‌లోడ్ చేయడానికి క్లిక్ చేయండి",
    fileTypes: "JPEG, PNG, లేదా WebP",
    extractingName: "పేరు సేకరించబడుతోంది...",
    backBtn: "← వెనుకకు",
    extractContinue: "పేరు సేకరించి కొనసాగండి →",
    readingName: "పేరు చదువుతోంది...",

    uploadFormTitle: "2. దరఖాస్తు ఫారమ్ సమర్పించండి",
    uploadFormDesc: "పూర్తి 9-పాయింట్ల AI తనిఖీ కోసం మీ పూర్తి చేసిన UIDAI ఫారమ్‌ను అప్‌లోడ్ చేయండి.",
    masterNameLabel: "10వ సర్టిఫికెట్ నుండి ప్రధాన పేరు:",
    clickUploadForm: "దరఖాస్తు ఫారమ్ అప్‌లోడ్ చేయడానికి క్లిక్ చేయండి",
    runningAudit: "9-పాయింట్ల తనిఖీ జరుగుతోంది...",
    verifyAppBtn: "దరఖాస్తును ధృవీకరించండి →",

    verifiedReady: "ధృవీకరించబడింది • సమర్పణకు సిద్ధం",
    blockedFix: "నిలిపివేయబడింది • ముందుగా లోపాలు సరిచేయండి",
    passedAll: "దరఖాస్తు అన్ని తనిఖీలలో పాస్ అయింది",
    rejectedTitle: (n) => `తిరస్కరించబడింది (${n} లోపాలు కనిపించాయి)`,
    passedDesc:
      "మీ పత్రాలు UIDAI ప్రమాణాలకు అనుగుణంగా ఉన్నాయి. ఇప్పుడు మీరు అధికారిక పోర్టల్‌కు వెళ్ళవచ్చు.",
    rejectedDesc:
      "క్రింది ఎరుపు రంగు లోపాలను సరిచేసి మళ్ళీ తనిఖీ చేసే వరకు అధికారిక లింక్ లాక్ చేయబడి ఉంటుంది.",
    proceedOfficial: "అధికారిక myAadhaar పోర్టల్‌కు వెళ్ళండి",
    verifyAnother: "మరొక దరఖాస్తును తనిఖీ చేయండి",

    sidebarTitle: "9-పాయింట్ల AI నియమాల తనిఖీ",
    rules: [
      "ఖచ్చితమైన పేరు పోలిక (స్పేస్‌లు & క్రమం)",
      "అన్ని వివరాలు క్యాపిటల్ (BLOCK) లెటర్స్‌లో",
      "కొట్టివేతలు, మడతలు, వాటర్‌మార్క్‌లు ఉండకూడదు",
      "దరఖాస్తుదారు (1×) & సర్టిఫైయర్ (2×) మధ్యలో సంతకాలు",
      "ఫోటోపై మెడ క్రింద నుండి పేపర్ వరకు క్రాస్-సైన్",
      "రెండు స్టాంపులు (సంతకం క్రింద + సర్టిఫైయర్ బాక్స్‌లో)",
      "పై చెక్‌బాక్స్‌లు మరియు సర్టిఫైయర్ కేడర్ బాక్స్ టిక్",
      "గత 3 నెలలలోపు (90 రోజులు) జారీ చేయబడినది",
      "పాస్‌పోర్ట్ ఫోటో బ్యాక్‌గ్రౌండ్ లైట్/క్లియర్‌గా ఉండాలి",
    ],
    redirectTitle: "రీడైరెక్ట్ రక్షణ",
    redirectDesc:
      "మీ పత్రాలు ఇక్కడ అన్ని తనిఖీలలో పాస్ అయ్యే వరకు అధికారిక UIDAI లింక్ లాక్ చేయబడి ఉంటుంది.",
    footerText:
      "జాతీయ పౌర పోర్టల్ ప్రోటోటైప్ • హైబ్రిడ్ AI ధృవీకరణ (FastAPI + Gemini 3.5 Flash-Lite) • ఆధార్ నంబర్లు సేవ్ చేయబడవు.",
  },
};
