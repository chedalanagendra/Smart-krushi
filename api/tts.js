/**
 * Serverless Text-to-Speech endpoint (`POST /api/tts`).
 *
 * Keeps API keys strictly on the server via environment variables:
 * - `GOOGLE_TTS_API_KEY` (Google Cloud Text-to-Speech, supports te-IN & en-IN)
 * - `OPENAI_API_KEY` (OpenAI Audio Speech API)
 * - Zero-key server fallback via public Google Translate TTS audio stream
 */

function chunkTextForTts(text, maxLen = 170) {
  const clean = String(text || "").replace(/\s+/g, " ").trim();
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
            part = word.slice(0, maxLen);
          }
        }
        current = part;
      }
    }
  }
  if (current) chunks.push(current);
  return chunks;
}

async function synthesizeGoogleCloudTts(apiKey, text, lang) {
  const languageCode = lang === "te" ? "te-IN" : "en-IN";
  const voiceName = lang === "te" ? "te-IN-Standard-A" : "en-IN-Standard-A";
  const url = `https://texttospeech.googleapis.com/v1/text:synthesize?key=${encodeURIComponent(apiKey)}`;

  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      input: { text },
      voice: { languageCode, name: voiceName },
      audioConfig: { audioEncoding: "MP3", speakingRate: lang === "te" ? 0.96 : 1.0 }
    })
  });

  if (!response.ok) {
    throw new Error(`Google Cloud TTS failed (${response.status})`);
  }
  const data = await response.json();
  if (!data?.audioContent) throw new Error("Empty Google Cloud TTS audio");
  return Buffer.from(data.audioContent, "base64");
}

async function synthesizeOpenAITts(apiKey, text) {
  const response = await fetch("https://api.openai.com/v1/audio/speech", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model: process.env.OPENAI_TTS_MODEL || "gpt-4o-mini-tts",
      voice: process.env.OPENAI_TTS_VOICE || "alloy",
      input: text,
      response_format: "mp3"
    })
  });

  if (!response.ok) {
    throw new Error(`OpenAI TTS failed (${response.status})`);
  }
  const arrayBuffer = await response.arrayBuffer();
  return Buffer.from(arrayBuffer);
}

async function synthesizePublicTts(text, lang) {
  const tl = lang === "te" ? "te" : "en-IN";
  const chunks = chunkTextForTts(text, 170);
  const buffers = [];

  for (const chunk of chunks) {
    const url = `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=${encodeURIComponent(tl)}&q=${encodeURIComponent(chunk)}`;
    const response = await fetch(url, {
      headers: {
        "User-Agent": "Mozilla/5.0"
      }
    });
    if (!response.ok) {
      throw new Error(`Public TTS failed (${response.status})`);
    }
    const arrayBuffer = await response.arrayBuffer();
    buffers.push(Buffer.from(arrayBuffer));
  }

  return Buffer.concat(buffers);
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

  const text = String(body.text || "").trim().slice(0, 1200);
  const lang = body.lang === "te" ? "te" : "en";

  if (!text) {
    res.statusCode = 400;
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.end(JSON.stringify({ error: "Text is required." }));
    return;
  }

  try {
    let audioBuffer = null;

    if (process.env.GOOGLE_TTS_API_KEY) {
      audioBuffer = await synthesizeGoogleCloudTts(process.env.GOOGLE_TTS_API_KEY, text, lang);
    } else if (process.env.OPENAI_API_KEY) {
      audioBuffer = await synthesizeOpenAITts(process.env.OPENAI_API_KEY, text);
    } else {
      audioBuffer = await synthesizePublicTts(text, lang);
    }

    res.statusCode = 200;
    res.setHeader("Content-Type", "audio/mpeg");
    res.setHeader("Cache-Control", "no-store");
    res.end(audioBuffer);
  } catch (error) {
    res.statusCode = 502;
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.end(JSON.stringify({ error: error.message || "Text-to-speech synthesis failed." }));
  }
};
