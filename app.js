(() => {
  "use strict";

  /* ---------- Backend connection ---------- */
  const API_BASE = "https://setu-backend-0sc6.onrender.com";

  /* ---------- Localization Translations Dictionary ---------- */
  const TRANSLATIONS = {
    en: {
      "brand-mark": "सेतु",
      "brand-tag": "a bridge to the scheme you're already entitled to",
      "form-help": "Form help",
      "chat-welcome": "Namaste! I can help you fill this form. Ask me anything &mdash; for example, \"what is an income certificate?\" or \"where do I get a caste certificate?\"",
      "chat-placeholder": "Type your question&hellip;",
      "chat-send": "Send",
      "hero-eyebrow": "Government Scheme Eligibility &mdash; Form GS&#8209;01",
      "hero-title": "You may already<br>qualify for support.<br><span class=\"hero-em\">Let's check.</span>",
      "hero-sub": "Answer a short form once. We match your details against scheme eligibility rules and show exactly what you're entitled to, and what you're missing.",
      "hero-btn": "Start the eligibility check &rarr;",
      "meta-schemes": "schemes indexed",
      "meta-time": "to complete",
      "meta-data": "data stored on a server",
      "live-eyebrow": "Currently running",
      "live-title": "Ongoing government schemes",
      "live-sub": "Pulled from data.gov.in. This list isn't matched to you yet — run the eligibility check below for a personal result.",
      "live-loading": "Loading ongoing schemes&hellip;",
      "step1-title": "Identity",
      "step2-title": "Economic profile",
      "step3-title": "Documents held",
      "step1-legend": "Tell us who you are",
      "label-age": "Age",
      "placeholder-age": "e.g. 24",
      "label-gender": "Gender",
      "select-gender": "Select",
      "gender-female": "Female",
      "gender-male": "Male",
      "gender-other": "Other",
      "label-state": "State / UT",
      "select-state": "Select your state",
      "label-residence": "Residence",
      "select-residence": "Select",
      "residence-rural": "Rural",
      "residence-urban": "Urban",
      "label-category": "Social category",
      "select-category": "Select",
      "cat-general": "General",
      "cat-obc": "OBC",
      "cat-sc": "SC",
      "cat-st": "ST",
      "cat-minority": "Minority",
      "btn-next": "Next",
      "btn-back": "Back",
      "step2-legend": "Your economic &amp; occupational profile",
      "label-income": "Annual family income (₹)",
      "placeholder-income": "e.g. 180000",
      "label-occupation": "Primary occupation",
      "select-occupation": "Select",
      "occ-student": "Student",
      "occ-farmer": "Farmer / agricultural worker",
      "occ-unemployed": "Unemployed / job seeker",
      "occ-self-employed": "Self-employed / entrepreneur",
      "occ-organised": "Organised sector employee",
      "occ-unorganised": "Unorganised sector / daily wage worker",
      "occ-homemaker": "Homemaker",
      "occ-retired": "Retired",
      "check-disability": "I have a certified disability",
      "check-bpl": "My family holds a BPL / ration card",
      "step3-legend": "Documents you currently hold",
      "step3-hint": "Check everything you have on hand. Schemes below will tell you exactly which document is still missing.",
      "doc-aadhaar": "Aadhaar card",
      "doc-income": "Income certificate",
      "doc-caste": "Caste certificate",
      "doc-ration": "Ration / BPL card",
      "doc-bank": "Bank account (linked to Aadhaar)",
      "doc-land": "Land record / Khatauni",
      "doc-disability": "Disability certificate",
      "doc-domicile": "Domicile certificate",
      "doc-marksheet": "Latest marksheet",
      "doc-voter": "Voter ID",
      "btn-submit": "Check my eligibility &rarr;",
      "results-eyebrow": "Result of Form GS&#8209;01",
      "results-title": "Here's where you stand",
      "search-placeholder": "Search schemes&hellip;",
      "filter-all-ministries": "All Ministries",
      "tab-eligible": "Eligible",
      "tab-partial": "Missing document",
      "tab-ineligible": "Not eligible",
      "btn-restart": "Start over",
      "footer-reference": "Setu is a self-contained reference tool. Scheme data below is a starter sample &mdash; replace <code>schemes-data.js</code> with verified rules from official sources before relying on this for real applications.",
      "footer-fine": "Built with plain HTML, CSS and JavaScript. No frameworks, no server, no data leaves your browser."
    },
    hi: {
      "brand-mark": "सेतु",
      "brand-tag": "उन योजनाओं का सेतु जिसके आप पहले से ही हकदार हैं",
      "form-help": "फॉर्म में मदद",
      "chat-welcome": "नमस्ते! मैं इस फॉर्म को भरने में आपकी मदद कर सकता हूं। मुझसे कुछ भी पूछें &mdash; उदाहरण के लिए, \"आय प्रमाण पत्र क्या है?\" या \"जाति प्रमाण पत्र कहां से मिलता है?\"",
      "chat-placeholder": "अपना प्रश्न लिखें&hellip;",
      "chat-send": "भेजें",
      "hero-eyebrow": "सरकारी योजना पात्रता &mdash; फॉर्म GS&#8209;01",
      "hero-title": "आप पहले से ही<br>सहायता के पात्र हो सकते हैं।<br><span class=\"hero-em\">आइए जांचें।</span>",
      "hero-sub": "एक बार एक छोटा फॉर्म भरें। हम आपके विवरण का मिलान योजना पात्रता नियमों से करते हैं और दिखाते हैं कि आप किस चीज़ के हकदार हैं, और क्या कमी है।",
      "hero-btn": "पात्रता जांच शुरू करें &rarr;",
      "meta-schemes": "सूचीबद्ध योजनाएं",
      "meta-time": "पूरा करने में समय",
      "meta-data": "डेटा सर्वर पर स्टोर",
      "live-eyebrow": "वर्तमान में सक्रिय",
      "live-title": "सक्रिय सरकारी योजनाएं",
      "live-sub": "data.gov.in से प्राप्त। यह सूची अभी आपसे मेल नहीं खाती है — व्यक्तिगत परिणाम के लिए नीचे दी गई पात्रता जांच चलाएं।",
      "live-loading": "सक्रिय योजनाओं को लोड किया जा रहा है&hellip;",
      "step1-title": "पहचान",
      "step2-title": "आर्थिक स्थिति",
      "step3-title": "दस्तावेज़",
      "step1-legend": "हमें अपने बारे में बताएं",
      "label-age": "उम्र",
      "placeholder-age": "जैसे 24",
      "label-gender": "लिंग",
      "select-gender": "चुनें",
      "gender-female": "महिला",
      "gender-male": "पुरुष",
      "gender-other": "अन्य",
      "label-state": "राज्य / केंद्र शासित प्रदेश",
      "select-state": "अपना राज्य चुनें",
      "label-residence": "निवास स्थान",
      "select-residence": "चुनें",
      "residence-rural": "ग्रामीण",
      "residence-urban": "शहरी",
      "label-category": "सामाजिक श्रेणी",
      "select-category": "चुनें",
      "cat-general": "सामान्य",
      "cat-obc": "ओबीसी (OBC)",
      "cat-sc": "अनुसूचित जाति (SC)",
      "cat-st": "अनुसूचित जनजाति (ST)",
      "cat-minority": "अल्पसंख्यक",
      "btn-next": "आगे",
      "btn-back": "पीछे",
      "step2-legend": "आपकी आर्थिक और व्यावसायिक स्थिति",
      "label-income": "वार्षिक पारिवारिक आय (₹)",
      "placeholder-income": "जैसे 180000",
      "label-occupation": "मुख्य व्यवसाय",
      "select-occupation": "चुनें",
      "occ-student": "छात्र",
      "occ-farmer": "किसान / कृषि श्रमिक",
      "occ-unemployed": "बेरोजगार / नौकरी की तलाश में",
      "occ-self-employed": "स्व-नियोजित / उद्यमी",
      "occ-organised": "संगठित क्षेत्र के कर्मचारी",
      "occ-unorganised": "असंगठित क्षेत्र / दैनिक वेतनभोगी",
      "occ-homemaker": "गृहणी",
      "occ-retired": "सेवानिवृत्त",
      "check-disability": "मेरे पास प्रमाणित विकलांगता है",
      "check-bpl": "मेरे परिवार के पास बीपीएल / राशन कार्ड है",
      "step3-legend": "दस्तावेज़ जो आपके पास अभी उपलब्ध हैं",
      "step3-hint": "जो भी दस्तावेज़ आपके पास हैं, उन पर टिक करें। योजनाएं आपको बताएंगी कि कौन सा दस्तावेज़ अभी भी गायब है।",
      "doc-aadhaar": "आधार कार्ड",
      "doc-income": "आय प्रमाण पत्र",
      "doc-caste": "कास्ते प्रमाण पत्र",
      "doc-ration": "राशन / बीपीएल कार्ड",
      "doc-bank": "बैंक खाता (आधार से लिंक)",
      "doc-land": "भूमि रिकॉर्ड / खतौनी",
      "doc-disability": "विकलांगता प्रमाण पत्र",
      "doc-domicile": "मूल निवास प्रमाण पत्र",
      "doc-marksheet": "नवीनतम अंकतालिका",
      "doc-voter": "मतदाता पहचान पत्र (Voter ID)",
      "btn-submit": "मेरी पात्रता जांचें &rarr;",
      "results-eyebrow": "फॉर्म GS&#8209;01 का परिणाम",
      "results-title": "आपकी वर्तमान पात्रता स्थिति",
      "search-placeholder": "योजनाएं खोजें&hellip;",
      "filter-all-ministries": "सभी मंत्रालय",
      "tab-eligible": "योग्य (पात्र)",
      "tab-partial": "दस्तावेज़ की कमी",
      "tab-ineligible": "अपात्र",
      "btn-restart": "फिर से शुरू करें",
      "footer-reference": "सेतु एक आत्मनिर्भर संदर्भ उपकरण है। नीचे दी गई योजना की जानकारी एक नमूना है &mdash; वास्तविक उपयोग से पहले आधिकारिक स्रोतों से सत्यापित नियमों को <code>schemes-data.js</code> में बदलें।",
      "footer-fine": "साधारण HTML, CSS और JavaScript के साथ निर्मित। कोई फ्रेमवर्क नहीं, कोई सर्वर नहीं, कोई डेटा आपके ब्राउज़र से बाहर नहीं जाता है।"
    }
  };

  /* ---------- Global State Variables ---------- */
  let currentLang = localStorage.getItem("setu-lang") || "en";
  let currentTheme = localStorage.getItem("setu-theme") || "light";
  let currentTab = "eligible";
  let chatHistory = [];
  let chatOpen = false;

  /* ---------- Helper Functions ---------- */
  function updateThemeUI() {
    const sunIcon = document.querySelector(".sun-icon");
    const moonIcon = document.querySelector(".moon-icon");
    if (!sunIcon || !moonIcon) return; // Fail-safe check
    if (currentTheme === "dark") {
      sunIcon.style.display = "none";
      moonIcon.style.display = "block";
    } else {
      sunIcon.style.display = "block";
      moonIcon.style.display = "none";
    }
  }

  function translatePage(lang) {
    const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
    
    // Translate text content
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) {
        el.innerHTML = dict[key];
      }
    });

    // Translate placeholders
    document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (dict[key]) {
        el.setAttribute("placeholder", dict[key].replace(/&hellip;/g, "..."));
      }
    });
  }

  function populateStatesSelect(lang) {
    const stateSelect = document.getElementById("state");
    if (!stateSelect) return;
    const currentValue = stateSelect.value;
    
    // Clear previous options except the placeholder default option
    const defaultOpt = document.getElementById("stateDefaultOption");
    stateSelect.innerHTML = "";
    if (defaultOpt) {
      stateSelect.appendChild(defaultOpt);
    }
    
    // Check if states arrays are defined globally
    const engStates = typeof INDIAN_STATES !== "undefined" ? INDIAN_STATES : [];
    const hiStates = typeof INDIAN_STATES_HI !== "undefined" ? INDIAN_STATES_HI : [];
    const statesList = lang === "hi" ? hiStates : engStates;
    
    statesList.forEach((s, idx) => {
      const opt = document.createElement("option");
      opt.value = engStates[idx] || s; // Keep English key as the database value
      opt.textContent = s;
      stateSelect.appendChild(opt);
    });
    
    // Restore value if it was already selected
    if (currentValue) {
      stateSelect.value = currentValue;
    }
  }

  function translateOccupation(occ) {
    const dict = TRANSLATIONS[currentLang];
    return dict[`occ-${occ}`] || occ;
  }

  function translateState(state) {
    const engStates = typeof INDIAN_STATES !== "undefined" ? INDIAN_STATES : [];
    const hiStates = typeof INDIAN_STATES_HI !== "undefined" ? INDIAN_STATES_HI : [];
    const idx = engStates.indexOf(state);
    if (idx !== -1 && currentLang === "hi" && hiStates[idx]) {
      return hiStates[idx];
    }
    return state;
  }

  function docLabel(value) {
    const el = document.querySelector(`#docGrid input[value="${value}"]`);
    if (el) {
      const span = el.parentElement.querySelector("span");
      return span ? span.textContent.trim() : value;
    }
    return value;
  }

  /* ---------- Live / ongoing schemes ---------- */
  async function loadLiveSchemes() {
    const statusEl = document.getElementById("liveStatus");
    const listEl = document.getElementById("liveList");
    if (!statusEl || !listEl) return;
    
    try {
      const res = await fetch(`${API_BASE}/api/schemes/live`);
      if (!res.ok) throw new Error("backend not configured");
      const { schemes } = await res.json();

      if (!schemes || !schemes.length) {
        statusEl.textContent = currentLang === "hi" 
          ? "अभी तक कोई सक्रिय योजनाएँ प्राप्त नहीं हुईं। सर्वर कॉन्फ़िगरेशन की जाँच करें।" 
          : "No live schemes returned yet. Check server/.env configuration.";
        return;
      }

      listEl.innerHTML = "";
      schemes.slice(0, 12).forEach(s => {
        const card = document.createElement("article");
        card.className = "live-card";
        
        const nameText = s.name;
        const ministryText = s.ministry || "";
        const descText = s.description || "";
        const liveBadgeLabel = currentLang === "hi" ? "सक्रिय" : "Live";

        card.innerHTML = `
          <span class="live-badge">${liveBadgeLabel} &middot; ${s.source || "data.gov.in"}</span>
          <h3 class="live-card-name">${nameText}</h3>
          <p class="live-card-ministry">${ministryText}</p>
          <p class="live-card-desc">${descText}</p>
        `;
        listEl.appendChild(card);
      });
    } catch (err) {
      statusEl.textContent = currentLang === "hi"
        ? "सक्रिय योजनाओं को देखने के लिए बैकएंड कनेक्शन की आवश्यकता है — इसे स्थापित करने के लिए server/README.md देखें।"
        : "Ongoing schemes need a backend connection to show here — see server/README.md to set one up.";
    }
  }

  /* ---------- Chat widget functions ---------- */
  function addBubble(text, who) {
    const chatMessages = document.getElementById("chatMessages");
    if (!chatMessages) return null;
    const bubble = document.createElement("div");
    bubble.className = `chat-bubble ${who}`;
    bubble.textContent = text;
    chatMessages.appendChild(bubble);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    return bubble;
  }

  function currentFormContext() {
    const activeStep = document.querySelector(".form-step.active");
    return {
      currentStep: activeStep ? activeStep.querySelector(".step-legend")?.textContent : null,
      language: currentLang
    };
  }

  /* ---------- Matching engine ---------- */
  function evaluateScheme(scheme, profile) {
    const e = scheme.eligibility;
    const reasons = [];
    let hardFail = false;

    // Age
    if (e.minAge != null || e.maxAge != null) {
      const min = e.minAge ?? 0, max = e.maxAge ?? 200;
      if (profile.age >= min && profile.age <= max) {
        reasons.push({
          type: "ok",
          text: currentLang === "hi"
            ? `आयु ${profile.age} आवश्यक सीमा (${e.minAge ?? "0"}–${e.maxAge ?? "कोई सीमा नहीं"}) के भीतर है।`
            : `Age ${profile.age} is within the required range (${e.minAge ?? "0"}–${e.maxAge ?? "no limit"}).`
        });
      } else {
        reasons.push({
          type: "bad",
          text: currentLang === "hi"
            ? `आयु ${e.minAge ?? "0"} और ${e.maxAge ?? "कोई सीमा नहीं"} के बीच होनी चाहिए।`
            : `Age must be between ${e.minAge ?? "0"} and ${e.maxAge ?? "no limit"}.`
        });
        hardFail = true;
      }
    }

    // Gender
    if (e.gender && e.gender !== "any") {
      if (profile.gender === e.gender) {
        const genderLabel = currentLang === "hi" 
          ? (e.gender === "female" ? "महिला" : "पुरुष") 
          : e.gender;
        reasons.push({
          type: "ok",
          text: currentLang === "hi"
            ? `${genderLabel} आवेदकों के लिए उपलब्ध है।`
            : `Open to ${e.gender} applicants.`
        });
      } else {
        const genderLabel = currentLang === "hi" 
          ? (e.gender === "female" ? "महिला" : "पुरुष") 
          : e.gender;
        reasons.push({
          type: "bad",
          text: currentLang === "hi"
            ? `केवल ${genderLabel} आवेदकों के लिए सीमित है।`
            : `Restricted to ${e.gender} applicants.`
        });
        hardFail = true;
      }
    }

    // Income
    if (e.maxIncome != null) {
      if (profile.income <= e.maxIncome) {
        reasons.push({
          type: "ok",
          text: currentLang === "hi"
            ? `पारिवारिक आय ₹${e.maxIncome.toLocaleString("en-IN")} की सीमा के भीतर है।`
            : `Family income within ₹${e.maxIncome.toLocaleString("en-IN")} ceiling.`
        });
      } else {
        reasons.push({
          type: "bad",
          text: currentLang === "hi"
            ? `पारिवारिक आय ₹${e.maxIncome.toLocaleString("en-IN")} से अधिक नहीं होनी चाहिए।`
            : `Family income must not exceed ₹${e.maxIncome.toLocaleString("en-IN")}.`
        });
        hardFail = true;
      }
    }

    // Occupation
    if (e.occupation && e.occupation !== "any") {
      if (e.occupation.includes(profile.occupation)) {
        const occLabel = translateOccupation(profile.occupation);
        reasons.push({
          type: "ok",
          text: currentLang === "hi"
            ? `व्यवसाय मेल खाता है (${occLabel})।`
            : `Occupation matches (${profile.occupation}).`
        });
      } else {
        const translatedOccs = e.occupation.map(translateOccupation).join(", ");
        reasons.push({
          type: "bad",
          text: currentLang === "hi"
            ? `पात्र व्यवसाय: ${translatedOccs}।`
            : `Meant for: ${e.occupation.join(", ")}.`
        });
        hardFail = true;
      }
    }

    // Area
    if (e.area && e.area !== "any") {
      if (e.area.includes(profile.area)) {
        const areaLabel = currentLang === "hi" ? (profile.area === "rural" ? "ग्रामीण" : "शहरी") : profile.area;
        reasons.push({
          type: "ok",
          text: currentLang === "hi"
            ? `${areaLabel} क्षेत्रों में उपलब्ध है।`
            : `Available in ${profile.area} areas.`
        });
      } else {
        const translatedAreas = e.area.map(a => currentLang === "hi" ? (a === "rural" ? "ग्रामीण" : "शहरी") : a).join(", ");
        reasons.push({
          type: "bad",
          text: currentLang === "hi"
            ? `केवल ${translatedAreas} क्षेत्रों के लिए उपलब्ध है।`
            : `Only available in: ${e.area.join(", ")}.`
        });
        hardFail = true;
      }
    }

    // State
    if (e.states && !e.states.includes("all") && !e.states.includes(profile.state)) {
      const stateLabel = translateState(profile.state);
      reasons.push({
        type: "bad",
        text: currentLang === "hi"
          ? `वर्तमान में ${stateLabel} के लिए सूचीबद्ध नहीं है।`
          : `Not currently listed for ${profile.state}.`
      });
      hardFail = true;
    }

    // BPL
    if (e.bplRequired) {
      if (profile.bpl) {
        reasons.push({
          type: "ok",
          text: currentLang === "hi" ? "बीपीएल / राशन कार्ड की आवश्यकता पूरी हुई।" : "BPL / ration card requirement met."
        });
      } else {
        reasons.push({
          type: "bad",
          text: currentLang === "hi" ? "बीपीएल / राशन कार्ड की आवश्यकता है।" : "Requires a BPL / ration card."
        });
        hardFail = true;
      }
    }

    // Disability
    if (e.disabilityRequired) {
      if (profile.disability) {
        reasons.push({
          type: "ok",
          text: currentLang === "hi" ? "प्रमाणित विकलांगता की आवश्यकता पूरी हुई।" : "Certified disability requirement met."
        });
      } else {
        reasons.push({
          type: "bad",
          text: currentLang === "hi" ? "प्रमाणित विकलांगता की आवश्यकता है।" : "Requires a certified disability."
        });
        hardFail = true;
      }
    }

    // Documents
    const missingDocs = (e.requiredDocuments || []).filter(d => !profile.documents.includes(d));
    if (e.requiredDocuments && e.requiredDocuments.length) {
      if (missingDocs.length === 0) {
        reasons.push({
          type: "ok",
          text: currentLang === "hi" ? "सभी आवश्यक दस्तावेज़ उपलब्ध हैं।" : "All required documents are on hand."
        });
      } else {
        missingDocs.forEach(d => {
          reasons.push({
            type: "missing",
            text: currentLang === "hi"
              ? `दस्तावेज़ की कमी: ${docLabel(d)}।`
              : `Missing document: ${docLabel(d)}.`
          });
        });
      }
    }

    let status = "eligible";
    if (hardFail) status = "ineligible";
    else if (missingDocs.length > 0) status = "partial";

    return { status, reasons };
  }

  /* ---------- Results Rendering ---------- */
  function populateMinistryFilter(results) {
    const select = document.getElementById("ministryFilter");
    if (!select) return;
    
    // Clear old options but keep "All"
    const allOpt = select.querySelector("option[value='']");
    select.innerHTML = "";
    if (allOpt) {
      select.appendChild(allOpt);
    }

    const ministries = [...new Set(results.map(r => r.scheme.ministry))];
    const ministriesHi = [...new Set(results.map(r => r.scheme.ministry_hi))];

    ministries.forEach((m, idx) => {
      const opt = document.createElement("option");
      opt.value = m; // English ministry name as value
      opt.textContent = currentLang === "hi" && ministriesHi[idx] ? ministriesHi[idx] : m;
      select.appendChild(opt);
    });
  }

  function renderResults(results, profile) {
    const searchVal = document.getElementById("schemeSearch") ? document.getElementById("schemeSearch").value.toLowerCase().trim() : "";
    const ministryVal = document.getElementById("ministryFilter") ? document.getElementById("ministryFilter").value : "";

    const filteredResults = results.filter(r => {
      const s = r.scheme;
      
      // Filter by ministry
      if (ministryVal && s.ministry !== ministryVal) {
        return false;
      }

      // Filter by search text
      if (searchVal) {
        const nameMatch = s.name.toLowerCase().includes(searchVal) || (s.name_hi && s.name_hi.includes(searchVal));
        const descMatch = s.description.toLowerCase().includes(searchVal) || (s.description_hi && s.description_hi.includes(searchVal));
        const ministryMatch = s.ministry.toLowerCase().includes(searchVal) || (s.ministry_hi && s.ministry_hi.includes(searchVal));
        return nameMatch || descMatch || ministryMatch;
      }

      return true;
    });

    const eligible = filteredResults.filter(r => r.status === "eligible");
    const partial = filteredResults.filter(r => r.status === "partial");
    const ineligible = filteredResults.filter(r => r.status === "ineligible");

    const countEligibleEl = document.getElementById("countEligible");
    const countPartialEl = document.getElementById("countPartial");
    const countIneligibleEl = document.getElementById("countIneligible");
    const resultsSummaryEl = document.getElementById("resultsSummary");

    if (countEligibleEl) countEligibleEl.textContent = eligible.length;
    if (countPartialEl) countPartialEl.textContent = partial.length;
    if (countIneligibleEl) countIneligibleEl.textContent = ineligible.length;

    // Localized result summary
    if (resultsSummaryEl) {
      if (currentLang === "hi") {
        resultsSummaryEl.textContent =
          `जांचे गए ${filteredResults.length} योजनाओं में से, आप ${eligible.length} के लिए पूरी तरह पात्र हैं, ` +
          `और ${partial.length} योजनाओं में केवल दस्तावेज़ की कमी है।`;
      } else {
        resultsSummaryEl.textContent =
          `Out of ${filteredResults.length} schemes checked, you're fully eligible for ${eligible.length}, ` +
          `and only a missing document away from ${partial.length} more.`;
      }
    }

    window._resultsData = { eligible, partial, ineligible };
    
    // Auto-select tab with results if current is empty
    if (!window._resultsData[currentTab] || !window._resultsData[currentTab].length) {
      if (eligible.length) currentTab = "eligible";
      else if (partial.length) currentTab = "partial";
      else if (ineligible.length) currentTab = "ineligible";
    }
    
    document.querySelectorAll(".results-tabs .tab-btn").forEach(b => b.classList.toggle("active", b.dataset.tab === currentTab));
    paintTab(currentTab);
  }

  function paintTab(tab) {
    const list = document.getElementById("resultsList");
    if (!list) return;
    const items = window._resultsData[tab] || [];
    list.innerHTML = "";

    if (!items.length) {
      const emptyMsg = currentLang === "hi" ? "इस सूची में दिखाने के लिए कुछ नहीं है।" : "Nothing to show in this list.";
      list.innerHTML = `<p class="empty-state">${emptyMsg}</p>`;
      return;
    }

    items.forEach(({ scheme, status, reasons }) => {
      const card = document.createElement("article");
      card.className = `scheme-card ${status}`;
      
      const statusLabel = currentLang === "hi"
        ? (status === "eligible" ? "योग्य" : status === "partial" ? "दस्तावेज़ की कमी" : "अपात्र")
        : (status === "eligible" ? "Eligible" : status === "partial" ? "Missing document" : "Not eligible");

      const name = currentLang === "hi" && scheme.name_hi ? scheme.name_hi : scheme.name;
      const ministry = currentLang === "hi" && scheme.ministry_hi ? scheme.ministry_hi : scheme.ministry;
      const description = currentLang === "hi" && scheme.description_hi ? scheme.description_hi : scheme.description;
      const benefit = currentLang === "hi" && scheme.benefit_hi ? scheme.benefit_hi : scheme.benefit;
      const benefitLabel = currentLang === "hi" ? "लाभ:" : "Benefit:";
      const applyLabel = currentLang === "hi" ? "आवेदन करें" : "Apply Now";

      let applyButtonHtml = "";
      if (scheme.applyLink && (status === "eligible" || status === "partial")) {
        applyButtonHtml = `
          <a href="${scheme.applyLink}" target="_blank" class="btn-apply">
            <span>${applyLabel}</span> &rarr;
          </a>
        `;
      }

      card.innerHTML = `
        <div class="scheme-head">
          <div>
            <h3 class="scheme-name">${name}</h3>
            <span class="scheme-ministry">${ministry}</span>
          </div>
          <span class="status-pill ${status}">${statusLabel}</span>
        </div>
        <p class="scheme-desc">${description}</p>
        <p class="scheme-benefit"><b>${benefitLabel}</b> ${benefit}</p>
        <ul class="scheme-reasons">
          ${reasons.map(r => `<li class="reason-${r.type === "ok" ? "ok" : r.type === "missing" ? "missing" : "bad"}">${r.text}</li>`).join("")}
        </ul>
        ${applyButtonHtml}
      `;
      list.appendChild(card);
    });
  }

  /* ---------- Initialization and Startup ---------- */
  
  // Set theme data attribute on html tag
  document.documentElement.setAttribute("data-theme", currentTheme);
  updateThemeUI();

  // Translate page to stored language
  translatePage(currentLang);

  // Load live schemes catalog
  loadLiveSchemes();

  // Populate States List
  const stateSelect = document.getElementById("state");
  if (stateSelect) {
    populateStatesSelect(currentLang);
  }

  // Set Schemes count in hero meta
  const schemeCountEl = document.getElementById("schemeCount");
  if (schemeCountEl && typeof SCHEMES !== "undefined") {
    schemeCountEl.textContent = SCHEMES.length;
  }

  /* ---------- Event Listeners Setup ---------- */
  
  // Theme Switch Listener
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      currentTheme = currentTheme === "light" ? "dark" : "light";
      document.documentElement.setAttribute("data-theme", currentTheme);
      localStorage.setItem("setu-theme", currentTheme);
      updateThemeUI();
    });
  }

  // Language Switch Listener
  if (langToggleBtn) {
    langToggleBtn.addEventListener("click", () => {
      currentLang = currentLang === "en" ? "hi" : "en";
      localStorage.setItem("setu-lang", currentLang);
      translatePage(currentLang);
      populateStatesSelect(currentLang);
      langToggleBtn.textContent = currentLang === "en" ? "हिंदी" : "English";
      
      // Re-render components with translated data
      if (window._resultsData) {
        renderResults(window._allResultsRaw, window._profileRaw);
      }
      loadLiveSchemes();
    });
  }

  // Chatbot Toggles and Form Submits
  const chatToggle = document.getElementById("chatToggle");
  const chatDropdown = document.getElementById("chatDropdown");
  const chatMessages = document.getElementById("chatMessages");
  const chatForm = document.getElementById("chatForm");
  const chatInput = document.getElementById("chatInput");

  if (chatToggle && chatDropdown && chatMessages && chatForm && chatInput) {
    chatToggle.addEventListener("click", () => {
      chatOpen = !chatOpen;
      chatDropdown.hidden = !chatOpen;
      chatToggle.setAttribute("aria-expanded", String(chatOpen));
      if (chatOpen) chatInput.focus();
    });

    chatForm.addEventListener("submit", async (ev) => {
      ev.preventDefault();
      const message = chatInput.value.trim();
      if (!message) return;
      chatInput.value = "";
      addBubble(message, "user");
      chatHistory.push({ role: "user", content: message });
      
      const typingLabel = currentLang === "hi" ? "टाइप कर रहा है…" : "Typing…";
      const thinking = addBubble(typingLabel, "bot thinking");

      try {
        const res = await fetch(`${API_BASE}/api/chat`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            message,
            history: chatHistory.slice(-10),
            context: currentFormContext()
          })
        });
        if (!res.ok) throw new Error("chat backend unavailable");
        const data = await res.json();
        if (thinking) thinking.remove();
        
        const defaultReply = currentLang === "hi" ? "क्षमा करें, मुझे समझ नहीं आया।" : "Sorry, I didn't get that.";
        addBubble(data.reply || defaultReply, "bot");
        chatHistory.push({ role: "assistant", content: data.reply || "" });
      } catch (err) {
        if (thinking) thinking.remove();
        const errMessage = currentLang === "hi"
          ? "चैटबॉट को काम करने के लिए बैकएंड कनेक्शन की आवश्यकता है — कृपया server/README.md देखें।"
          : "The help chat needs a backend connection to work — ask the site owner to set up server/ (see server/README.md).";
        addBubble(errMessage, "bot error");
      }
    });
  }

  // Stepper Multi-step Setup
  const form = document.getElementById("eligibilityForm");
  if (form) {
    const steps = Array.from(form.querySelectorAll(".form-step"));
    const progressSteps = Array.from(document.querySelectorAll(".progress-step"));
    let currentStep = 1;

    form.querySelectorAll(".btn-next").forEach(btn => {
      btn.addEventListener("click", () => {
        if (validateStep(currentStep)) showStep(currentStep + 1);
      });
    });
    form.querySelectorAll(".btn-prev").forEach(btn => {
      btn.addEventListener("click", () => showStep(currentStep - 1));
    });

    function showStep(n) {
      steps.forEach(s => s.classList.toggle("active", Number(s.dataset.step) === n));
      progressSteps.forEach(p => {
        const stepNum = Number(p.dataset.step);
        p.classList.toggle("active", stepNum === n);
        p.classList.toggle("done", stepNum < n);
      });
      currentStep = n;
    }

    function validateStep(n) {
      const step = steps.find(s => Number(s.dataset.step) === n);
      const fields = step.querySelectorAll("input[required], select[required]");
      for (const f of fields) {
        if (!f.checkValidity()) {
          f.reportValidity();
          return false;
        }
      }
      return true;
    }

    // Hook Form Submit
    form.addEventListener("submit", (ev) => {
      ev.preventDefault();
      if (!validateStep(3)) return;

      const data = new FormData(form);
      const profile = {
        age: Number(data.get("age")),
        gender: data.get("gender"),
        state: data.get("state"),
        area: data.get("area"),
        category: data.get("category"),
        income: Number(data.get("income")),
        occupation: data.get("occupation"),
        disability: data.get("disability") === "on",
        bpl: data.get("bpl") === "on",
        documents: data.getAll("documents")
      };

      if (typeof SCHEMES === "undefined") return;

      const results = SCHEMES.map(scheme => {
        const evalResult = evaluateScheme(scheme, profile);
        return { scheme, ...evalResult };
      });

      window._allResultsRaw = results;
      window._profileRaw = profile;

      populateMinistryFilter(results);
      renderResults(results, profile);
      
      const resultsSection = document.getElementById("results");
      if (resultsSection) {
        resultsSection.hidden = false;
        resultsSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  }

  // Hook Search Filter inputs
  const schemeSearchInput = document.getElementById("schemeSearch");
  if (schemeSearchInput) {
    schemeSearchInput.addEventListener("input", () => {
      if (window._allResultsRaw) {
        renderResults(window._allResultsRaw, window._profileRaw);
      }
    });
  }

  const ministryFilterSelect = document.getElementById("ministryFilter");
  if (ministryFilterSelect) {
    ministryFilterSelect.addEventListener("change", () => {
      if (window._allResultsRaw) {
        renderResults(window._allResultsRaw, window._profileRaw);
      }
    });
  }

  // Results Tab buttons
  document.querySelectorAll(".results-tabs .tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".results-tabs .tab-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentTab = btn.dataset.tab;
      paintTab(currentTab);
    });
  });

  // Start Over button reset
  const restartBtnEl = document.getElementById("restartBtn");
  if (restartBtnEl) {
    restartBtnEl.addEventListener("click", () => {
      const resultsSection = document.getElementById("results");
      if (resultsSection) resultsSection.hidden = true;
      
      const searchBox = document.getElementById("schemeSearch");
      const filterBox = document.getElementById("ministryFilter");
      if (searchBox) searchBox.value = "";
      if (filterBox) filterBox.value = "";

      if (form) {
        form.reset();
        
        const stepsList = form.querySelectorAll(".form-step");
        stepsList.forEach(s => s.classList.remove("active"));
        const firstStep = form.querySelector(".form-step[data-step='1']");
        if (firstStep) firstStep.classList.add("active");
        
        const progressSteps = Array.from(document.querySelectorAll(".progress-step"));
        progressSteps.forEach(p => {
          const stepNum = Number(p.dataset.step);
          p.classList.toggle("active", stepNum === 1);
          p.classList.remove("done");
        });
      }
      
      const formSection = document.getElementById("form");
      if (formSection) {
        formSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  }

})();