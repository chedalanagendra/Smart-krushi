(() => {
  const VOICE_ENDPOINT = "/api/voice-agent";
  const TTS_ENDPOINT = "/api/tts";
  const STORAGE_LANG_KEY = "smartKrushiVoiceLang";
  const STORAGE_MUTE_KEY = "smartKrushiVoiceMuted";

  const SITE_KNOWLEDGE = {
    website: {
      nameEn: "RythuMitra (Smart-krushi)",
      nameTe: "రైతు మిత్ర (Smart-krushi)",
      techStack: "Plain HTML, CSS, and JavaScript with optional serverless API hooks.",
      languages: "English, Telugu, and Hindi interface"
    },
    owner: {
      bioSummaryEn: "RythuMitra, part of the Smart-krushi project, was built and maintained by Giri Prasad Mamidi (GitHub: Giri5908) with contributions from Vanthala Simhadri Babu.",
      bioSummaryTe: "రైతు మిత్ర (Smart-krushi) వెబ్‌సైట్‌ను గిరి ప్రసాద్ మామిడి (GitHub: Giri5908) రూపొందించి నిర్వహిస్తున్నారు; వంతల సింహాద్రి బాబు సహకారం అందించారు."
    },
    features: {
      weather: {
        en: "The Weather Dashboard checks live temperature, humidity, wind, and rain for any village or city using Open-Meteo without an API key.",
        te: "వాతావరణ డాష్‌బోర్డ్ Open-Meteo సహాయంతో మీ గ్రామం లేదా నగరం ఉష్ణోగ్రత, తేమ, గాలి, వర్షం వివరాలను ప్రత్యక్షంగా చూపిస్తుంది."
      },
      market: {
        en: "Current Market Prices compares daily mandi wholesale rates in rupees per quintal by state and commodity from AGMARKNET via a public API mirror.",
        te: "ప్రస్తుత మార్కెట్ ధరల విభాగం రాష్ట్రం మరియు పంట వారీగా క్వింటాల్‌కు రోజువారీ మండీ హోల్‌సేల్ ధరలను AGMARKNET సమాచారం ద్వారా చూపిస్తుంది."
      },
      soil: {
        en: "The Soil Health Calculator evaluates Soil Health Card values like pH, EC, organic carbon, NPK, and micronutrients, and links to the official Soil Health Portal.",
        te: "నేల ఆరోగ్య కాలిక్యులేటర్ మీ సాయిల్ హెల్త్ కార్డ్ లోని pH, EC, సేంద్రీయ కర్బనం, NPK మరియు సూక్ష్మ పోషకాల స్థితిని లెక్కించి సూచనలు ఇస్తుంది."
      },
      profit: {
        en: "The Profit Calculator estimates crop revenue and net profit or loss from land area in acres, yield per acre, selling price per kg, and total costs.",
        te: "లాభాల కాలిక్యులేటర్ భూమి విస్తీర్ణం, ఎకరా దిగుబడి, కిలో అమ్మకపు ధర మరియు మొత్తం ఖర్చుల ఆధారంగా అంచనా ఆదాయం, నికర లాభాన్ని చూపిస్తుంది."
      },
      planner: {
        en: "The AI Farming Season Planner gives crop-cycle schedules for Kharif, Rabi, and Zaid seasons based on crop, soil type, and water availability, plus daily tips in Telugu.",
        te: "AI సీజన్ ప్లానర్ ఖరీఫ్, రబీ, జైద్ సీజన్లలో పంట, నేల రకం, నీటి లభ్యత ఆధారంగా సాగు ప్రణాళిక మరియు రోజువారీ తెలుగు వ్యవసాయ సలహాలను ఇస్తుంది."
      },
      pest: {
        en: "The AI Pest and Disease Analyzer lets you upload or capture a leaf photo or pick symptoms for indicative pest and disease guidance, with a backend endpoint hook at POST /api/analyze-plant.",
        te: "AI చీడపీడల విశ్లేషణలో ఆకు ఫోటో అప్‌లోడ్ చేసి లేదా లక్షణాలను ఎంచుకుని ప్రాథమిక చీడపీడలు మరియు వ్యాధుల సూచనలు పొందవచ్చు."
      },
      drone: {
        en: "AI Agriculture Drone Features shows six interactive demo previews including crop health mapping, plant counts, hotspot scouting, irrigation checks, precision spraying, and field mapping. It is a demo preview only and does not connect to a live drone.",
        te: "AI వ్యవసాయ డ్రోన్ సదుపాయాలు పంట ఆరోగ్య మ్యాపింగ్, మొక్కల లెక్కింపు, ఒత్తిడి గుర్తింపు, నీటిపారుదల తనిఖీ వంటి ఆరు డెమోలను చూపిస్తుంది. ఇది డెమో మాత్రమే, ప్రత్యక్ష డ్రోన్‌కు కనెక్ట్ కాదు."
      },
      machinery: {
        en: "The Farm Machinery Guide showcases six equipment categories: tractors and power tillers, seed drills and planters, rice transplanters, crop sprayers, pumps and irrigation systems, and harvesters and threshers.",
        te: "వ్యవసాయ యంత్రాల గైడ్ ట్రాక్టర్లు, విత్తన డ్రిల్లులు, వరి నాటు యంత్రాలు, స్ప్రేయర్లు, పంపులు మరియు హార్వెస్టర్ల వివరాలను చూపిస్తుంది."
      },
      schemes: {
        en: "Government Schemes provides official portal links for PM-KISAN, PM Fasal Bima Yojana, Soil Health Card, PM-KUSUM, e-NAM, Agriculture Infrastructure Fund, and the National Mission on Natural Farming.",
        te: "ప్రభుత్వ పథకాల విభాగంలో పీఎం-కిసాన్, పీఎం ఫసల్ బీమా యోజన, సాయిల్ హెల్త్ కార్డ్, పీఎం-కుసుమ్, ఈ-నామ్, వ్యవసాయ మౌలిక నిధి మరియు ప్రకృతి వ్యవసాయ మిషన్ అధికారిక లింకులు ఉన్నాయి."
      },
      auth: {
        en: "The Farmer Account login is a local browser demo stored in localStorage only, not production authentication.",
        te: "రైతు ఖాతా లాగిన్ ఈ బ్రౌజర్‌లో మాత్రమే నిల్వ ఉండే డెమో సదుపాయం, ఇది అసలైన సర్వర్ లాగిన్ కాదు."
      }
    }
  };

  const UI_COPY = {
    en: {
      title: "RythuMitra Voice Guide",
      ready: "Ready · Ask in English or Telugu",
      idleStatus: "Ready",
      listeningStatus: "Listening…",
      thinkingStatus: "Thinking…",
      speakingStatus: "Speaking…",
      stop: "Stop",
      placeholder: "Ask in English or Telugu…",
      welcome: "Ask me about this website, its farming tools, or its creator in English or Telugu. Speak with the microphone or type below.",
      you: "You",
      agent: "RythuMitra",
      voiceTag: "Voice",
      textTag: "Typed",
      listenBtn: "🔊 Listen",
      autoHint: "Auto mode replies in the language you use. For Telugu voice input, tap TE or speak clearly.",
      micUnsupported: "Voice input is not supported in this browser. You can still type your question below and listen to spoken replies.",
      micInsecure: "Microphone access requires HTTPS or localhost. You can type your question below.",
      micDenied: "Microphone permission was denied. Please allow mic access in browser settings or type your question below.",
      micNotFound: "No microphone was detected on this device. Please use the text box below.",
      micNoSpeech: "No speech was detected. Tap the microphone again or type your question below.",
      micNetwork: "Speech recognition could not reach the browser speech service. Please type your question below.",
      micGenericError: "Voice input encountered an error. You can type your question below.",
      ttsUnsupported: "Spoken audio output is not supported in this browser; replies will appear as text.",
      teVoiceMissing: "Telugu voice could not play right now (offline or blocked). Showing Telugu text; for offline/desktop Telugu voice, run 'node server.js' or use Microsoft Edge.",
      teLangFallback: "Telugu speech recognition is not supported on this device; switched to English recognition. You can also type in Telugu below."
    },
    te: {
      title: "రైతు మిత్ర వాయిస్ గైడ్",
      ready: "సిద్ధంగా ఉంది · తెలుగు లేదా ఇంగ్లీష్‌లో అడగండి",
      idleStatus: "సిద్ధం",
      listeningStatus: "వింటోంది…",
      thinkingStatus: "ఆలోచిస్తోంది…",
      speakingStatus: "మాట్లాడుతోంది…",
      stop: "ఆపు",
      placeholder: "తెలుగు లేదా ఇంగ్లీష్‌లో అడగండి…",
      welcome: "ఈ వెబ్‌సైట్, వ్యవసాయ సాధనాలు లేదా రూపకర్త గురించి తెలుగు లేదా ఇంగ్లీష్‌లో అడగండి. మైక్ నొక్కి మాట్లాడండి లేదా కింద టైప్ చేయండి.",
      you: "మీరు",
      agent: "రైతు మిత్ర",
      voiceTag: "వాయిస్",
      textTag: "టైప్",
      listenBtn: "🔊 వినండి",
      autoHint: "ఆటో మోడ్ మీరు మాట్లాడే లేదా టైప్ చేసే భాషలోనే సమాధానం ఇస్తుంది.",
      micUnsupported: "ఈ బ్రౌజర్‌లో వాయిస్ ఇన్‌పుట్ అందుబాటులో లేదు. మీరు కింద టైప్ చేసి అడగవచ్చు.",
      micInsecure: "మైక్రోఫోన్ కోసం HTTPS లేదా localhost అవసరం. మీరు కింద టైప్ చేసి అడగవచ్చు.",
      micDenied: "మైక్రోఫోన్ అనుమతి నిరాకరించబడింది. బ్రౌజర్ సెట్టింగ్స్‌లో అనుమతి ఇవ్వండి లేదా కింద టైప్ చేయండి.",
      micNotFound: "ఈ పరికరంలో మైక్రోఫోన్ కనబడలేదు. దయచేసి కింద టైప్ చేసి అడగండి.",
      micNoSpeech: "మాట వినిపించలేదు. మళ్లీ మైక్ నొక్కి మాట్లాడండి లేదా కింద టైప్ చేయండి.",
      micNetwork: "వాయిస్ సేవకు కనెక్ట్ కాలేదు. దయచేసి కింద టైప్ చేసి అడగండి.",
      micGenericError: "వాయిస్ ఇన్‌పుట్‌లో లోపం వచ్చింది. మీరు కింద టైప్ చేసి అడగవచ్చు.",
      ttsUnsupported: "ఈ బ్రౌజర్‌లో వాయిస్ అవుట్‌పుట్ అందుబాటులో లేదు; సమాధానాలు టెక్స్ట్ రూపంలో కనిపిస్తాయి.",
      teVoiceMissing: "ఈ బ్రౌజర్‌లో ప్రస్తుతం తెలుగు వాయిస్ ప్లే కాలేదు (ఆఫ్‌లైన్ లేదా బ్లాక్ అయి ఉండవచ్చు). తెలుగు వాయిస్ కోసం 'node server.js' లేదా Microsoft Edge వాడండి.",
      teLangFallback: "ఈ పరికరంలో తెలుగు వాయిస్ గుర్తింపు సపోర్ట్ లేదు; మీరు కింద తెలుగులో టైప్ చేయవచ్చు."
    }
  };

  const TELUGU_SCRIPT_RE = /[\u0C00-\u0C7F]/;
  const TELUGU_ROMAN_HINTS = [
    "telugu", "namaskaram", "namaste", "cheppandi", "cheppu", "enti", "emi",
    "evaru", "ela", "gurinchi", "rythu", "raithu", "mithra", "mitra",
    "vyavasayam", "panta", "pantalu", "nela", "dharalu", "dhara",
    "vatavaranam", "vaatavaranam", "varsham", "sahayam", "kavali",
    "undhi", "undi", "unnayi", "cheyali", "chudali", "chupinchu",
    "pathakalu", "labham", "karchu", "yantra", "telugulo", "telugu lo"
  ];

  const SpeechRecognitionCtor = window.SpeechRecognition || window.webkitSpeechRecognition || null;
  const speechSynth = "speechSynthesis" in window ? window.speechSynthesis : null;

  const els = {
    widget: document.getElementById("voiceAgentWidget"),
    drawer: document.getElementById("vaDrawer"),
    title: document.getElementById("vaTitle"),
    headerState: document.getElementById("vaHeaderState"),
    muteBtn: document.getElementById("vaMuteBtn"),
    dockMuteBtn: document.getElementById("vaDockMuteBtn"),
    clearBtn: document.getElementById("vaClearBtn"),
    closeBtn: document.getElementById("vaCloseBtn"),
    stopInlineBtn: document.getElementById("vaStopInlineBtn"),
    stopFabBtn: document.getElementById("vaStopFabBtn"),
    stopFabLabel: document.getElementById("vaStopFabLabel"),
    banner: document.getElementById("vaBanner"),
    messages: document.getElementById("vaMessages"),
    welcome: document.getElementById("vaWelcome"),
    welcomeText: document.getElementById("vaWelcomeText"),
    interim: document.getElementById("vaInterim"),
    composer: document.getElementById("vaComposer"),
    textInput: document.getElementById("vaTextInput"),
    inlineMicBtn: document.getElementById("vaInlineMicBtn"),
    toggleDrawerBtn: document.getElementById("vaToggleDrawerBtn"),
    micFab: document.getElementById("vaMicFab"),
    statusPill: document.getElementById("vaStatusPill"),
    statusText: document.getElementById("vaStatusText"),
    langButtons: Array.from(document.querySelectorAll("[data-va-lang]")),
    quickChips: Array.from(document.querySelectorAll("[data-va-prompt]"))
  };

  if (!els.widget || !els.micFab || !els.drawer) return;

  let state = "idle"; // idle | listening | thinking | speaking
  let languageMode = loadSavedLanguage(); // auto | en | te
  let isMuted = loadSavedMute();
  let lastDetectedLang = getSiteLanguage() === "te" ? "te" : "en";
  let recognition = null;
  let activeRequestId = 0;
  let speakSequenceId = 0;
  let speechWatchdog = null;
  let activeAudio = null;
  let activeAudioUrl = null;
  let ttsFrame = null;
  let sharedNoRefAudio = null;
  let audioUnlocked = false;
  let activeUtterances = [];
  let voices = [];
  const history = [];

  const SILENT_WAV_DATA_URI = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA";

  function initNoReferrerAudioFrame() {
    if (ttsFrame) return;
    try {
      const frame = document.createElement("iframe");
      frame.setAttribute("aria-hidden", "true");
      frame.tabIndex = -1;
      frame.style.display = "none";
      frame.srcdoc = '<!doctype html><html><head><meta name="referrer" content="no-referrer"></head><body></body></html>';
      document.body.appendChild(frame);
      ttsFrame = frame;
    } catch {}
  }

  function getNoReferrerAudio() {
    initNoReferrerAudioFrame();
    try {
      const doc = ttsFrame?.contentDocument;
      if (doc && doc.body) {
        if (!sharedNoRefAudio || !doc.body.contains(sharedNoRefAudio)) {
          sharedNoRefAudio = doc.createElement("audio");
          sharedNoRefAudio.preload = "auto";
          doc.body.appendChild(sharedNoRefAudio);
        }
        return sharedNoRefAudio;
      }
    } catch {}
    return new Audio();
  }

  function unlockAudioGesture() {
    if (audioUnlocked) return;
    try {
      const audio = getNoReferrerAudio();
      audio.muted = true;
      audio.src = SILENT_WAV_DATA_URI;
      const p = audio.play();
      if (p && typeof p.then === "function") {
        p.then(() => {
          if (!activeAudio) {
            audio.pause();
            audio.muted = false;
          }
          audioUnlocked = true;
        }).catch(() => {
          if (!activeAudio) audio.muted = false;
        });
      } else {
        audio.muted = false;
      }
    } catch {}
  }

  function loadSavedLanguage() {
    try {
      const saved = localStorage.getItem(STORAGE_LANG_KEY);
      if (saved === "auto" || saved === "en" || saved === "te") return saved;
    } catch {}
    return "auto";
  }

  function loadSavedMute() {
    try {
      return localStorage.getItem(STORAGE_MUTE_KEY) === "true";
    } catch {}
    return false;
  }

  function getSiteLanguage() {
    const select = document.getElementById("languageSelect");
    return select?.value || document.documentElement.lang || "en";
  }

  function getUiLocale() {
    if (languageMode === "te") return "te";
    if (languageMode === "en") return "en";
    return getSiteLanguage() === "te" || lastDetectedLang === "te" ? "te" : "en";
  }

  function uiText(key) {
    const loc = getUiLocale();
    return UI_COPY[loc]?.[key] || UI_COPY.en[key] || "";
  }

  function detectReplyLanguage(text, mode = languageMode) {
    if (mode === "te" || mode === "en") return mode;
    const raw = String(text || "").trim();
    if (!raw) return lastDetectedLang;
    if (TELUGU_SCRIPT_RE.test(raw)) return "te";

    const lower = raw.toLowerCase();
    if (/\b(in telugu|speak telugu|reply in telugu|telugu lo|telugulo)\b/.test(lower)) return "te";
    if (/\b(in english|speak english|reply in english|english lo)\b/.test(lower)) return "en";

    for (const hint of TELUGU_ROMAN_HINTS) {
      if (lower.includes(hint)) return "te";
    }
    return "en";
  }

  function sanitizeForSpeech(text, lang = "en") {
    const currencyWord = lang === "te" ? "రూపాయలు " : "rupees ";
    return String(text || "")
      .replace(/```[\s\S]*?```/g, " ")
      .replace(/`([^`]+)`/g, "$1")
      .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, "$1")
      .replace(/https?:\/\/\S+/g, "")
      .replace(/[*_~>#]+/g, " ")
      .replace(/₹\s?/g, currencyWord)
      .replace(/\s*\|\s*/g, ", ")
      .replace(/\n+/g, ". ")
      .replace(/\s{2,}/g, " ")
      .trim();
  }

  function showBanner(message, tone = "info") {
    if (!els.banner) return;
    if (!message) {
      els.banner.hidden = true;
      els.banner.textContent = "";
      delete els.banner.dataset.tone;
      return;
    }
    els.banner.textContent = message;
    els.banner.dataset.tone = tone;
    els.banner.hidden = false;
  }

  function setDrawerOpen(open) {
    els.drawer.hidden = !open;
    els.toggleDrawerBtn.setAttribute("aria-expanded", String(open));
    if (open) {
      els.messages.scrollTop = els.messages.scrollHeight;
    }
  }

  function setState(nextState) {
    state = nextState;
    els.micFab.dataset.state = nextState;
    els.statusPill.dataset.state = nextState;
    els.inlineMicBtn.classList.toggle("is-listening", nextState === "listening");

    const isActive = nextState !== "idle";
    els.statusPill.hidden = !isActive;
    els.stopFabBtn.hidden = !isActive;
    els.stopInlineBtn.hidden = !isActive;

    const statusKey = `${nextState}Status`;
    const statusLabel = uiText(statusKey);
    els.statusText.textContent = statusLabel;
    els.headerState.textContent = nextState === "idle" ? uiText("ready") : statusLabel;
    els.micFab.setAttribute("aria-label", nextState === "listening" ? "Stop listening" : "Start voice assistant");
  }

  function updateMuteUi() {
    const icon = isMuted ? "🔇" : "🔊";
    const label = isMuted ? "Unmute spoken replies" : "Mute spoken replies";
    [els.muteBtn, els.dockMuteBtn].forEach(btn => {
      if (!btn) return;
      btn.textContent = icon;
      btn.classList.toggle("is-muted", isMuted);
      btn.setAttribute("aria-pressed", String(isMuted));
      btn.setAttribute("aria-label", label);
    });
  }

  function updateLanguageUi() {
    els.langButtons.forEach(btn => {
      const active = btn.dataset.vaLang === languageMode;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-checked", String(active));
    });
    els.title.textContent = uiText("title");
    els.textInput.placeholder = uiText("placeholder");
    els.stopFabLabel.textContent = uiText("stop");
    els.stopInlineBtn.textContent = `■ ${uiText("stop")}`;
    if (els.welcomeText) els.welcomeText.textContent = uiText("welcome");
    if (state === "idle") {
      els.headerState.textContent = uiText("ready");
    }
    if (languageMode === "auto" && !els.banner.dataset.tone) {
      showBanner(uiText("autoHint"), "info");
    } else if (languageMode !== "auto" && els.banner.dataset.tone === "info") {
      showBanner("");
    }
  }

  function setLanguageMode(mode) {
    if (!["auto", "en", "te"].includes(mode)) return;
    languageMode = mode;
    try { localStorage.setItem(STORAGE_LANG_KEY, mode); } catch {}
    if (mode === "en" || mode === "te") lastDetectedLang = mode;
    updateLanguageUi();
  }

  function appendMessage(role, text, lang, viaVoice = false, fallbackEnText = "") {
    const msg = document.createElement("div");
    msg.className = `va-msg ${role}`;

    const meta = document.createElement("div");
    meta.className = "va-msg-meta";

    const who = document.createElement("span");
    who.textContent = role === "user" ? uiText("you") : uiText("agent");

    const langTag = document.createElement("span");
    langTag.className = "va-lang-tag";
    langTag.textContent = lang === "te" ? "TE" : "EN";

    meta.append(who, langTag);
    if (role === "user") {
      const modeTag = document.createElement("span");
      modeTag.textContent = viaVoice ? `· ${uiText("voiceTag")}` : `· ${uiText("textTag")}`;
      meta.append(modeTag);
    }

    const bubble = document.createElement("div");
    bubble.className = "va-bubble";
    bubble.textContent = text;

    msg.append(meta, bubble);

    if (role === "assistant") {
      const replay = document.createElement("button");
      replay.type = "button";
      replay.className = "va-replay-btn";
      replay.textContent = uiText("listenBtn");
      replay.addEventListener("click", () => {
        unlockAudioGesture();
        if (isMuted) toggleMute(false);
        speakReply(text, lang, fallbackEnText);
      });
      msg.append(replay);
    }

    els.messages.append(msg);
    els.messages.scrollTop = els.messages.scrollHeight;
  }

  function clearConversation() {
    stopAll();
    history.length = 0;
    Array.from(els.messages.querySelectorAll(".va-msg")).forEach(el => el.remove());
    if (els.welcome) els.welcome.hidden = false;
    showBanner(languageMode === "auto" ? uiText("autoHint") : "", languageMode === "auto" ? "info" : undefined);
  }

  function buildGroundedLocalReply(question, replyLang) {
    const q = String(question || "").toLowerCase();
    const isTe = replyLang === "te";

    if (/^(hi|hello|hey|namaste|namaskaram)\b/.test(q) || /^(నమస్కారం|హలో|హాయ్)/.test(q)) {
      return isTe
        ? "నమస్కారం! నేను రైతు మిత్ర వాయిస్ సహాయకుడిని. ఈ వెబ్‌సైట్ లోని వాతావరణం, మార్కెట్ ధరలు, నేల ఆరోగ్యం, లాభాల లెక్క, సీజన్ ప్లానర్ లేదా వెబ్‌సైట్ రూపకర్త గురించి అడగవచ్చు."
        : "Hello! I am the RythuMitra voice assistant. Ask me about this website's farming tools, features, limitations, or who built it.";
    }

    if (/\b(who|creator|owner|author|developer|built|made|about you|about me|giri)\b/.test(q) || /(ఎవరు|రూపొందించారు|మీ గురించి|సృష్టించారు)/.test(q)) {
      return isTe
        ? `${SITE_KNOWLEDGE.owner.bioSummaryTe} వ్యక్తిగత ఫోన్ నంబర్, చదువు లేదా ఇతర వ్యక్తిగత వివరాలు వెబ్‌సైట్‌లో ఇవ్వబడలేదు.`
        : `${SITE_KNOWLEDGE.owner.bioSummaryEn} Other personal details like phone number, education, or work history are not listed on this website.`;
    }

    if (/\b(weather|rain|temperature|temp|humidity|wind|forecast)\b/.test(q) || /(వాతావరణం|వర్షం|ఉష్ణోగ్రత|తేమ)/.test(q)) {
      return SITE_KNOWLEDGE.features.weather[isTe ? "te" : "en"];
    }

    if (/\b(market|mandi|prices?|agmarknet|quintal)\b/.test(q) || /(మార్కెట్|ధర|మండీ)/.test(q)) {
      return SITE_KNOWLEDGE.features.market[isTe ? "te" : "en"];
    }

    if (/\b(soil|ph|npk|fertilizer|health card)\b/.test(q) || /(నేల|ఎరువు|సాయిల్)/.test(q)) {
      return SITE_KNOWLEDGE.features.soil[isTe ? "te" : "en"];
    }

    if (/\b(profit|income|costs?|revenue|calculator)\b/.test(q) || /(లాభం|ఆదాయం|ఖర్చు)/.test(q)) {
      return SITE_KNOWLEDGE.features.profit[isTe ? "te" : "en"];
    }

    if (/\b(planner|season|kharif|rabi|zaid|daily tips?)\b/.test(q) || /(సీజన్|ప్లానర్|ఖరీఫ్|రబీ|సలహా)/.test(q)) {
      return SITE_KNOWLEDGE.features.planner[isTe ? "te" : "en"];
    }

    if (/\b(pests?|disease|leaf|photo|scan)\b/.test(q) || /(చీడ|పురుగు|తెగులు|ఆకు|ఫోటో)/.test(q)) {
      return SITE_KNOWLEDGE.features.pest[isTe ? "te" : "en"];
    }

    if (/\b(drone|aerial)\b/.test(q) || /(డ్రోన్)/.test(q)) {
      return SITE_KNOWLEDGE.features.drone[isTe ? "te" : "en"];
    }

    if (/\b(machinery|machines?|tractor|harvester|sprayer|pump)\b/.test(q) || /(యంత్ర|ట్రాక్టర్)/.test(q)) {
      return SITE_KNOWLEDGE.features.machinery[isTe ? "te" : "en"];
    }

    if (/\b(schemes?|govt|government|kisan|fasal|kusum|enam)\b/.test(q) || /(పథక|ప్రభుత్వ|కిసాన్|బీమా)/.test(q)) {
      return SITE_KNOWLEDGE.features.schemes[isTe ? "te" : "en"];
    }

    if (/\b(login|account|register|password)\b/.test(q) || /(ఖాతా|లాగిన్|నమోదు)/.test(q)) {
      return SITE_KNOWLEDGE.features.auth[isTe ? "te" : "en"];
    }

    if (/\b(website|site|rythumitra|raithu|smart-krushi|what does|features|tools|tech|stack|html)\b/.test(q) || /(వెబ్‌సైట్|ఫీచర్లు|సదుపాయాలు|ఏమి చేస్తుంది)/.test(q)) {
      return isTe
        ? "రైతు మిత్ర అనేది రైతుల కోసం రూపొందించిన స్మార్ట్ వ్యవసాయ వెబ్‌సైట్. ఇందులో ప్రత్యక్ష వాతావరణం, మార్కెట్ ధరలు, నేల ఆరోగ్యం మరియు లాభాల కాలిక్యులేటర్లు, AI సీజన్ ప్లానర్, చీడపీడల విశ్లేషణ, డ్రోన్ మరియు యంత్రాల గైడ్, ప్రభుత్వ పథకాల లింకులు ఉన్నాయి."
        : "RythuMitra is a smart farming dashboard built with plain HTML, CSS, and JavaScript. It includes live weather, daily mandi prices, soil health and profit calculators, an AI season planner, a pest and disease analyzer, drone and machinery demos, and official government scheme links.";
    }

    return isTe
      ? "క్షమించండి, ఆ సమాచారం ఈ వెబ్‌సైట్‌లో ఇవ్వబడలేదు. మీరు రైతు మిత్ర ఫీచర్లు, వ్యవసాయ సాధనాలు లేదా రూపకర్త గురించి అడగవచ్చు."
      : "I am sorry, that information is not provided on this website. You can ask me about RythuMitra's farming tools, features, limitations, or creator details listed here.";
  }

  async function fetchAgentReply(question, detectedLang) {
    if (window.location.protocol === "file:") {
      return {
        reply: buildGroundedLocalReply(question, detectedLang),
        language: detectedLang
      };
    }

    try {
      const response = await fetch(VOICE_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question,
          languageMode,
          pageLanguage: getSiteLanguage(),
          history: history.slice(-6)
        })
      });

      if (!response.ok) {
        if (response.status === 404 || response.status === 405 || response.status === 501) {
          return {
            reply: buildGroundedLocalReply(question, detectedLang),
            language: detectedLang
          };
        }
        throw new Error(`Server returned ${response.status}`);
      }

      const data = await response.json();
      if (data && data.reply) {
        return {
          reply: String(data.reply),
          language: data.language === "te" ? "te" : "en"
        };
      }
    } catch {}

    return {
      reply: buildGroundedLocalReply(question, detectedLang),
      language: detectedLang
    };
  }

  function refreshVoices() {
    if (!speechSynth) return;
    voices = speechSynth.getVoices() || [];
  }

  if (speechSynth) {
    refreshVoices();
    if ("onvoiceschanged" in speechSynth) {
      speechSynth.addEventListener("voiceschanged", refreshVoices);
    }
  }

  function ensureVoicesLoaded() {
    if (!speechSynth) return Promise.resolve([]);
    refreshVoices();
    if (voices.length > 0) return Promise.resolve(voices);

    return new Promise(resolve => {
      let settled = false;
      const done = () => {
        if (settled) return;
        settled = true;
        refreshVoices();
        if ("removeEventListener" in speechSynth) {
          speechSynth.removeEventListener("voiceschanged", done);
        }
        resolve(voices);
      };
      if ("addEventListener" in speechSynth) {
        speechSynth.addEventListener("voiceschanged", done);
      }
      setTimeout(done, 550);
    });
  }

  function splitSpeechChunks(text, maxLen = 160) {
    const clean = String(text || "").trim();
    if (!clean) return [];
    if (clean.length <= maxLen) return [clean];

    const chunks = [];
    const sentences = clean.split(/(?<=[.!?।])\s+/);
    let current = "";
    for (const sentence of sentences) {
      if (!sentence) continue;
      if ((current + " " + sentence).trim().length <= maxLen) {
        current = (current + " " + sentence).trim();
      } else {
        if (current) chunks.push(current);
        if (sentence.length <= maxLen) {
          current = sentence;
        } else {
          const words = sentence.split(" ");
          let part = "";
          for (const word of words) {
            if ((part + " " + word).trim().length <= maxLen) {
              part = (part + " " + word).trim();
            } else {
              if (part) chunks.push(part);
              part = word;
            }
          }
          current = part;
        }
      }
    }
    if (current) chunks.push(current);
    return chunks;
  }

  function pickVoice(lang) {
    if (!voices.length) refreshVoices();
    if (lang === "te") {
      return (
        voices.find(v => v.lang.toLowerCase() === "te-in") ||
        voices.find(v => v.lang.toLowerCase().startsWith("te")) ||
        null
      );
    }
    return (
      voices.find(v => v.lang.toLowerCase() === "en-in") ||
      voices.find(v => v.lang.toLowerCase() === "en-gb") ||
      voices.find(v => v.lang.toLowerCase() === "en-us") ||
      voices.find(v => v.lang.toLowerCase().startsWith("en")) ||
      null
    );
  }

  function clearSpeechWatchdog() {
    if (speechWatchdog) {
      clearTimeout(speechWatchdog);
      speechWatchdog = null;
    }
  }

  function cleanupAudioElement() {
    if (activeAudio) {
      try {
        activeAudio.onended = null;
        activeAudio.onerror = null;
        activeAudio.pause();
        activeAudio.removeAttribute("src");
        activeAudio.load();
      } catch {}
      activeAudio = null;
    }
    if (activeAudioUrl) {
      URL.revokeObjectURL(activeAudioUrl);
      activeAudioUrl = null;
    }
  }

  function stopSpeaking() {
    speakSequenceId += 1;
    clearSpeechWatchdog();
    cleanupAudioElement();
    activeUtterances = [];
    if (speechSynth) {
      try {
        if (speechSynth.speaking || speechSynth.pending) {
          speechSynth.cancel();
        }
      } catch {}
    }
    if (state === "speaking") setState("idle");
  }

  async function playServerTts(spokenText, lang, seqId) {
    if (window.location.protocol === "file:") return false;
    try {
      const response = await fetch(TTS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: spokenText, lang })
      });
      if (!response.ok) return false;
      const contentType = response.headers.get("content-type") || "";
      if (!contentType.includes("audio/")) return false;

      const blob = await response.blob();
      if (seqId !== speakSequenceId || isMuted || !blob.size) return false;

      cleanupAudioElement();
      const url = URL.createObjectURL(blob);
      const audio = new Audio(url);
      activeAudio = audio;
      activeAudioUrl = url;

      setState("speaking");

      return await new Promise(resolve => {
        let finished = false;
        const finish = ok => {
          if (finished) return;
          finished = true;
          clearSpeechWatchdog();
          cleanupAudioElement();
          if (seqId === speakSequenceId && state === "speaking") setState("idle");
          resolve(ok);
        };

        audio.onended = () => finish(true);
        audio.onerror = () => finish(false);

        clearSpeechWatchdog();
        speechWatchdog = setTimeout(() => finish(true), Math.max(15000, spokenText.length * 160));

        audio.play().catch(() => finish(false));
      });
    } catch {
      return false;
    }
  }

  async function speakWithBrowserSynth(spokenText, lang, voice, seqId) {
    if (!speechSynth || typeof SpeechSynthesisUtterance === "undefined") return false;

    const wasBusy = speechSynth.speaking || speechSynth.pending;
    if (wasBusy) {
      try { speechSynth.cancel(); } catch {}
      await new Promise(r => setTimeout(r, 80));
    }
    if (seqId !== speakSequenceId || isMuted) return true;

    try {
      if (speechSynth.paused) speechSynth.resume();
    } catch {}

    const chunks = splitSpeechChunks(spokenText, 160);
    if (!chunks.length) return true;

    setState("speaking");

    for (const chunk of chunks) {
      if (seqId !== speakSequenceId || isMuted) break;
      const ok = await new Promise(resolve => {
        const utterance = new SpeechSynthesisUtterance(chunk);
        utterance.lang = lang === "te" ? "te-IN" : (voice?.lang || "en-IN");
        if (voice) utterance.voice = voice;
        utterance.rate = lang === "te" ? 0.96 : 1.0;
        utterance.pitch = 1.0;

        activeUtterances.push(utterance);

        let settled = false;
        const finish = success => {
          if (settled) return;
          settled = true;
          clearSpeechWatchdog();
          activeUtterances = activeUtterances.filter(u => u !== utterance);
          resolve(success);
        };

        utterance.onend = () => finish(true);
        utterance.onerror = () => finish(false);

        clearSpeechWatchdog();
        speechWatchdog = setTimeout(() => finish(true), Math.max(10000, chunk.length * 160));

        try {
          speechSynth.speak(utterance);
        } catch {
          finish(false);
        }
      });

      if (!ok) {
        if (seqId === speakSequenceId && state === "speaking") setState("idle");
        return false;
      }
    }

    if (seqId === speakSequenceId && state === "speaking") setState("idle");
    return true;
  }

  async function playPublicAudioTts(spokenText, lang, seqId) {
    const tl = lang === "te" ? "te" : "en-IN";
    const chunks = splitSpeechChunks(spokenText, 160);
    if (!chunks.length) return false;

    setState("speaking");

    for (const chunk of chunks) {
      if (seqId !== speakSequenceId || isMuted) break;

      const candidateUrls = [
        `https://translate.googleapis.com/translate_tts?ie=UTF-8&client=gtx&tl=${encodeURIComponent(tl)}&q=${encodeURIComponent(chunk)}`,
        `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=${encodeURIComponent(tl)}&q=${encodeURIComponent(chunk)}`
      ];

      let chunkPlayed = false;
      for (const url of candidateUrls) {
        if (seqId !== speakSequenceId || isMuted) break;
        chunkPlayed = await new Promise(resolve => {
          cleanupAudioElement();
          const audio = getNoReferrerAudio();
          audio.muted = false;
          audio.preload = "auto";
          activeAudio = audio;

          let finished = false;
          const finish = success => {
            if (finished) return;
            finished = true;
            clearSpeechWatchdog();
            cleanupAudioElement();
            resolve(success);
          };

          audio.onended = () => finish(true);
          audio.onerror = () => finish(false);

          clearSpeechWatchdog();
          speechWatchdog = setTimeout(() => finish(false), Math.max(12000, chunk.length * 160));

          audio.src = url;
          const playPromise = audio.play();
          if (playPromise && typeof playPromise.catch === "function") {
            playPromise.catch(() => finish(false));
          }
        });
        if (chunkPlayed) break;
      }

      if (!chunkPlayed) {
        if (seqId === speakSequenceId && state === "speaking") setState("idle");
        return false;
      }
    }

    if (seqId === speakSequenceId && state === "speaking") setState("idle");
    return true;
  }

  async function speakReply(rawText, lang, fallbackEnText = "", delayMs = 0) {
    if (isMuted) {
      setState("idle");
      return;
    }

    const spokenText = sanitizeForSpeech(rawText, lang);
    if (!spokenText) {
      setState("idle");
      return;
    }

    stopSpeaking();
    const seqId = ++speakSequenceId;

    if (delayMs > 0) {
      await new Promise(r => setTimeout(r, delayMs));
      if (seqId !== speakSequenceId || isMuted) return;
    }

    await ensureVoicesLoaded();
    if (seqId !== speakSequenceId || isMuted) return;

    const matchedVoice = pickVoice(lang);

    // 1. Native browser voice available (e.g. English anywhere, or Telugu on Edge/Android/macOS)
    if (matchedVoice) {
      const spoke = await speakWithBrowserSynth(spokenText, lang, matchedVoice, seqId);
      if (spoke || seqId !== speakSequenceId) return;
    }

    // 2. Server-side TTS endpoint (/api/tts) when running with server.js / Vercel
    const playedServer = await playServerTts(spokenText, lang, seqId);
    if (playedServer || seqId !== speakSequenceId) return;

    // 3. No-referrer iframe <audio> playback (real Telugu/English speech in static Chrome)
    const playedPublic = await playPublicAudioTts(spokenText, lang, seqId);
    if (playedPublic || seqId !== speakSequenceId) return;

    // 4. Inform user cleanly without switching Telugu replies to English speech
    if (lang === "te") {
      showBanner(uiText("teVoiceMissing"), "info");
    } else if (speechSynth && typeof SpeechSynthesisUtterance !== "undefined") {
      const spokeDefault = await speakWithBrowserSynth(spokenText, lang, null, seqId);
      if (spokeDefault || seqId !== speakSequenceId) return;
    } else {
      showBanner(uiText("ttsUnsupported"), "info");
    }

    if (seqId === speakSequenceId && state === "speaking") setState("idle");
  }

  function stopListening() {
    if (recognition) {
      try { recognition.abort(); } catch {}
      recognition = null;
    }
    els.interim.hidden = true;
    els.interim.textContent = "";
    if (state === "listening") setState("idle");
  }

  function stopAll() {
    activeRequestId += 1;
    stopListening();
    stopSpeaking();
    setState("idle");
  }

  function toggleMute(forceState) {
    isMuted = typeof forceState === "boolean" ? forceState : !isMuted;
    try { localStorage.setItem(STORAGE_MUTE_KEY, String(isMuted)); } catch {}
    updateMuteUi();
    if (isMuted) {
      stopSpeaking();
    }
  }

  async function handleUserQuestion(rawQuestion, viaVoice = false) {
    const question = String(rawQuestion || "").trim();
    if (!question) return;

    setDrawerOpen(true);
    const detectedLang = detectReplyLanguage(question, languageMode);
    lastDetectedLang = detectedLang;

    appendMessage("user", question, detectedLang, viaVoice);
    history.push({ role: "user", text: question });

    const requestId = ++activeRequestId;
    setState("thinking");

    const result = await fetchAgentReply(question, detectedLang);
    if (requestId !== activeRequestId) return;

    const replyLang = result.language === "te" ? "te" : "en";
    lastDetectedLang = replyLang;
    const fallbackEnText = replyLang === "te" ? buildGroundedLocalReply(question, "en") : "";

    appendMessage("assistant", result.reply, replyLang, false, fallbackEnText);
    history.push({ role: "assistant", text: result.reply });

    speakReply(result.reply, replyLang, fallbackEnText, viaVoice ? 120 : 0);
  }

  function getRecognitionLang() {
    if (languageMode === "te") return "te-IN";
    if (languageMode === "en") return "en-IN";
    return (getSiteLanguage() === "te" || lastDetectedLang === "te") ? "te-IN" : "en-IN";
  }

  function startListening(overrideLang) {
    setDrawerOpen(true);

    if (!SpeechRecognitionCtor) {
      showBanner(uiText("micUnsupported"), "error");
      return;
    }

    if (!window.isSecureContext && window.location.protocol !== "file:") {
      showBanner(uiText("micInsecure"), "error");
      return;
    }

    if (state === "speaking") {
      stopSpeaking();
    }

    const recLang = overrideLang || getRecognitionLang();
    const rec = new SpeechRecognitionCtor();
    recognition = rec;
    rec.lang = recLang;
    rec.interimResults = true;
    rec.continuous = false;
    rec.maxAlternatives = 1;

    let finalTranscript = "";
    let handledError = false;

    setState("listening");
    els.interim.hidden = false;
    els.interim.textContent = recLang === "te-IN" ? "వింటోంది… తెలుగులో లేదా ఇంగ్లీష్‌లో మాట్లాడండి" : "Listening… speak now";

    rec.onresult = event => {
      let interimText = "";
      for (let i = event.resultIndex; i < event.results.length; i += 1) {
        const transcript = event.results[i][0]?.transcript || "";
        if (event.results[i].isFinal) {
          finalTranscript += `${transcript} `;
        } else {
          interimText += transcript;
        }
      }
      const preview = (finalTranscript + interimText).trim();
      if (preview) {
        els.interim.textContent = preview;
      }
    };

    rec.onerror = event => {
      handledError = true;
      els.interim.hidden = true;
      els.interim.textContent = "";
      recognition = null;

      if (event.error === "aborted") {
        setState("idle");
        return;
      }

      if (event.error === "language-not-supported" && recLang === "te-IN") {
        showBanner(uiText("teLangFallback"), "info");
        setState("idle");
        if (languageMode === "auto") {
          startListening("en-IN");
        }
        return;
      }

      const errorMap = {
        "not-allowed": "micDenied",
        "service-not-allowed": "micDenied",
        "audio-capture": "micNotFound",
        "no-speech": "micNoSpeech",
        "network": "micNetwork"
      };
      showBanner(uiText(errorMap[event.error] || "micGenericError"), "error");
      setState("idle");
    };

    rec.onend = () => {
      recognition = null;
      els.interim.hidden = true;
      els.interim.textContent = "";
      const cleaned = finalTranscript.trim();
      if (cleaned) {
        handleUserQuestion(cleaned, true);
      } else if (!handledError && state === "listening") {
        showBanner(uiText("micNoSpeech"), "info");
        setState("idle");
      }
    };

    try {
      rec.start();
    } catch {
      recognition = null;
      els.interim.hidden = true;
      setState("idle");
      showBanner(uiText("micGenericError"), "error");
    }
  }

  function handleMicTrigger() {
    unlockAudioGesture();
    if (state === "listening") {
      stopListening();
      return;
    }
    if (state === "thinking") {
      stopAll();
      return;
    }
    startListening();
  }

  // Event bindings
  els.micFab.addEventListener("click", handleMicTrigger);
  els.inlineMicBtn.addEventListener("click", handleMicTrigger);
  els.stopFabBtn.addEventListener("click", stopAll);
  els.stopInlineBtn.addEventListener("click", stopAll);

  els.toggleDrawerBtn.addEventListener("click", () => {
    setDrawerOpen(els.drawer.hidden);
  });
  els.closeBtn.addEventListener("click", () => setDrawerOpen(false));
  els.clearBtn.addEventListener("click", clearConversation);
  els.muteBtn.addEventListener("click", () => toggleMute());
  els.dockMuteBtn.addEventListener("click", () => toggleMute());

  els.langButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      setLanguageMode(btn.dataset.vaLang);
    });
  });

  els.quickChips.forEach(chip => {
    chip.addEventListener("click", () => {
      unlockAudioGesture();
      const prompt = chip.dataset.vaPrompt;
      if (prompt) handleUserQuestion(prompt, false);
    });
  });

  els.composer.addEventListener("submit", event => {
    event.preventDefault();
    unlockAudioGesture();
    const text = els.textInput.value.trim();
    if (!text) return;
    els.textInput.value = "";
    handleUserQuestion(text, false);
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !els.drawer.hidden) {
      setDrawerOpen(false);
    }
  });

  document.getElementById("languageSelect")?.addEventListener("change", () => {
    if (languageMode === "auto") updateLanguageUi();
  });

  // Initial sync
  initNoReferrerAudioFrame();
  updateMuteUi();
  updateLanguageUi();
  setState("idle");
})();
