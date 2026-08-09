/*
  schemes-data.js
  ----------------
  SAMPLE / PLACEHOLDER DATA. Replace with verified rules from official
  scheme guidelines before using this for real applications.

  Each scheme object follows this shape:

  {
    id: "unique-slug",
    name: "Scheme name",
    ministry: "Issuing ministry / department",
    description: "One-line plain description of what the scheme is for.",
    benefit: "What the applicant actually receives.",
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
    ministry: "Ministry of Agriculture & Farmers Welfare",
    description: "Direct income support for landholding farmer families to help with agricultural and household needs.",
    benefit: "₹6,000 per year, paid in three instalments directly to bank account.",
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
    ministry: "Ministry of Housing & Urban Affairs",
    description: "Assistance for construction or purchase of a pucca house for eligible low and middle income families.",
    benefit: "Interest subsidy on home loan / direct construction assistance.",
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
    ministry: "Ministry of Education",
    description: "Scholarship support for meritorious students from economically weaker sections to continue schooling.",
    benefit: "₹12,000 per year until completion of school education.",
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
    ministry: "Ministry of Finance",
    description: "Small savings scheme encouraging parents to build a fund for a girl child's education and marriage.",
    benefit: "High fixed interest rate on deposits, tax benefits on maturity.",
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
    ministry: "Ministry of Health & Family Welfare",
    description: "Health insurance cover for hospitalisation for economically vulnerable families.",
    benefit: "Cashless health cover up to ₹5,00,000 per family per year.",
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
    ministry: "Ministry of Rural Development",
    description: "Monthly pension support for persons with severe or multiple disabilities living below the poverty line.",
    benefit: "Monthly pension (amount varies by state top-up).",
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
    ministry: "Ministry of Finance",
    description: "Bank loans for setting up a greenfield enterprise, aimed at women and SC/ST entrepreneurs.",
    benefit: "Loan between ₹10 lakh and ₹1 crore for a new business.",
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
    ministry: "Ministry of Rural Development",
    description: "Monthly pension for elderly citizens from households below the poverty line.",
    benefit: "Monthly pension (amount varies by state top-up).",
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
    ministry: "State Labour Department (varies by state)",
    description: "Monthly allowance for registered job seekers who remain unemployed after graduation.",
    benefit: "Monthly allowance until placement, subject to state rules.",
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