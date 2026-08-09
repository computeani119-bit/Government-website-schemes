/*
  schemes-data.js
  ----------------
  SAMPLE / PLACEHOLDER DATA. Replace with verified rules from official
  scheme guidelines before using this for real applications.

  Each scheme object follows this shape:

  {
    id: "unique-slug",
    name: "Scheme name",
    name_hi: "योजना का नाम",
    ministry: "Issuing ministry / department",
    ministry_hi: "जारी करने वाला मंत्रालय",
    description: "One-line plain description of what the scheme is for.",
    description_hi: "योजना का संक्षिप्त विवरण।",
    benefit: "What the applicant actually receives.",
    benefit_hi: "आवेदक को प्राप्त होने वाला लाभ।",
    applyLink: "https://... (official portal, if known)",

    eligibility: {
      minAge: number | null,
      maxAge: number | null,
      gender: "any" | "female" | "male",
      maxIncome: number | null,        // annual family income ceiling in INR
      occupation: ["student", "farmer", ...] | "any",
      area: ["rural","urban"] | "any",
      states: ["all"] | ["Bihar","Odisha",...],
      bplRequired: boolean,
      disabilityRequired: boolean,
      requiredDocuments: ["aadhaar", "income-certificate", ...]
    }
  }

  Document values must match the checkbox "value" attributes in index.html:
  aadhaar, income-certificate, caste-certificate, ration-card, bank-account,
  land-record, disability-certificate, domicile-certificate, marksheet, voter-id
*/

const SCHEMES = [
  {
    id: "pm-kisan",
    name: "PM-KISAN Income Support",
    name_hi: "पीएम-किसान सम्मान निधि (आय सहायता)",
    ministry: "Ministry of Agriculture & Farmers Welfare",
    ministry_hi: "कृषि एवं किसान कल्याण मंत्रालय",
    description: "Direct income support for landholding farmer families to help with agricultural and household needs.",
    description_hi: "भूमिधारक किसान परिवारों को कृषि और घरेलू जरूरतों के लिए प्रत्यक्ष आय सहायता।",
    benefit: "₹6,000 per year, paid in three instalments directly to bank account.",
    benefit_hi: "₹6,000 प्रति वर्ष, सीधे बैंक खाते में तीन किश्तों में भुगतान किया जाता है।",
    applyLink: "https://pmkisan.gov.in",
    eligibility: {
      minAge: 18, maxAge: null, gender: "any",
      maxIncome: null,
      occupation: ["farmer"],
      area: ["rural", "urban"],
      states: ["all"],
      bplRequired: false,
      disabilityRequired: false,
      requiredDocuments: ["aadhaar", "land-record", "bank-account"]
    }
  },
  {
    id: "pmay",
    name: "Pradhan Mantri Awas Yojana",
    name_hi: "प्रधानमंत्री आवास योजना (PMAY)",
    ministry: "Ministry of Housing & Urban Affairs",
    ministry_hi: "आवास और शहरी मामलों के मंत्रालय",
    description: "Assistance for construction or purchase of a pucca house for eligible low and middle income families.",
    description_hi: "योग्य कम और मध्यम आय वाले परिवारों के लिए पक्के घर के निर्माण या खरीद के लिए सहायता।",
    benefit: "Interest subsidy on home loan / direct construction assistance.",
    benefit_hi: "गृह ऋण पर ब्याज सब्सिडी / प्रत्यक्ष निर्माण सहायता।",
    applyLink: "https://pmaymis.gov.in",
    eligibility: {
      minAge: 18, maxAge: null, gender: "any",
      maxIncome: 1800000,
      occupation: "any",
      area: ["rural", "urban"],
      states: ["all"],
      bplRequired: false,
      disabilityRequired: false,
      requiredDocuments: ["aadhaar", "income-certificate", "bank-account"]
    }
  },
  {
    id: "national-scholarship",
    name: "National Means-cum-Merit Scholarship",
    name_hi: "राष्ट्रीय साधन-सह-योग्यता छात्रवृत्ति",
    ministry: "Ministry of Education",
    ministry_hi: "शिक्षा मंत्रालय",
    description: "Scholarship support for meritorious students from economically weaker sections to continue schooling.",
    description_hi: "आर्थिक रूप से कमजोर वर्गों के मेधावी छात्रों को स्कूली शिक्षा जारी रखने के लिए छात्रवृत्ति सहायता।",
    benefit: "₹12,000 per year until completion of school education.",
    benefit_hi: "स्कूली शिक्षा पूरी होने तक ₹12,000 प्रति वर्ष।",
    applyLink: "https://scholarships.gov.in",
    eligibility: {
      minAge: 13, maxAge: 20, gender: "any",
      maxIncome: 350000,
      occupation: ["student"],
      area: ["rural", "urban"],
      states: ["all"],
      bplRequired: false,
      disabilityRequired: false,
      requiredDocuments: ["aadhaar", "income-certificate", "marksheet", "bank-account"]
    }
  },
  {
    id: "sukanya-samriddhi",
    name: "Sukanya Samriddhi Yojana",
    name_hi: "सुकन्या समृद्धि योजना (SSY)",
    ministry: "Ministry of Finance",
    ministry_hi: "वित्त मंत्रालय",
    description: "Small savings scheme encouraging parents to build a fund for a girl child's education and marriage.",
    description_hi: "बालिका की शिक्षा और विवाह के लिए एक कोष बनाने के लिए माता-पिता को प्रोत्साहित करने वाली छोटी बचत योजना।",
    benefit: "High fixed interest rate on deposits, tax benefits on maturity.",
    benefit_hi: "जमा पर उच्च निश्चित ब्याज दर, परिपक्वता पर कर लाभ।",
    applyLink: "https://www.india.gov.in",
    eligibility: {
      minAge: 0, maxAge: 10, gender: "female",
      maxIncome: null,
      occupation: "any",
      area: ["rural", "urban"],
      states: ["all"],
      bplRequired: false,
      disabilityRequired: false,
      requiredDocuments: ["aadhaar", "domicile-certificate", "bank-account"]
    }
  },
  {
    id: "ayushman-bharat",
    name: "Ayushman Bharat (PM-JAY)",
    name_hi: "आयुष्मान भारत (पीएम-जन आरोग्य योजना)",
    ministry: "Ministry of Health & Family Welfare",
    ministry_hi: "स्वास्थ्य एवं परिवार कल्याण मंत्रालय",
    description: "Health insurance cover for hospitalisation for economically vulnerable families.",
    description_hi: "आर्थिक रूप से कमजोर परिवारों के लिए अस्पताल में भर्ती होने हेतु स्वास्थ्य बीमा कवर।",
    benefit: "Cashless health cover up to ₹5,00,000 per family per year.",
    benefit_hi: "प्रति परिवार प्रति वर्ष ₹5,00,000 तक का कैशलेस स्वास्थ्य कवर।",
    applyLink: "https://pmjay.gov.in",
    eligibility: {
      minAge: 0, maxAge: null, gender: "any",
      maxIncome: 250000,
      occupation: "any",
      area: ["rural", "urban"],
      states: ["all"],
      bplRequired: true,
      disabilityRequired: false,
      requiredDocuments: ["aadhaar", "ration-card"]
    }
  },
  {
    id: "disability-pension",
    name: "Indira Gandhi National Disability Pension Scheme",
    name_hi: "इंदिरा गांधी राष्ट्रीय विकलांगता पेंशन योजना",
    ministry: "Ministry of Rural Development",
    ministry_hi: "ग्रामीण विकास मंत्रालय",
    description: "Monthly pension support for persons with severe or multiple disabilities living below the poverty line.",
    description_hi: "गरीबी रेखा से नीचे रहने वाले गंभीर या बहु-विकलांग व्यक्तियों के लिए मासिक पेंशन सहायता।",
    benefit: "Monthly pension (amount varies by state top-up).",
    benefit_hi: "मासिक पेंशन (राज्य के टॉप-अप के अनुसार राशि भिन्न होती है)।",
    applyLink: "https://nsap.nic.in",
    eligibility: {
      minAge: 18, maxAge: 79, gender: "any",
      maxIncome: 200000,
      occupation: "any",
      area: ["rural", "urban"],
      states: ["all"],
      bplRequired: true,
      disabilityRequired: true,
      requiredDocuments: ["aadhaar", "disability-certificate", "ration-card", "bank-account"]
    }
  },
  {
    id: "stand-up-india",
    name: "Stand-Up India",
    name_hi: "स्टैंड-अप इंडिया",
    ministry: "Ministry of Finance",
    ministry_hi: "वित्त मंत्रालय",
    description: "Bank loans for setting up a greenfield enterprise, aimed at women and SC/ST entrepreneurs.",
    description_hi: "महिला और एससी/एसटी उद्यमियों के लिए एक नया उद्यम स्थापित करने हेतु बैंक ऋण।",
    benefit: "Loan between ₹10 lakh and ₹1 crore for a new business.",
    benefit_hi: "नए व्यवसाय के लिए ₹10 लाख से ₹1 करोड़ के बीच ऋण।",
    applyLink: "https://www.standupmitra.in",
    eligibility: {
      minAge: 18, maxAge: null, gender: "any",
      maxIncome: null,
      occupation: ["self-employed"],
      area: ["rural", "urban"],
      states: ["all"],
      bplRequired: false,
      disabilityRequired: false,
      requiredDocuments: ["aadhaar", "caste-certificate", "bank-account"]
    }
  },
  {
    id: "nsap-old-age",
    name: "National Old Age Pension Scheme",
    name_hi: "राष्ट्रीय वृद्धावस्था पेंशन योजना (IGNOAPS)",
    ministry: "Ministry of Rural Development",
    ministry_hi: "ग्रामीण विकास मंत्रालय",
    description: "Monthly pension for elderly citizens from households below the poverty line.",
    description_hi: "गरीबी रेखा से नीचे के परिवारों के बुजुर्ग नागरिकों के लिए मासिक पेंशन।",
    benefit: "Monthly pension (amount varies by state top-up).",
    benefit_hi: "मासिक पेंशन (राज्य के टॉप-अप के अनुसार राशि भिन्न होती है)।",
    applyLink: "https://nsap.nic.in",
    eligibility: {
      minAge: 60, maxAge: null, gender: "any",
      maxIncome: 200000,
      occupation: ["retired", "unemployed", "homemaker"],
      area: ["rural", "urban"],
      states: ["all"],
      bplRequired: true,
      disabilityRequired: false,
      requiredDocuments: ["aadhaar", "ration-card", "bank-account"]
    }
  },
  {
    id: "unemployment-allowance",
    name: "State Unemployment Allowance Scheme",
    name_hi: "राज्य बेरोजगारी भत्ता योजना",
    ministry: "State Labour Department (varies by state)",
    ministry_hi: "राज्य श्रम विभाग (राज्य के अनुसार भिन्न)",
    description: "Monthly allowance for registered job seekers who remain unemployed after graduation.",
    description_hi: "पंजीकृत नौकरी चाहने वालों के लिए मासिक भत्ता जो स्नातक होने के बाद भी बेरोजगार हैं।",
    benefit: "Monthly allowance until placement, subject to state rules.",
    benefit_hi: "प्लेसमेंट तक मासिक भत्ता, राज्य के नियमों के अधीन।",
    applyLink: "https://www.india.gov.in",
    eligibility: {
      minAge: 18, maxAge: 35, gender: "any",
      maxIncome: 300000,
      occupation: ["unemployed"],
      area: ["rural", "urban"],
      states: ["all"],
      bplRequired: false,
      disabilityRequired: false,
      requiredDocuments: ["aadhaar", "domicile-certificate", "marksheet", "bank-account"]
    }
  }
];

const INDIAN_STATES = [
  "Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh","Goa","Gujarat",
  "Haryana","Himachal Pradesh","Jharkhand","Karnataka","Kerala","Madhya Pradesh",
  "Maharashtra","Manipur","Meghalaya","Mizoram","Nagaland","Odisha","Punjab",
  "Rajasthan","Sikkim","Tamil Nadu","Telangana","Tripura","Uttar Pradesh",
  "Uttarakhand","West Bengal","Delhi (NCT)","Jammu & Kashmir","Ladakh",
  "Puducherry","Chandigarh"
];

const INDIAN_STATES_HI = [
  "आंध्र प्रदेश","अरुणाचल प्रदेश","असम","बिहार","छत्तीसगढ़","गोवा","गुजरात",
  "हरियाणा","हिमाचल प्रदेश","झारखंड","कर्नाटक","केरल","मध्य प्रदेश",
  "महाराष्ट्र","मणिपुर","मेघालय","मिजोरम","नागालैंड","ओडिशा","पंजाब",
  "राजस्थान","सिक्किम","तमिलनाडु","तेलंगाना","त्रिपुरा","उत्तर प्रदेश",
  "उत्तराखंड","पश्चिम बंगाल","दिल्ली (NCT)","जम्मू और कश्मीर","लद्दाख",
  "पुडुचेरी","चंडीगढ़"
];