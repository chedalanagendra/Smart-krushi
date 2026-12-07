/**
 * Serverless endpoint for the RythuMitra (Smart-krushi) bilingual voice agent.
 *
 * Security & Grounding:
 * - Keeps all API keys strictly on the server via environment variables
 *   (`GEMINI_API_KEY` or `OPENAI_API_KEY`). Never place API keys in client JS.
 * - Answers strictly from `SITE_KNOWLEDGE`. If an answer is not covered,
 *   the assistant politely states that the detail is not provided on the site.
 * - Works with Vercel / Node serverless (`POST /api/voice-agent`).
 */

const SITE_KNOWLEDGE = {
  website: {
    nameEn: "RythuMitra (Smart-krushi)",
    nameTe: "రైతు మిత్ర (Smart-krushi)",
    taglineEn: "Your Farming Friend — a responsive, front-end smart farming dashboard.",
    taglineTe: "రైతు మిత్ర — మీ వ్యవసాయ నేస్తం, రైతుల కోసం రూపొందించిన స్మార్ట్ వ్యవసాయ డాష్‌బోర్డ్.",
    techStack: "Plain HTML, CSS, and JavaScript (index.html, style.css, script.js, voice-agent.js) with optional serverless API hooks.",
    supportedUiLanguages: ["English", "Telugu (తెలుగు)", "Hindi (हिन्दी)"],
    limitations: [
      "This is a front-end learning and demo project; crop, soil, pest, and profit outputs are educational guidance, not guaranteed agronomic or financial advice.",
      "Farmers should verify treatment, fertilizer, and scheme eligibility with a local Krishi Vigyan Kendra (KVK), agriculture officer, or official government portal.",
      "Demo farmer login stores details locally in the browser's localStorage and is not secure production authentication.",
      "AI Agriculture Drone and Farm Machinery cards are illustrative demo previews; the dashboard does not connect to a live drone."
    ]
  },
  owner: {
    // Add extra public bio details here if you want visitors to hear them.
    creatorName: "Giri Prasad Mamidi (GitHub: Giri5908)",
    contributorName: "Vanthala Simhadri Babu",
    projectRepository: "Smart-krushi on GitHub (Giri5908/Smart-krushi)",
    bioSummaryEn: "Created and maintained by Giri Prasad Mamidi (Giri5908) with contributions from Vanthala Simhadri Babu as the Smart-krushi / RythuMitra project.",
    bioSummaryTe: "ఈ వెబ్‌సైట్‌ను గిరి ప్రసాద్ మామిడి (Giri5908) రూపొందించి నిర్వహిస్తున్నారు; వంతల సింహాద్రి బాబు సహకారం అందించారు."
  },
  features: [
    {
      id: "weather",
      titleEn: "Weather Dashboard",
      titleTe: "వాతావరణ డాష్‌బోర్డ్",
      summaryEn: "Looks up live temperature, humidity, wind, and rain for any village or city using Open-Meteo geocoding and forecast APIs without requiring an API key.",
      summaryTe: "Open-Meteo సహాయంతో మీ గ్రామం లేదా నగరం ఉష్ణోగ్రత, తేమ, గాలి, వర్షం వివరాలను ప్రత్యక్షంగా చూపిస్తుంది."
    },
    {
      id: "market",
      titleEn: "Current Market Prices",
      titleTe: "ప్రస్తుత మార్కెట్ ధరలు",
      summaryEn: "Compares daily mandi wholesale rates in rupees per quintal by state and commodity using AGMARKNET data via a public API mirror.",
      summaryTe: "రాష్ట్రం మరియు పంట వారీగా క్వింటాల్‌కు రోజువారీ మండీ హోల్‌సేల్ ధరలను AGMARKNET సమాచారం ద్వారా చూపిస్తుంది."
    },
    {
      id: "drone",
      titleEn: "AI Agriculture Drone Features (Demo)",
      titleTe: "AI వ్యవసాయ డ్రోన్ సదుపాయాలు (డెమో)",
      summaryEn: "Interactive demo previews for crop health mapping, plant count checks, stress hotspot scouting, irrigation checks, precision treatment planning, and field mapping.",
      summaryTe: "పంట ఆరోగ్య మ్యాపింగ్, మొక్కల లెక్కింపు, ఒత్తిడి ప్రాంతాల గుర్తింపు, నీటిపారుదల తనిఖీ వంటి డ్రోన్ వినియోగ డెమోలను చూపిస్తుంది."
    },
    {
      id: "machinery",
      titleEn: "Farm Machinery Guide (Demo)",
      titleTe: "వ్యవసాయ యంత్రాల గైడ్ (డెమో)",
      summaryEn: "Covers tractors and power tillers, seed drills, rice transplanters, crop sprayers, pumps and irrigation systems, and harvesters and threshers.",
      summaryTe: "ట్రాక్టర్లు, విత్తన డ్రిల్లులు, వరి నాటు యంత్రాలు, స్ప్రేయర్లు, పంపులు మరియు హార్వెస్టర్ల గురించి వివరిస్తుంది."
    },
    {
      id: "soil",
      titleEn: "Soil Health Calculator",
      titleTe: "నేల ఆరోగ్య కాలిక్యులేటర్",
      summaryEn: "Evaluates Soil Health Card values including pH, EC, Organic Carbon, Nitrogen, Phosphorus, Potassium, and optional micronutrients, with a link to the official Soil Health Portal.",
      summaryTe: "సాయిల్ హెల్త్ కార్డ్ లోని pH, EC, సేంద్రీయ కర్బనం, NPK మరియు సూక్ష్మ పోషకాల స్థితిని లెక్కించి సూచనలు ఇస్తుంది."
    },
    {
      id: "profit",
      titleEn: "Profit Calculator",
      titleTe: "లాభాల కాలిక్యులేటర్",
      summaryEn: "Estimates farm revenue and net profit or loss from land area in acres, yield per acre, selling price per kg, and total costs.",
      summaryTe: "భూమి విస్తీర్ణం, ఎకరా దిగుబడి, కిలో ధర మరియు ఖర్చుల ఆధారంగా అంచనా ఆదాయం మరియు నికర లాభాన్ని లెక్కిస్తుంది."
    },
    {
      id: "planner",
      titleEn: "AI Farming Season Planner",
      titleTe: "AI వ్యవసాయ సీజన్ ప్లానర్",
      summaryEn: "Provides crop-cycle steps for Kharif, Rabi, and Zaid seasons based on crop, soil type, and water availability, plus daily farming tips in Telugu.",
      summaryTe: "ఖరీఫ్, రబీ, జైద్ సీజన్లలో పంట, నేల రకం, నీటి లభ్యత ఆధారంగా సాగు ప్రణాళిక మరియు రోజువారీ తెలుగు వ్యవసాయ సలహాలు ఇస్తుంది."
    },
    {
      id: "pest",
      titleEn: "AI Pest & Disease Analyzer",
      titleTe: "AI చీడపీడలు & వ్యాధుల విశ్లేషణ",
      summaryEn: "Lets farmers upload or capture a leaf photo or choose crop symptoms for indicative pest and disease guidance, with a backend hook at POST /api/analyze-plant.",
      summaryTe: "ఆకు ఫోటో అప్‌లోడ్ చేసి లేదా లక్షణాలను ఎంచుకుని చీడపీడలు మరియు వ్యాధులపై ప్రాథమిక సూచనలు పొందవచ్చు."
    },
    {
      id: "schemes",
      titleEn: "Government Schemes & Resources",
      titleTe: "ప్రభుత్వ పథకాలు మరియు వనరులు",
      summaryEn: "Provides official portal links for PM-KISAN, PM Fasal Bima Yojana, Soil Health Card, PM-KUSUM, e-NAM, Agriculture Infrastructure Fund, and National Mission on Natural Farming.",
      summaryTe: "పీఎం-కిసాన్, పీఎం ఫసల్ బీమా యోజన, సాయిల్ హెల్త్ కార్డ్, పీఎం-కుసుమ్, ఈ-నామ్ వంటి అధికారిక ప్రభుత్వ పథకాల లింకులను అందిస్తుంది."
    }
  ]
};

const TELUGU_SCRIPT_RE = /[\u0C00-\u0C7F]/;
const TELUGU_ROMAN_HINTS = [
  "telugu", "namaskaram", "namaste", "cheppandi", "cheppu", "enti", "emi",
  "evaru", "ela", "gurinchi", "rythu", "raithu", "mithra", "mitra",
  "vyavasayam", "panta", "pantalu", "nela", "dharalu", "vaatavaranam",
  "sahayam", "kavali", "undhi", "undi", "cheyali", "website gurinchi",
  "mee gurinchi", "telugulo", "telugu lo"
];

function detectLanguage(text, mode = "auto", fallbackLang = "en") {
  if (mode === "te" || mode === "en") return mode;
  const trimmed = String(text || "").trim();
  if (!trimmed) return fallbackLang === "te" ? "te" : "en";
  if (TELUGU_SCRIPT_RE.test(trimmed)) return "te";

  const lower = trimmed.toLowerCase();
  if (/\b(in telugu|speak telugu|reply in telugu|telugu lo|telugulo)\b/.test(lower)) return "te";
  if (/\b(in english|speak english|reply in english|english lo)\b/.test(lower)) return "en";

  let hits = 0;
  for (const hint of TELUGU_ROMAN_HINTS) {
    if (lower.includes(hint)) hits += 1;
  }
  if (hits >= 1) return "te";
  return fallbackLang === "te" ? "te" : "en";
}

function sanitizeForSpeech(text) {
  return String(text || "")
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, "$1")
    .replace(/https?:\/\/\S+/g, "")
    .replace(/[*_~>#]+/g, " ")
    .replace(/\s*\|\s*/g, ", ")
    .replace(/\n+/g, ". ")
    .replace(/\s{2,}/g, " ")
    .trim();
}

function buildSystemPrompt(replyLang) {
  const targetLanguage = replyLang === "te"
    ? "Telugu (natural, conversational, easy-to-hear spoken Telugu using Telugu script)"
    : "English (clear, conversational, easy-to-hear spoken English)";

  return [
    "You are the bilingual voice assistant for the RythuMitra (Smart-krushi) website.",
    `Reply strictly in ${targetLanguage}.`,
    "GROUNDING RULES (CRITICAL):",
    "1. Answer ONLY using the facts inside the JSON KNOWLEDGE_BASE below.",
    "2. If the visitor asks anything about the owner/creator, personal details, prices, contacts, or topics not explicitly present in KNOWLEDGE_BASE, politely say that this information is not provided on the website. Never guess, invent, or extrapolate.",
    "3. Keep your reply concise and speech-friendly: 2 to 4 short, natural spoken sentences.",
    "4. Do NOT output markdown symbols (no *, **, #, backticks), bullet lists, code blocks, or raw URLs.",
    "",
    "KNOWLEDGE_BASE:",
    JSON.stringify(SITE_KNOWLEDGE)
  ].join("\n");
}

function buildDeterministicFallback(question, replyLang) {
  const q = String(question || "").toLowerCase();
  const isTe = replyLang === "te";

  if (/^(hi|hello|hey|namaste|namaskaram)\b/.test(q) || /^(నమస్కారం|హలో|హాయ్)/.test(q)) {
    return isTe
      ? "నమస్కారం! నేను రైతు మిత్ర వాయిస్ సహాయకుడిని. ఈ వెబ్‌సైట్ లోని వాతావరణం, మార్కెట్ ధరలు, నేల ఆరోగ్యం, లాభాల లెక్క, సీజన్ ప్లానర్ లేదా వెబ్‌సైట్ రూపకర్త గురించి అడగవచ్చు."
      : "Hello! I am the RythuMitra voice assistant. You can ask me about this website's farming tools, features, limitations, or who built it.";
  }

  if (/\b(who|creator|owner|author|developer|built|made|about you|about me|giri)\b/.test(q) || /(ఎవరు|రూపొందించారు|మీ గురించి|సృష్టించారు)/.test(q)) {
    return isTe
      ? `${SITE_KNOWLEDGE.owner.bioSummaryTe} ఈ వెబ్‌సైట్ పేరు రైతు మిత్ర, ప్రాజెక్ట్ పేరు Smart-krushi. వ్యక్తిగత ఫోన్ నంబర్ లేదా ఇతర బయో వివరాలు వెబ్‌సైట్‌లో ఇవ్వబడలేదు.`
      : `${SITE_KNOWLEDGE.owner.bioSummaryEn} Other personal details like phone number, education, or work history are not listed on this website.`;
  }

  if (/\b(weather|rain|temperature|temp|humidity|wind|forecast)\b/.test(q) || /(వాతావరణం|వర్షం|ఉష్ణోగ్రత|తేమ)/.test(q)) {
    const f = SITE_KNOWLEDGE.features.find(x => x.id === "weather");
    return isTe ? f.summaryTe : f.summaryEn;
  }

  if (/\b(market|mandi|prices?|agmarknet|quintal)\b/.test(q) || /(మార్కెట్|ధర|మండీ)/.test(q)) {
    const f = SITE_KNOWLEDGE.features.find(x => x.id === "market");
    return isTe ? f.summaryTe : f.summaryEn;
  }

  if (/\b(soil|ph|npk|fertilizer|health card)\b/.test(q) || /(నేల|ఎరువు|సాయిల్)/.test(q)) {
    const f = SITE_KNOWLEDGE.features.find(x => x.id === "soil");
    return isTe ? f.summaryTe : f.summaryEn;
  }

  if (/\b(profit|income|costs?|revenue|calculator)\b/.test(q) || /(లాభం|ఆదాయం|ఖర్చు)/.test(q)) {
    const f = SITE_KNOWLEDGE.features.find(x => x.id === "profit");
    return isTe ? f.summaryTe : f.summaryEn;
  }

  if (/\b(planner|season|kharif|rabi|zaid|daily tips?)\b/.test(q) || /(సీజన్|ప్లానర్|ఖరీఫ్|రబీ|సలహా)/.test(q)) {
    const f = SITE_KNOWLEDGE.features.find(x => x.id === "planner");
    return isTe ? f.summaryTe : f.summaryEn;
  }

  if (/\b(pests?|disease|leaf|photo|scan)\b/.test(q) || /(చీడ|పురుగు|తెగులు|ఆకు|ఫోటో)/.test(q)) {
    const f = SITE_KNOWLEDGE.features.find(x => x.id === "pest");
    return isTe ? f.summaryTe : f.summaryEn;
  }

  if (/\b(drone|aerial)\b/.test(q) || /(డ్రోన్)/.test(q)) {
    const f = SITE_KNOWLEDGE.features.find(x => x.id === "drone");
    return isTe
      ? `${f.summaryTe} ఇది డెమో నమూనా మాత్రమే, ప్రత్యక్ష డ్రోన్‌కు కనెక్ట్ కాదు.`
      : `${f.summaryEn} Note that this is a demo preview only and does not connect to a live drone.`;
  }

  if (/\b(machinery|machines?|tractor|harvester|sprayer|pump)\b/.test(q) || /(యంత్ర|ట్రాక్టర్)/.test(q)) {
    const f = SITE_KNOWLEDGE.features.find(x => x.id === "machinery");
    return isTe ? f.summaryTe : f.summaryEn;
  }

  if (/\b(schemes?|govt|government|kisan|fasal|kusum|enam)\b/.test(q) || /(పథక|ప్రభుత్వ|కిసాన్|బీమా)/.test(q)) {
    const f = SITE_KNOWLEDGE.features.find(x => x.id === "schemes");
    return isTe ? f.summaryTe : f.summaryEn;
  }

  if (/\b(website|site|rythumitra|raithu|smart-krushi|what does|features|tools|tech|stack|html)\b/.test(q) || /(వెబ్‌సైట్|ఫీచర్లు|సదుపాయాలు|ఏమి చేస్తుంది)/.test(q)) {
    return isTe
      ? "రైతు మిత్ర అనేది రైతుల కోసం HTML, CSS, JavaScript తో రూపొందించిన స్మార్ట్ వ్యవసాయ డాష్‌బోర్డ్. ఇందులో వాతావరణం, మార్కెట్ ధరలు, నేల ఆరోగ్యం, లాభాల లెక్క, సీజన్ ప్లానర్, చీడపీడల విశ్లేషణ, డ్రోన్ మరియు యంత్రాల గైడ్, ప్రభుత్వ పథకాల లింకులు ఉన్నాయి."
      : "RythuMitra is a smart farming dashboard built with plain HTML, CSS, and JavaScript. It brings together live weather, daily mandi prices, soil health and profit calculators, an AI season planner, a pest and disease analyzer, drone and machinery demos, and official government scheme links.";
  }

  return isTe
    ? "క్షమించండి, ఆ వివరాలు ఈ వెబ్‌సైట్‌లో ఇవ్వబడలేదు. మీరు రైతు మిత్ర వెబ్‌సైట్ ఫీచర్లు, వ్యవసాయ సాధనాలు లేదా రూపకర్త గురించి అడగవచ్చు."
    : "I am sorry, that information is not provided on this website. Feel free to ask about RythuMitra's farming tools, features, limitations, or creator details listed here.";
}

async function callGemini(apiKey, systemPrompt, userMessage, history = []) {
  const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const contents = [];
  for (const item of history.slice(-6)) {
    if (!item || !item.text) continue;
    contents.push({
      role: item.role === "assistant" ? "model" : "user",
      parts: [{ text: String(item.text).slice(0, 600) }]
    });
  }
  contents.push({ role: "user", parts: [{ text: userMessage }] });

  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: systemPrompt }] },
      contents,
      generationConfig: {
        temperature: 0.2,
        maxOutputTokens: 240
      }
    })
  });

  if (!response.ok) {
    throw new Error(`Gemini API failed with status ${response.status}`);
  }
  const data = await response.json();
  const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
  return sanitizeForSpeech(rawText);
}

async function callOpenAI(apiKey, systemPrompt, userMessage, history = []) {
  const model = process.env.OPENAI_MODEL || "gpt-4o-mini";
  const messages = [{ role: "system", content: systemPrompt }];
  for (const item of history.slice(-6)) {
    if (!item || !item.text) continue;
    messages.push({
      role: item.role === "assistant" ? "assistant" : "user",
      content: String(item.text).slice(0, 600)
    });
  }
  messages.push({ role: "user", content: userMessage });

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model,
      messages,
      temperature: 0.2,
      max_tokens: 240
    })
  });

  if (!response.ok) {
    throw new Error(`OpenAI API failed with status ${response.status}`);
  }
  const data = await response.json();
  const rawText = data?.choices?.[0]?.message?.content || "";
  return sanitizeForSpeech(rawText);
}

module.exports = async function handler(req, res) {
  if (req.method === "OPTIONS") {
    res.statusCode = 204;
    res.end();
    return;
  }

  if (req.method !== "POST") {
    res.statusCode = 405;
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.end(JSON.stringify({ error: "Method not allowed. Use POST." }));
    return;
  }

  let body = req.body;
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch {
      body = {};
    }
  } else if (!body) {
    try {
      const chunks = [];
      for await (const chunk of req) chunks.push(chunk);
      body = JSON.parse(Buffer.concat(chunks).toString("utf8") || "{}");
    } catch {
      body = {};
    }
  }

  const question = String(body.question || "").trim().slice(0, 800);
  const languageMode = ["auto", "en", "te"].includes(body.languageMode) ? body.languageMode : "auto";
  const fallbackLang = body.pageLanguage === "te" ? "te" : "en";
  const history = Array.isArray(body.history) ? body.history : [];

  if (!question) {
    res.statusCode = 400;
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.end(JSON.stringify({ error: "Question is required." }));
    return;
  }

  const replyLang = detectLanguage(question, languageMode, fallbackLang);
  const systemPrompt = buildSystemPrompt(replyLang);

  let reply = "";
  let source = "grounded-local";

  try {
    if (process.env.GEMINI_API_KEY) {
      reply = await callGemini(process.env.GEMINI_API_KEY, systemPrompt, question, history);
      source = "gemini";
    } else if (process.env.OPENAI_API_KEY) {
      reply = await callOpenAI(process.env.OPENAI_API_KEY, systemPrompt, question, history);
      source = "openai";
    }
  } catch (error) {
    console.error("Voice agent LLM call failed, falling back:", error.message);
  }

  if (!reply) {
    reply = buildDeterministicFallback(question, replyLang);
    source = "grounded-local";
  }

  res.statusCode = 200;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.end(JSON.stringify({
    reply: sanitizeForSpeech(reply),
    language: replyLang,
    source
  }));
};
