/* CivicConnect — Shared Navigation, Trilingual (EN/TE/HI) Support, Auth & Scheme Details */

const I18N = {
  en: {
    brandSubtitle: "Hyper-Local Civic & Welfare Navigator",
    navHome: "Home",
    navCheck: "Check Eligibility",
    navResults: "Results",
    navAbout: "About",
    navAuth: "Sign In / Register",
    navLogout: "Sign Out",
    heroBadge: "Transparent Rule-Based Welfare Screening",
    heroTitle: "Find government schemes you may qualify for",
    heroDesc:
      "Enter basic citizen details to check potential eligibility across verified central and state welfare schemes, see missing criteria, and view required documents.",
    heroStartBtn: "Start Eligibility Check",
    heroBrowseBtn: "Browse Verified Schemes",
    heroCardTitle: "What CivicConnect Checks",
    heroPoint1: "Age, gender, state & district location",
    heroPoint2: "Annual family income & rural/urban rules",
    heroPoint3: "Occupation, exclusions & missing information",
    heroPoint4: "Official application portals & document checklists",
    howTitle: "How It Works",
    howSubtitle: "Simple 3-step transparent rule evaluation — no guesswork.",
    step1Title: "1. Enter Citizen Profile",
    step1Desc:
      "Share basic socio-economic details such as age, state, income, and occupation. No Aadhaar number is collected.",
    step2Title: "2. Rule-Based Checking",
    step2Desc:
      "Our Python engine checks each scheme's official conditions one by one and highlights any missing details.",
    step3Title: "3. Review & Apply Officially",
    step3Desc:
      "Get clear explanations, required documents, and direct links to official government portals.",
    schemesTitle: "Verified Scheme Catalogue",
    schemesSubtitle: "Loaded live from the CivicConnect SQLite database",
    disclaimerText:
      "Important: CivicConnect provides indicative screening only and never issues official approval. Always verify final eligibility with the concerned government department.",
    footerLeft: "CivicConnect MVP • Transparent Civic & Welfare Navigator",
    footerRight: "No Aadhaar or sensitive IDs stored",

    // About Page & Section
    aboutBadge: "Transparent Civic Public Utility",
    aboutTitle: "About CivicConnect",
    aboutLead:
      "CivicConnect helps citizens across India discover central and state welfare schemes they may qualify for, understand every eligibility rule in plain language, and prepare required application documents before visiting government portals or service centres.",
    aboutLearnMore: "Learn More →",
    aboutStatsTitle: "Platform Highlights",
    aboutStat1: "49 verified Central & State welfare schemes",
    aboutStat2: "Trilingual interface: English, తెలుగు & हिन्दी",
    aboutStat3: "Per-scheme document checklists & official portal links",
    aboutStat4: "Privacy-first: no Aadhaar, PAN, or bank numbers collected",
    aboutMissionHeading: "Why We Built CivicConnect",
    aboutMissionSub:
      "Bridging the awareness gap between citizens and verified government welfare entitlements.",
    aboutCard1Title: "Explainable Rules, Not Black-Box Guesses",
    aboutCard1Desc:
      "Every eligibility check uses deterministic Python rules so you see exactly which age, income, state, occupation, or category criteria passed, failed, or need more information.",
    aboutCard2Title: "Document Readiness Up Front",
    aboutCard2Desc:
      "Each matched scheme displays an actionable checklist of required documents (ration card, income/caste certificate, bank passbook, land record) to avoid wasted trips.",
    aboutCard3Title: "Privacy & Official Portal Directness",
    aboutCard3Desc:
      "CivicConnect never collects Aadhaar or sensitive financial IDs and always routes citizens directly to official .gov.in / .nic.in portals for final verification and application.",
    aboutCoverageTitle: "What Categories & Citizens Are Covered?",
    aboutCov1:
      "Senior citizens, widows, and persons with disabilities (IGNOAPS, Aasara/Cheyutha, IGNWPS, IGNDPS, NTR Bharosa)",
    aboutCov2: "Farmers & rural workers (PM-KISAN, PMFBY, KCC, PM-KMY, Rythu Bharosa, MGNREGS)",
    aboutCov3:
      "Students & youth (NMMSS, PM-USP, SC/ST/OBC Post-Matric, AICTE Pragati, Telangana ePASS, PMKVY, Yuva Nidhi)",
    aboutCov4:
      "Women & girl child welfare (Mahalakshmi, PMUY 2.0, PMMVY, JSY, Sukanya Samriddhi, Gruha Lakshmi, Majhi Ladki Bahin)",
    aboutCov5:
      "Artisans, street vendors & self-employed (PM Vishwakarma, PM SVANidhi, PM Mudra, PM-SYM, Rajiv Yuva Vikasam)",
    aboutCov6:
      "Housing, healthcare & insurance (AB PM-JAY, Rajiv Aarogyasri, PMAY-G, PMAY-U 2.0, Indiramma Indlu, Gruha Jyothi, PM Surya Ghar)",

    // Sign In / Register Page
    authHeading: "Citizen Account",
    authSubheading:
      "Sign in or register to save your citizen eligibility profile across visits. No Aadhaar or sensitive IDs required.",
    authSignedInBadge: "Signed In",
    authSavedProfileTitle: "Saved Eligibility Profile:",
    authViewSavedResults: "View My Eligibility Results",
    authTabLogin: "Sign In",
    authTabRegister: "Create Account",
    authLabelName: "Full Name",
    authPlaceholderName: "e.g. Anitha Reddy",
    authLabelEmail: "Email or Mobile / Username",
    authPlaceholderEmail: "e.g. citizen@example.com or 9876543210",
    authLabelPassword: "Password",
    authPlaceholderPassword: "Enter your password",
    authLabelPasswordMin: "Password (min 6 characters)",
    authPlaceholderPasswordMin: "At least 6 characters",
    authLoginBtn: "Sign In",
    authRegisterBtn: "Create Account",
    authErrorRequired: "Please enter your email/username and password.",
    authErrorRegister: "Please enter your name, email/username, and a password of at least 6 characters.",

    // Profile Page
    profileHeading: "Citizen Eligibility Profile",
    profileSubheading:
      "Fill in the details below. You may leave fields blank to see how CivicConnect detects missing information.",
    sampleBtn: "Fill Sample Citizen (Age 65, Telangana)",
    clearBtn: "Clear Form",
    labelAge: "Age (Years)",
    labelGender: "Gender",
    labelState: "State / UT",
    labelDistrict: "District",
    labelIncome: "Annual Family Income (₹)",
    labelOccupation: "Primary Occupation",
    labelResidence: "Residence Type",
    labelCategory: "Social Category (Optional)",
    hintIncome: "Enter total annual household income in INR (e.g. 120000)",
    hintDistrict: "Type or pick a district (e.g. Hyderabad, Warangal)",
    selectPlaceholder: "-- Select --",
    submitBtn: "Check Eligibility",
    checkingBtn: "Checking Schemes...",

    // Results Page
    resultsHeading: "Eligibility Screening Results",
    resultsSubheading:
      "Evaluated using transparent rule-based conditions against verified scheme criteria.",
    editProfileBtn: "Edit Citizen Profile",
    statPotential: "Potential Matches",
    statMissing: "Needs Information",
    statNotMatching: "Criteria Not Met",
    tabAll: "All Schemes",
    tabMatch: "Potential Matches",
    tabMissing: "Needs Information",
    tabFail: "Not Matching",
    statusMatch: "Potentially Eligible — Verify with Department",
    statusMissing: "Needs More Information",
    statusFail: "Criteria Not Met",
    matchedHeading: "Criteria Satisfied",
    missingHeading: "Missing Information",
    failedHeading: "Conditions Not Satisfied",
    manualHeading: "Department Verification Notes",
    viewDetailsBtn: "View Scheme Details",
    applyOfficialBtn: "Official Portal",
    noProfileTitle: "No citizen profile submitted yet",
    noProfileDesc: "Complete the citizen profile form to check scheme eligibility.",

    // Scheme Detail Page
    backToResults: "← Back to Results",
    backToHome: "← Back to Home",
    benefitsHeading: "Government Benefits",
    rulesHeading: "Encoded Eligibility Conditions",
    documentsHeading: "Required Documents",
    exceptionsHeading: "Exceptions & Verification Notes",
    officialApplyBtn: "Apply / Verify on Official Portal",
    sourceLabel: "Official Source",
    verifiedLabel: "Last Verified",
    regionLabel: "Applicable Region",
    docsToApplyHeading: "Required Documents to Apply",
    searchPlaceholder: "Search schemes by name, benefit, or document...",
    allRegionsOption: "All Regions",
    allCategoriesOption: "All Categories",
    schemesAvailableLabel: "schemes",
    noMatchingSchemes: "No schemes match the current search or filters.",
  },
  te: {
    brandSubtitle: "స్థానిక పౌర & సంక్షేమ పథకాల మార్గదర్శి",
    navHome: "హోమ్",
    navCheck: "అర్హత తనిఖీ",
    navResults: "ఫలితాలు",
    navAbout: "మా గురించి",
    navAuth: "సైన్ ఇన్ / రిజిస్టర్",
    navLogout: "లాగ్ అవుట్",
    heroBadge: "నియమ ఆధారిత పారదర్శక సంక్షేమ పథకాల తనిఖీ",
    heroTitle: "మీరు అర్హత పొందే ప్రభుత్వ పథకాలను కనుగొనండి",
    heroDesc:
      "ప్రాథమిక పౌర వివరాలను నమోదు చేసి కేంద్ర మరియు రాష్ట్ర ప్రభుత్వ పథకాల అర్హతను, అవసరమైన పత్రాలను మరియు అధికారిక లింకులను తెలుసుకోండి.",
    heroStartBtn: "అర్హత తనిఖీ ప్రారంభించండి",
    heroBrowseBtn: "పథకాలను చూడండి",
    heroCardTitle: "CivicConnect ఏమి తనిఖీ చేస్తుంది",
    heroPoint1: "వయసు, లింగం, రాష్ట్రం & జిల్లా వివరాలు",
    heroPoint2: "వార్షిక కుటుంబ ఆదాయం & గ్రామీణ/పట్టణ నిబంధనలు",
    heroPoint3: "వృత్తి, మినహాయింపులు & లేని సమాచారం గుర్తింపు",
    heroPoint4: "అధికారిక దరఖాస్తు పోర్టల్‌లు & పత్రాల జాబితా",
    howTitle: "ఇది ఎలా పనిచేస్తుంది",
    howSubtitle: "సులభమైన 3-దశల పారదర్శక నియమ ఆధారిత విధానం.",
    step1Title: "1. పౌర వివరాలు నమోదు చేయండి",
    step1Desc:
      "వయసు, రాష్ట్రం, ఆదాయం, వృత్తి వంటి ప్రాథమిక వివరాలను నమోదు చేయండి. ఆధార్ నంబర్ అవసరం లేదు.",
    step2Title: "2. నియమ ఆధారిత పరిశీలన",
    step2Desc:
      "మా పైథాన్ ఇంజిన్ ప్రతి పథకం యొక్క నిబంధనలను విడివిడిగా పరిశీలించి, లోపించిన వివరాలను చూపుతుంది.",
    step3Title: "3. వివరాలు & అధికారిక దరఖాస్తు",
    step3Desc:
      "స్పష్టమైన కారణాలు, కావాల్సిన పత్రాలు మరియు ప్రభుత్వ అధికారిక వెబ్‌సైట్ లింక్‌లను పొందండి.",
    schemesTitle: "ధృవీకరించబడిన పథకాల జాబితా",
    schemesSubtitle: "CivicConnect SQLite డేటాబేస్ నుండి నేరుగా లోడ్ చేయబడినది",
    disclaimerText:
      "గమనిక: CivicConnect కేవలం ప్రాథమిక మార్గదర్శక సమాచారాన్ని మాత్రమే అందిస్తుంది. తుది అర్హత కోసం సంబంధిత ప్రభుత్వ శాఖను సంప్రదించండి.",
    footerLeft: "CivicConnect MVP • పారదర్శక పౌర సంక్షేమ మార్గదర్శి",
    footerRight: "ఆధార్ లేదా సున్నితమైన ఐడీలు సేకరించబడవు",

    // About Page & Section
    aboutBadge: "పారదర్శక పౌర సేవా వేదిక",
    aboutTitle: "CivicConnect గురించి",
    aboutLead:
      "భారతదేశంలోని పౌరులు తమకు అర్హత ఉన్న కేంద్ర మరియు రాష్ట్ర ప్రభుత్వ సంక్షేమ పథకాలను కనుగొనడానికి, నిబంధనలను సులభంగా అర్థం చేసుకోవడానికి మరియు దరఖాస్తుకు అవసరమైన పత్రాలను ముందుగానే సిద్ధం చేసుకోవడానికి CivicConnect సహాయపడుతుంది.",
    aboutLearnMore: "మరింత తెలుసుకోండి →",
    aboutStatsTitle: "ప్లాట్‌ఫారమ్ ముఖ్యాంశాలు",
    aboutStat1: "49 ధృవీకరించబడిన కేంద్ర & రాష్ట్ర సంక్షేమ పథకాలు",
    aboutStat2: "మూడు భాషల్లో అందుబాటు: English, తెలుగు & हिन्दी",
    aboutStat3: "ప్రతి పథకానికి అవసరమైన పత్రాల జాబితా & అధికారిక లింకులు",
    aboutStat4: "గోప్యతకు ప్రాధాన్యం: ఆధార్, పాన్ లేదా బ్యాంక్ నంబర్లు సేకరించబడవు",
    aboutMissionHeading: "CivicConnect ను ఎందుకు నిర్మించాము",
    aboutMissionSub: "పౌరులకు మరియు ప్రభుత్వ సంక్షేమ పథకాలకు మధ్య ఉన్న అవగాహన అంతరాన్ని తగ్గించడం.",
    aboutCard1Title: "పారదర్శక నియమ ఆధారిత తనిఖీ",
    aboutCard1Desc:
      "వయసు, ఆదాయం, రాష్ట్రం, వృత్తి మరియు వర్గం ఆధారంగా ఏ నిబంధన సరిపోయిందో, ఏది సరిపోలేదో స్పష్టంగా చూపిస్తుంది.",
    aboutCard2Title: "ముందుగానే పత్రాల జాబితా",
    aboutCard2Desc:
      "ప్రతి అర్హత పథకానికి కావాల్సిన పత్రాల చెక్‌లిస్ట్ (రేషన్ కార్డు, ఆదాయ/కుల పత్రం, బ్యాంక్ పాస్‌బుక్) ఇక్కడ లభిస్తుంది.",
    aboutCard3Title: "గోప్యత & అధికారిక పోర్టల్ లింకులు",
    aboutCard3Desc:
      "సున్నితమైన గుర్తింపు పత్రాలు సేకరించకుండానే నేరుగా అధికారిక .gov.in / .nic.in పోర్టల్‌లకు మార్గనిర్దేశం చేస్తుంది.",
    aboutCoverageTitle: "ఏయే వర్గాలు మరియు పౌరులు కవర్ చేయబడ్డారు?",
    aboutCov1: "వృద్ధులు, వితంతువులు & దివ్యాంగులు (IGNOAPS, ఆసరా/చేయూత, IGNWPS, IGNDPS, NTR భరోసా)",
    aboutCov2: "రైతులు & గ్రామీణ కార్మికులు (PM-KISAN, PMFBY, KCC, PM-KMY, రైతు భరోసా, MGNREGS)",
    aboutCov3: "విద్యార్థులు & యువత (NMMSS, PM-USP, SC/ST/OBC స్కాలర్‌షిప్, ePASS, PMKVY, యువ నిధి)",
    aboutCov4: "మహిళలు & బాలికల సంక్షేమం (మహాలక్ష్మి, ఉజ్వల 2.0, PMMVY, JSY, సుకన్య సమృద్ధి, గృహ లక్ష్మి)",
    aboutCov5: "చేతివృత్తిదారులు & స్వయం ఉపాధిదారులు (పీఎం విశ్వకర్మ, SVANidhi, ముద్రా, PM-SYM, రాజీవ్ యువ వికాసం)",
    aboutCov6: "గృహ నిర్మాణం, ఆరోగ్యం & బీమా (PM-JAY, రాజీవ్ ఆరోగ్యశ్రీ, PMAY-G/U, ఇందిరమ్మ ఇండ్లు, గృహ జ్యోతి)",

    // Sign In / Register Page
    authHeading: "పౌర ఖాతా",
    authSubheading:
      "మీ అర్హత ప్రొఫైల్‌ను సేవ్ చేసుకోవడానికి సైన్ ఇన్ లేదా రిజిస్టర్ చేయండి. ఆధార్ లేదా సున్నితమైన ఐడీలు అవసరం లేదు.",
    authSignedInBadge: "సైన్ ఇన్ అయ్యారు",
    authSavedProfileTitle: "సేవ్ చేసిన అర్హత ప్రొఫైల్:",
    authViewSavedResults: "నా అర్హత ఫలితాలు చూడండి",
    authTabLogin: "సైన్ ఇన్",
    authTabRegister: "ఖాతా సృష్టించండి",
    authLabelName: "పూర్తి పేరు",
    authPlaceholderName: "ఉదా: అనిత రెడ్డి",
    authLabelEmail: "ఇమెయిల్ లేదా మొబైల్ / యూజర్‌నేమ్",
    authPlaceholderEmail: "ఉదా: citizen@example.com లేదా 9876543210",
    authLabelPassword: "పాస్‌వర్డ్",
    authPlaceholderPassword: "మీ పాస్‌వర్డ్ నమోదు చేయండి",
    authLabelPasswordMin: "పాస్‌వర్డ్ (కనీసం 6 అక్షరాలు)",
    authPlaceholderPasswordMin: "కనీసం 6 అక్షరాలు",
    authLoginBtn: "సైన్ ఇన్ చేయండి",
    authRegisterBtn: "ఖాతా సృష్టించండి",
    authErrorRequired: "దయచేసి ఇమెయిల్/యూజర్‌నేమ్ మరియు పాస్‌వర్డ్ నమోదు చేయండి.",
    authErrorRegister: "దయచేసి పేరు, ఇమెయిల్/యూజర్‌నేమ్ మరియు కనీసం 6 అక్షరాల పాస్‌వర్డ్ ఇవ్వండి.",

    // Profile Page
    profileHeading: "పౌరుని అర్హత ప్రొఫైల్",
    profileSubheading:
      "క్రింది వివరాలను పూరించండి. లోపించిన సమాచారం ఎలా గుర్తించబడుతుందో చూడటానికి కొన్ని ఫీల్డ్‌లను ఖాళీగా ఉంచవచ్చు.",
    sampleBtn: "నమూనా పౌరుడు (వయసు 65, తెలంగాణ)",
    clearBtn: "ఫారం క్లియర్ చేయండి",
    labelAge: "వయసు (సంవత్సరాలు)",
    labelGender: "లింగం",
    labelState: "రాష్ట్రం / కేంద్రపాలిత ప్రాంతం",
    labelDistrict: "జిల్లా",
    labelIncome: "కుటుంబ వార్షిక ఆదాయం (₹)",
    labelOccupation: "ప్రధాన వృత్తి",
    labelResidence: "నివాస ప్రాంతం",
    labelCategory: "సామాజిక వర్గం (ఐచ్ఛికం)",
    hintIncome: "కుటుంబ మొత్తం వార్షిక ఆదాయాన్ని రూపాయలలో నమోదు చేయండి (ఉదా: 120000)",
    hintDistrict: "జిల్లా పేరును నమోదు చేయండి లేదా ఎంచుకోండి (ఉదా: హైదరాబాద్, వరంగల్)",
    selectPlaceholder: "-- ఎంచుకోండి --",
    submitBtn: "అర్హతను తనిఖీ చేయండి",
    checkingBtn: "తనిఖీ జరుగుతోంది...",

    // Results Page
    resultsHeading: "అర్హత తనిఖీ ఫలితాలు",
    resultsSubheading:
      "ధృవీకరించబడిన పథక నియమాల ఆధారంగా పారదర్శకంగా విశ్లేషించబడిన ఫలితాలు.",
    editProfileBtn: "వివరాలు మార్చండి",
    statPotential: "సంభావ్య అర్హత పథకాలు",
    statMissing: "అదనపు సమాచారం అవసరం",
    statNotMatching: "అర్హత లేనివి",
    tabAll: "అన్ని పథకాలు",
    tabMatch: "సంభావ్య అర్హత",
    tabMissing: "సమాచారం అవసరం",
    tabFail: "అర్హత లేనివి",
    statusMatch: "సంభావ్య అర్హత ఉంది — ప్రభుత్వ శాఖ వద్ద ధృవీకరించండి",
    statusMissing: "మరింత సమాచారం అవసరం",
    statusFail: "నిబంధనలకు సరిపోలేదు",
    matchedHeading: "సరిపోయిన నిబంధనలు",
    missingHeading: "లోపించిన సమాచారం",
    failedHeading: "సరిపోని నిబంధనలు",
    manualHeading: "శాఖాపరమైన ధృవీకరణ గమనికలు",
    viewDetailsBtn: "పూర్తి వివరాలు చూడండి",
    applyOfficialBtn: "అధికారిక పోర్టల్",
    noProfileTitle: "ఇంకా పౌర వివరాలు నమోదు చేయలేదు",
    noProfileDesc: "పథకాల అర్హతను తనిఖీ చేయడానికి దయచేసి ప్రొఫైల్ ఫారం పూరించండి.",

    // Scheme Detail Page
    backToResults: "← ఫలితాలకు వెళ్ళండి",
    backToHome: "← హోమ్ పేజీకి వెళ్ళండి",
    benefitsHeading: "ప్రభుత్వ ప్రయోజనాలు",
    rulesHeading: "అర్హత నిబంధనలు",
    documentsHeading: "అవసరమైన పత్రాలు",
    exceptionsHeading: "మినహాయింపులు & ధృవీకరణ గమనికలు",
    officialApplyBtn: "అధికారిక పోర్టల్‌లో దరఖాస్తు / తనిఖీ చేయండి",
    sourceLabel: "అధికారిక మూలం",
    verifiedLabel: "చివరిసారి ధృవీకరించిన తేదీ",
    regionLabel: "వర్తించే ప్రాంతం",
    docsToApplyHeading: "దరఖాస్తు చేయడానికి అవసరమైన పత్రాలు",
    searchPlaceholder: "పథకం పేరు, ప్రయోజనం లేదా పత్రం ద్వారా వెతకండి...",
    allRegionsOption: "అన్ని ప్రాంతాలు",
    allCategoriesOption: "అన్ని విభాగాలు",
    schemesAvailableLabel: "పథకాలు",
    noMatchingSchemes: "ప్రస్తుత శోధన లేదా ఫిల్టర్లకు సరిపోయే పథకాలు లేవు.",
  },
  hi: {
    brandSubtitle: "स्थानीय नागरिक एवं कल्याण योजना मार्गदर्शक",
    navHome: "होम",
    navCheck: "पात्रता जांचें",
    navResults: "परिणाम",
    navAbout: "हमारे बारे में",
    navAuth: "साइन इन / रजिस्टर",
    navLogout: "साइन आउट",
    heroBadge: "नियम-आधारित पारदर्शी कल्याण योजना जांच",
    heroTitle: "वे सरकारी योजनाएं खोजें जिनके लिए आप पात्र हो सकते हैं",
    heroDesc:
      "बुनियादी नागरिक विवरण दर्ज करें, सत्यापित केंद्र और राज्य कल्याण योजनाओं में अपनी संभावित पात्रता देखें, छूटे हुए मानदंड जानें और आवेदन के लिए आवश्यक दस्तावेज देखें।",
    heroStartBtn: "पात्रता जांच शुरू करें",
    heroBrowseBtn: "सत्यापित योजनाएं देखें",
    heroCardTitle: "CivicConnect क्या जांचता है",
    heroPoint1: "आयु, लिंग, राज्य और जिले का विवरण",
    heroPoint2: "वार्षिक पारिवारिक आय और ग्रामीण/शहरी नियम",
    heroPoint3: "व्यवसाय, अपवर्जन और अनुपलब्ध जानकारी",
    heroPoint4: "आधिकारिक आवेदन पोर्टल और दस्तावेजों की सूची",
    howTitle: "यह कैसे काम करता है",
    howSubtitle: "सरल 3-चरणीय पारदर्शी नियम मूल्यांकन — कोई अनुमान नहीं।",
    step1Title: "1. नागरिक प्रोफ़ाइल दर्ज करें",
    step1Desc:
      "आयु, राज्य, आय और व्यवसाय जैसे बुनियादी सामाजिक-आर्थिक विवरण साझा करें। कोई आधार नंबर नहीं लिया जाता।",
    step2Title: "2. नियम-आधारित जांच",
    step2Desc:
      "हमारा पायथन इंजन प्रत्येक योजना की आधिकारिक शर्तों की एक-एक करके जांच करता है और छूटी हुई जानकारी दिखाता है।",
    step3Title: "3. समीक्षा करें और आधिकारिक आवेदन करें",
    step3Desc:
      "स्पष्ट कारण, आवश्यक दस्तावेज और सरकारी आधिकारिक पोर्टल के सीधे लिंक प्राप्त करें।",
    schemesTitle: "सत्यापित योजना सूची",
    schemesSubtitle: "CivicConnect SQLite डेटाबेस से लाइव लोड किया गया",
    disclaimerText:
      "महत्वपूर्ण: CivicConnect केवल सांकेतिक जांच प्रदान करता है और आधिकारिक स्वीकृति जारी नहीं करता। कृपया अंतिम पात्रता की पुष्टि संबंधित सरकारी विभाग से करें।",
    footerLeft: "CivicConnect MVP • पारदर्शी नागरिक एवं कल्याण मार्गदर्शक",
    footerRight: "कोई आधार या संवेदनशील आईडी संग्रहीत नहीं",

    // About Page & Section
    aboutBadge: "पारदर्शी नागरिक जन-उपयोगी सेवा",
    aboutTitle: "CivicConnect के बारे में",
    aboutLead:
      "CivicConnect भारत भर के नागरिकों को केंद्र और राज्य कल्याण योजनाओं की पहचान करने, सरल भाषा में पात्रता नियम समझने और सरकारी पोर्टल या सेवा केंद्र पर जाने से पहले आवश्यक दस्तावेज तैयार करने में मदद करता है।",
    aboutLearnMore: "और जानें →",
    aboutStatsTitle: "प्लेटफ़ॉर्म की मुख्य विशेषताएं",
    aboutStat1: "49 सत्यापित केंद्र और राज्य कल्याण योजनाएं",
    aboutStat2: "त्रिभाषी इंटरफ़ेस: English, తెలుగు और हिन्दी",
    aboutStat3: "प्रत्येक योजना के लिए दस्तावेज़ सूची और आधिकारिक पोर्टल लिंक",
    aboutStat4: "गोपनीयता प्रथम: कोई आधार, पैन या बैंक नंबर एकत्र नहीं",
    aboutMissionHeading: "हमने CivicConnect क्यों बनाया",
    aboutMissionSub: "नागरिकों और सत्यापित सरकारी कल्याण योजनाओं के बीच जागरूकता की खाई को पाटना।",
    aboutCard1Title: "स्पष्ट नियम, कोई अंधाधुंध अनुमान नहीं",
    aboutCard1Desc:
      "प्रत्येक पात्रता जांच नियम-आधारित है ताकि आप देख सकें कि आयु, आय, राज्य, व्यवसाय या श्रेणी की कौन-सी शर्त पूरी हुई या अधूरी है।",
    aboutCard2Title: "पहले से तैयार दस्तावेज़ सूची",
    aboutCard2Desc:
      "प्रत्येक योजना के साथ आवश्यक दस्तावेजों (राशन कार्ड, आय/जाति प्रमाण पत्र, बैंक पासबुक, भूमि रिकॉर्ड) की स्पष्ट सूची दिखाई जाती है।",
    aboutCard3Title: "गोपनीयता और सीधे आधिकारिक पोर्टल",
    aboutCard3Desc:
      "CivicConnect कभी भी आधार या संवेदनशील वित्तीय आईडी एकत्र नहीं करता और अंतिम आवेदन के लिए सीधे आधिकारिक .gov.in / .nic.in पोर्टल पर भेजता है।",
    aboutCoverageTitle: "कौन-कौन से वर्ग और नागरिक शामिल हैं?",
    aboutCov1: "वरिष्ठ नागरिक, विधवाएं और दिव्यांगजन (IGNOAPS, आसरा/चेयुता, IGNWPS, IGNDPS, एनटीआर भरोसा)",
    aboutCov2: "किसान और ग्रामीण श्रमिक (PM-KISAN, PMFBY, KCC, PM-KMY, रायथु भरोसा, MGNREGS)",
    aboutCov3: "छात्र और युवा (NMMSS, PM-USP, SC/ST/OBC पोस्ट-मैट्रिक, AICTE प्रगति, ePASS, PMKVY, युवा निधि)",
    aboutCov4: "महिला और बालिका कल्याण (महालक्ष्मी, उज्ज्वला 2.0, PMMVY, JSY, सुकन्या समृद्धि, गृह लक्ष्मी, लाडकी बहिण)",
    aboutCov5: "कारीगर, रेहड़ी-पटरी वाले और स्वरोजगार (पीएम विश्वकर्मा, SVANidhi, मुद्रा, PM-SYM, राजीव युवा विकासम)",
    aboutCov6: "आवास, स्वास्थ्य और बीमा (AB PM-JAY, राजीव आरोग्यश्री, PMAY-G/U, इंदिरम्मा इंद्लु, गृह ज्योति, पीएम सूर्य घर)",

    // Sign In / Register Page
    authHeading: "नागरिक खाता",
    authSubheading:
      "अपनी नागरिक पात्रता प्रोफ़ाइल सहेजने के लिए साइन इन या रजिस्टर करें। कोई आधार या संवेदनशील आईडी आवश्यक नहीं है।",
    authSignedInBadge: "साइन इन किया हुआ",
    authSavedProfileTitle: "सहेजी गई पात्रता प्रोफ़ाइल:",
    authViewSavedResults: "मेरे पात्रता परिणाम देखें",
    authTabLogin: "साइन इन",
    authTabRegister: "खाता बनाएं",
    authLabelName: "पूरा नाम",
    authPlaceholderName: "उदा. अनिता रेड्डी",
    authLabelEmail: "ईमेल या मोबाइल / यूज़रनेम",
    authPlaceholderEmail: "उदा. citizen@example.com या 9876543210",
    authLabelPassword: "पासवर्ड",
    authPlaceholderPassword: "अपना पासवर्ड दर्ज करें",
    authLabelPasswordMin: "पासवर्ड (न्यूनतम 6 अक्षर)",
    authPlaceholderPasswordMin: "कम से कम 6 अक्षर",
    authLoginBtn: "साइन इन करें",
    authRegisterBtn: "खाता बनाएं",
    authErrorRequired: "कृपया अपना ईमेल/यूज़रनेम और पासवर्ड दर्ज करें।",
    authErrorRegister: "कृपया नाम, ईमेल/यूज़रनेम और कम से कम 6 अक्षरों का पासवर्ड दर्ज करें।",

    // Profile Page
    profileHeading: "नागरिक पात्रता प्रोफ़ाइल",
    profileSubheading:
      "नीचे विवरण भरें। यह देखने के लिए कि CivicConnect छूटी हुई जानकारी कैसे पहचानता है, आप कुछ फ़ील्ड खाली छोड़ सकते हैं।",
    sampleBtn: "नमूना नागरिक भरें (आयु 65, तेलंगाना)",
    clearBtn: "फ़ॉर्म साफ़ करें",
    labelAge: "आयु (वर्ष)",
    labelGender: "लिंग",
    labelState: "राज्य / केंद्र शासित प्रदेश",
    labelDistrict: "जिला",
    labelIncome: "वार्षिक पारिवारिक आय (₹)",
    labelOccupation: "मुख्य व्यवसाय",
    labelResidence: "निवास क्षेत्र",
    labelCategory: "सामाजिक वर्ग (वैकल्पिक)",
    hintIncome: "परिवार की कुल वार्षिक आय रुपये में दर्ज करें (उदा. 120000)",
    hintDistrict: "जिले का नाम लिखें या चुनें (उदा. हैदराबाद, वारंगल)",
    selectPlaceholder: "-- चुनें --",
    submitBtn: "पात्रता जांचें",
    checkingBtn: "योजनाओं की जांच हो रही है...",

    // Results Page
    resultsHeading: "पात्रता जांच परिणाम",
    resultsSubheading:
      "सत्यापित योजना मानदंडों के विरुद्ध पारदर्शी नियम-आधारित शर्तों का उपयोग करके मूल्यांकन किया गया।",
    editProfileBtn: "नागरिक प्रोफ़ाइल संपादित करें",
    statPotential: "संभावित पात्र योजनाएं",
    statMissing: "अधिक जानकारी आवश्यक",
    statNotMatching: "मानदंड पूर्ण नहीं",
    tabAll: "सभी योजनाएं",
    tabMatch: "संभावित पात्र",
    tabMissing: "जानकारी आवश्यक",
    tabFail: "अपूर्ण मानदंड",
    statusMatch: "संभावित रूप से पात्र — विभाग से सत्यापित करें",
    statusMissing: "अधिक जानकारी की आवश्यकता है",
    statusFail: "मानदंड पूरे नहीं हुए",
    matchedHeading: "संतुष्ट मानदंड",
    missingHeading: "अनुपलब्ध जानकारी",
    failedHeading: "अपूर्ण शर्तें",
    manualHeading: "विभाग सत्यापन नोट्स",
    viewDetailsBtn: "योजना विवरण देखें",
    applyOfficialBtn: "आधिकारिक पोर्टल",
    noProfileTitle: "अभी तक कोई नागरिक प्रोफ़ाइल सबमिट नहीं की गई",
    noProfileDesc: "योजना पात्रता जांचने के लिए कृपया नागरिक प्रोफ़ाइल फ़ॉर्म भरें।",

    // Scheme Detail Page
    backToResults: "← परिणामों पर वापस जाएं",
    backToHome: "← होम पेज पर वापस जाएं",
    benefitsHeading: "सरकारी लाभ",
    rulesHeading: "पात्रता नियम एवं शर्तें",
    documentsHeading: "आवश्यक दस्तावेज़",
    exceptionsHeading: "अपवाद एवं सत्यापन नोट्स",
    officialApplyBtn: "आधिकारिक पोर्टल पर आवेदन / सत्यापन करें",
    sourceLabel: "आधिकारिक स्रोत",
    verifiedLabel: "अंतिम सत्यापन",
    regionLabel: "लागू क्षेत्र",
    docsToApplyHeading: "आवेदन के लिए आवश्यक दस्तावेज़",
    searchPlaceholder: "नाम, लाभ या दस्तावेज़ द्वारा योजना खोजें...",
    allRegionsOption: "सभी क्षेत्र",
    allCategoriesOption: "सभी श्रेणियां",
    schemesAvailableLabel: "योजनाएं",
    noMatchingSchemes: "वर्तमान खोज या फ़िल्टर से कोई योजना मेल नहीं खाती।",
  },
};

function getLanguage() {
  return localStorage.getItem("civicconnect_lang") || "en";
}

function setLanguage(lang) {
  localStorage.setItem("civicconnect_lang", lang);
  applyTranslations();
  window.dispatchEvent(new CustomEvent("civicconnect:langchange", { detail: { lang } }));
}

function t(key) {
  const lang = getLanguage();
  return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
}

function escapeHtml(value) {
  if (value === null || value === undefined) return "";
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function pickLocalized(item, field, lang) {
  if (lang === "te" && item[`${field}_te`]) return item[`${field}_te`];
  if (lang === "hi" && item[`${field}_hi`]) return item[`${field}_hi`];
  return item[field];
}

function pickLocalizedList(item, field, lang) {
  if (lang === "te" && Array.isArray(item[`${field}_te`]) && item[`${field}_te`].length) {
    return item[`${field}_te`];
  }
  if (lang === "hi" && Array.isArray(item[`${field}_hi`]) && item[`${field}_hi`].length) {
    return item[`${field}_hi`];
  }
  return item[field] || [];
}

/* --- Auth Session Helpers --- */
function getAuthToken() {
  return localStorage.getItem("civicconnect_token") || "";
}

function getStoredUser() {
  try {
    const raw = localStorage.getItem("civicconnect_user");
    return raw ? JSON.parse(raw) : null;
  } catch (_) {
    return null;
  }
}

function saveAuthSession(token, user) {
  localStorage.setItem("civicconnect_token", token);
  localStorage.setItem("civicconnect_user", JSON.stringify(user));
  updateNavAuthUI(user);
}

function clearAuthSession() {
  localStorage.removeItem("civicconnect_token");
  localStorage.removeItem("civicconnect_user");
  updateNavAuthUI(null);
}

function updateNavAuthUI(user) {
  const authLink = document.getElementById("nav-auth-link");
  const userMenu = document.getElementById("nav-user-menu");
  const userNameEl = document.getElementById("nav-user-name");
  if (!authLink || !userMenu) return;

  if (user && user.full_name) {
    authLink.style.display = "none";
    userMenu.style.display = "inline-flex";
    if (userNameEl) {
      userNameEl.textContent = user.full_name;
    }
  } else {
    authLink.style.display = "inline-block";
    userMenu.style.display = "none";
  }
}

async function fetchCurrentUser() {
  const token = getAuthToken();
  if (!token) {
    updateNavAuthUI(null);
    return null;
  }
  try {
    const res = await fetch("/api/auth/me", {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) {
      clearAuthSession();
      return null;
    }
    const user = await res.json();
    localStorage.setItem("civicconnect_user", JSON.stringify(user));
    updateNavAuthUI(user);
    return user;
  } catch (_) {
    const cached = getStoredUser();
    updateNavAuthUI(cached);
    return cached;
  }
}

async function logoutUser() {
  const token = getAuthToken();
  if (token) {
    try {
      await fetch("/api/auth/logout", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
      });
    } catch (_) {
      // ignore network error on logout
    }
  }
  clearAuthSession();
}

function initNavAuth() {
  updateNavAuthUI(getStoredUser());
  fetchCurrentUser();
  document.getElementById("nav-logout-btn")?.addEventListener("click", async () => {
    await logoutUser();
    if (window.location.pathname.endsWith("auth.html")) {
      window.location.reload();
    }
  });
}

function applyTranslations() {
  const lang = getLanguage();
  document.documentElement.lang = lang === "te" || lang === "hi" ? lang : "en";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (key) {
      el.textContent = t(key);
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (key) {
      el.setAttribute("placeholder", t(key));
    }
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });
}

function initLanguageButtons() {
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      setLanguage(btn.dataset.lang);
    });
  });
  applyTranslations();
}

function renderDocumentsPanel(docs, openByDefault = false) {
  if (!docs || docs.length === 0) return "";
  return `
    <details class="documents-panel"${openByDefault ? " open" : ""}>
      <summary>
        <span>📄 ${escapeHtml(t("docsToApplyHeading"))} (${docs.length})</span>
      </summary>
      <ul class="documents-list">
        ${docs.map((doc) => `<li>${escapeHtml(doc)}</li>`).join("")}
      </ul>
    </details>
  `;
}

async function renderHomeCatalogue() {
  const container = document.getElementById("home-schemes-list");
  if (!container) return;

  const searchInput = document.getElementById("home-search-input");
  const regionFilter = document.getElementById("home-region-filter");
  const categoryFilter = document.getElementById("home-category-filter");
  const countBadge = document.getElementById("home-schemes-count");

  try {
    const res = await fetch("/api/schemes");
    if (!res.ok) throw new Error("Failed to load schemes");
    const schemes = await res.json();

    const populateDropdowns = () => {
      if (regionFilter) {
        const selectedRegion = regionFilter.value || "all";
        const regions = [...new Set(schemes.map((s) => s.region).filter(Boolean))].sort((a, b) =>
          a === "All India" ? -1 : b === "All India" ? 1 : a.localeCompare(b)
        );
        regionFilter.innerHTML =
          `<option value="all">${escapeHtml(t("allRegionsOption"))}</option>` +
          regions.map((r) => `<option value="${escapeHtml(r)}">${escapeHtml(r)}</option>`).join("");
        regionFilter.value = regions.includes(selectedRegion) ? selectedRegion : "all";
      }

      if (categoryFilter) {
        const selectedCat = categoryFilter.value || "all";
        const categories = [...new Set(schemes.map((s) => s.category_tag).filter(Boolean))].sort();
        categoryFilter.innerHTML =
          `<option value="all">${escapeHtml(t("allCategoriesOption"))}</option>` +
          categories.map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join("");
        categoryFilter.value = categories.includes(selectedCat) ? selectedCat : "all";
      }
    };

    const renderCards = () => {
      const lang = getLanguage();
      const query = (searchInput?.value || "").trim().toLowerCase();
      const selectedRegion = regionFilter?.value || "all";
      const selectedCat = categoryFilter?.value || "all";

      const filtered = schemes.filter((scheme) => {
        if (selectedRegion !== "all" && scheme.region !== selectedRegion) return false;
        if (selectedCat !== "all" && scheme.category_tag !== selectedCat) return false;
        if (!query) return true;
        const searchable = [
          scheme.name,
          scheme.name_te,
          scheme.name_hi,
          scheme.description,
          scheme.description_te,
          scheme.description_hi,
          scheme.category_tag,
          scheme.region,
          ...(scheme.documents || []),
          ...(scheme.documents_te || []),
          ...(scheme.documents_hi || []),
        ]
          .join(" ")
          .toLowerCase();
        return searchable.includes(query);
      });

      if (countBadge) {
        countBadge.style.display = "inline-block";
        countBadge.textContent = `${filtered.length} / ${schemes.length} ${t("schemesAvailableLabel")}`;
      }

      if (filtered.length === 0) {
        container.innerHTML = `<div class="empty-state" style="grid-column: 1 / -1;"><p>${escapeHtml(
          t("noMatchingSchemes")
        )}</p></div>`;
        return;
      }

      container.innerHTML = filtered
        .map((scheme) => {
          const title = pickLocalized(scheme, "name", lang);
          const desc = pickLocalized(scheme, "description", lang);
          const cat = pickLocalized(scheme, "category_tag", lang);
          const docs = pickLocalizedList(scheme, "documents", lang);

          return `
            <article class="card">
              <div class="result-meta">
                <span class="badge badge-region">${escapeHtml(scheme.region)}</span>
                ${cat ? `<span class="badge badge-cat">${escapeHtml(cat)}</span>` : ""}
              </div>
              <h3>${escapeHtml(title)}</h3>
              <p style="margin-bottom: 14px;">${escapeHtml(desc)}</p>
              ${renderDocumentsPanel(docs, false)}
              <div class="result-actions">
                <a class="btn btn-navy btn-sm" href="scheme.html?id=${scheme.id}">
                  ${escapeHtml(t("viewDetailsBtn"))}
                </a>
                <a class="btn btn-secondary btn-sm" href="${escapeHtml(scheme.official_url)}" target="_blank" rel="noopener noreferrer">
                  ${escapeHtml(t("applyOfficialBtn"))} ↗
                </a>
              </div>
            </article>
          `;
        })
        .join("");
    };

    populateDropdowns();
    renderCards();
    searchInput?.addEventListener("input", renderCards);
    regionFilter?.addEventListener("change", renderCards);
    categoryFilter?.addEventListener("change", renderCards);
    window.addEventListener("civicconnect:langchange", () => {
      populateDropdowns();
      renderCards();
    });
  } catch (err) {
    container.innerHTML = `<div class="card"><p>Unable to load scheme catalogue. Ensure the FastAPI server is running.</p></div>`;
  }
}

function formatRuleSummary(rules, lang) {
  const lines = [];
  if (rules.universal_age_override) {
    lines.push(
      lang === "te"
        ? `${rules.universal_age_override} ఏళ్లు మరియు అంతకంటే ఎక్కువ వయసు వారికి ఆదాయ పరిమితి లేకుండా వర్తిస్తుంది`
        : lang === "hi"
        ? `${rules.universal_age_override}+ वर्ष के नागरिकों के लिए आय सीमा के बिना सार्वभौमिक कवरेज`
        : `Universal senior coverage for citizens aged ${rules.universal_age_override}+ (regardless of income)`
    );
  }
  if (rules.min_age !== undefined) {
    lines.push(
      lang === "te"
        ? `కనీస వయసు: ${rules.min_age} సంవత్సరాలు`
        : lang === "hi"
        ? `न्यूनतम आयु: ${rules.min_age} वर्ष`
        : `Minimum Age: ${rules.min_age} years`
    );
  }
  if (rules.max_age !== undefined) {
    lines.push(
      lang === "te"
        ? `గరిష్ట వయసు: ${rules.max_age} సంవత్సరాలు`
        : lang === "hi"
        ? `अधिकतम आयु: ${rules.max_age} वर्ष`
        : `Maximum Age: ${rules.max_age} years`
    );
  }
  if (rules.max_income !== undefined) {
    lines.push(
      lang === "te"
        ? `గరిష్ట వార్షిక ఆదాయం: ₹${Number(rules.max_income).toLocaleString("en-IN")}`
        : lang === "hi"
        ? `अधिकतम वार्षिक आय: ₹${Number(rules.max_income).toLocaleString("en-IN")}`
        : `Maximum Annual Income: ₹${Number(rules.max_income).toLocaleString("en-IN")}`
    );
  }
  if (rules.max_income_rural !== undefined || rules.max_income_urban !== undefined) {
    lines.push(
      lang === "te"
        ? `గరిష్ట ఆదాయం — గ్రామీణ: ₹${Number(rules.max_income_rural).toLocaleString("en-IN")} | పట్టణ: ₹${Number(rules.max_income_urban).toLocaleString("en-IN")}`
        : lang === "hi"
        ? `अधिकतम वार्षिक आय — ग्रामीण: ₹${Number(rules.max_income_rural).toLocaleString("en-IN")} | शहरी: ₹${Number(rules.max_income_urban).toLocaleString("en-IN")}`
        : `Maximum Annual Income — Rural: ₹${Number(rules.max_income_rural).toLocaleString("en-IN")} | Urban: ₹${Number(rules.max_income_urban).toLocaleString("en-IN")}`
    );
  }
  if (rules.state) {
    lines.push(
      lang === "te"
        ? `రాష్ట్రం: ${rules.state}`
        : lang === "hi"
        ? `राज्य: ${rules.state}`
        : `State: ${rules.state}`
    );
  }
  if (rules.residence) {
    lines.push(
      lang === "te"
        ? `నివాస ప్రాంతం: ${rules.residence.join(", ")}`
        : lang === "hi"
        ? `निवास क्षेत्र: ${rules.residence.join(", ")}`
        : `Residence: ${rules.residence.join(", ")}`
    );
  }
  if (rules.gender) {
    lines.push(
      lang === "te"
        ? `లింగం: ${rules.gender.join(", ")}`
        : lang === "hi"
        ? `पात्र लिंग: ${rules.gender.join(", ")}`
        : `Eligible Gender: ${rules.gender.join(", ")}`
    );
  }
  if (rules.occupation) {
    lines.push(
      lang === "te"
        ? `అవసరమైన వృత్తి: ${rules.occupation.join(", ")}`
        : lang === "hi"
        ? `आवश्यक व्यवसाय: ${rules.occupation.join(", ")}`
        : `Required Occupation: ${rules.occupation.join(", ")}`
    );
  }
  if (rules.excluded_occupations) {
    lines.push(
      lang === "te"
        ? `మినహాయించిన వృత్తులు: ${rules.excluded_occupations.join(", ")}`
        : lang === "hi"
        ? `अपवर्जित व्यवसाय: ${rules.excluded_occupations.join(", ")}`
        : `Excluded Occupations: ${rules.excluded_occupations.join(", ")}`
    );
  }
  if (rules.category) {
    const cats = Array.isArray(rules.category) ? rules.category : [rules.category];
    lines.push(
      lang === "te"
        ? `అర్హత గల సామాజిక వర్గం: ${cats.join(", ")}`
        : lang === "hi"
        ? `पात्र सामाजिक वर्ग: ${cats.join(", ")}`
        : `Eligible Social Category: ${cats.join(", ")}`
    );
  }
  return lines;
}

async function initSchemeDetailsPage() {
  const container = document.getElementById("scheme-detail-container");
  if (!container) return;

  const params = new URLSearchParams(window.location.search);
  const schemeId = params.get("id");
  if (!schemeId) {
    container.innerHTML = `<div class="empty-state"><h3>Missing Scheme ID</h3><p><a href="index.html">Return Home</a></p></div>`;
    return;
  }

  try {
    const res = await fetch(`/api/schemes/${encodeURIComponent(schemeId)}`);
    if (!res.ok) throw new Error("Scheme not found");
    const scheme = await res.json();

    const renderDetail = () => {
      const lang = getLanguage();
      const title = pickLocalized(scheme, "name", lang);
      const desc = pickLocalized(scheme, "description", lang);
      const cat = pickLocalized(scheme, "category_tag", lang);
      const benefits = pickLocalizedList(scheme, "benefits", lang);
      const documents = pickLocalizedList(scheme, "documents", lang);
      const rules = formatRuleSummary(scheme.eligibility_rules || {}, lang);
      const manualNotes = pickLocalizedList(
        scheme.eligibility_rules || {},
        "manual_verification_notes",
        lang
      );

      container.innerHTML = `
        <div class="detail-card">
          <div class="result-meta">
            <span class="badge badge-region">${escapeHtml(t("regionLabel"))}: ${escapeHtml(scheme.region)}</span>
            ${cat ? `<span class="badge badge-cat">${escapeHtml(cat)}</span>` : ""}
          </div>
          <h1 style="color: var(--primary); font-size: 1.75rem; margin-bottom: 10px;">${escapeHtml(title)}</h1>
          <p style="font-size: 1.02rem; color: var(--text-muted);">${escapeHtml(desc)}</p>

          <div class="detail-section">
            <h3>${escapeHtml(t("benefitsHeading"))}</h3>
            <ul class="detail-list">
              ${benefits.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
            </ul>
          </div>

          <div class="detail-section">
            <h3>${escapeHtml(t("rulesHeading"))}</h3>
            <ul class="detail-list">
              ${rules.map((r) => `<li>${escapeHtml(r)}</li>`).join("")}
            </ul>
          </div>

          <div class="detail-section">
            <h3>${escapeHtml(t("documentsHeading"))}</h3>
            <ul class="detail-list">
              ${documents.map((d) => `<li>${escapeHtml(d)}</li>`).join("")}
            </ul>
          </div>

          <div class="detail-section">
            <h3>${escapeHtml(t("exceptionsHeading"))}</h3>
            ${
              manualNotes.length
                ? `<ul class="detail-list" style="margin-bottom: 10px;">${manualNotes
                    .map((n) => `<li>${escapeHtml(n)}</li>`)
                    .join("")}</ul>`
                : ""
            }
            ${scheme.exceptions ? `<p style="color: var(--text-muted);">${escapeHtml(scheme.exceptions)}</p>` : ""}
          </div>

          <div class="detail-section" style="display: flex; gap: 12px; flex-wrap: wrap; align-items: center;">
            <a class="btn btn-primary" href="${escapeHtml(scheme.official_url)}" target="_blank" rel="noopener noreferrer">
              ${escapeHtml(t("officialApplyBtn"))} ↗
            </a>
            <a class="btn btn-secondary" href="profile.html">
              ${escapeHtml(t("heroStartBtn"))}
            </a>
          </div>

          <div class="meta-footer">
            <span><strong>${escapeHtml(t("sourceLabel"))}:</strong> <a href="${escapeHtml(scheme.source_url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(scheme.source_url)}</a></span>
            <span><strong>${escapeHtml(t("verifiedLabel"))}:</strong> ${escapeHtml(scheme.last_verified || "N/A")}</span>
          </div>
        </div>
      `;
    };

    renderDetail();
    window.addEventListener("civicconnect:langchange", renderDetail);
  } catch (err) {
    container.innerHTML = `<div class="empty-state"><h3>Scheme Not Found</h3><p>Please check the scheme link or return to the dashboard.</p><a class="btn btn-navy" href="index.html">Home</a></div>`;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initLanguageButtons();
  initNavAuth();
  renderHomeCatalogue();
  initSchemeDetailsPage();
});
