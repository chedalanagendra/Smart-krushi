# RythuMitra - Smart Farming Dashboard

A responsive farming website with a video landing page and a multilingual smart farming dashboard. Open `index.html` for the landing page; its workspace buttons lead to `dashboard.html`.

## Features
- English, Telugu and Hindi interface (language selector at top right)
- Current weather lookup using Open-Meteo geocoding and forecast APIs (no API key)
- Daily mandi price lookup by state and commodity, using AGMARKNET observations via a public API mirror
- Rule-based crop ideas from soil type, water availability and season
- Educational soil pH and NPK reading summary
- Farm revenue and net-result estimator
- Month-by-month general farming calendar
- Plant photo capture/upload with an image-analysis API integration point
- Links to official PM-KISAN, PMFBY and Soil Health Card portals
- Local demo farmer registration/login
- Responsive desktop and mobile layout

## Run the website
1. Open this folder in Visual Studio Code.
2. Run `node server.js` in a terminal.
3. Open `http://127.0.0.1:3000` to view the landing page. Select **Open farm workspace** to continue to the dashboard.
4. Internet access is needed for live weather data and optional Google Fonts. The rest of the dashboard works locally.

## Files
- `index.html` -- video landing page
- `dashboard.html` -- farming dashboard and tools
- `style.css` — dashboard styling and responsive layout
- `script.js` — interactions, translations and calculations
- `voice-agent.css` — scoped floating voice widget and transcript drawer styles
- `voice-agent.js` — bilingual (English & Telugu) speech recognition, text-to-speech, and grounded chat client
- `api/voice-agent.js` — serverless `POST /api/voice-agent` handler with server-side `GEMINI_API_KEY` / `OPENAI_API_KEY` support and grounded fallback
- `api/tts.js` — serverless `POST /api/tts` audio synthesis endpoint (supports `GOOGLE_TTS_API_KEY`, `OPENAI_API_KEY`, or zero-key server audio fallback)
- `server.js` — optional local Node server serving static files, `/api/voice-agent`, and `/api/tts`

## Bilingual Voice Agent Setup
- The floating microphone widget in the bottom-right corner supports **Auto**, **English (`en-IN`)**, and **Telugu (`te-IN`)** modes, plus a typed fallback inside the transcript drawer.
- **Telugu voice in desktop Chrome/Firefox**: Windows desktop Chrome does not ship a Telugu (`te-IN`) system voice by default. To hear real spoken Telugu audio in any browser, run `node server.js` inside the `Smart-krushi` folder and open `http://127.0.0.1:3000` (or open in Microsoft Edge, which includes a built-in Telugu voice).
- When deployed on a serverless host (e.g., Vercel), set `GEMINI_API_KEY`, `OPENAI_API_KEY`, or `GOOGLE_TTS_API_KEY` as **server environment variables**—never in client-side JavaScript.
- To add more personal bio details about yourself for visitors to ask about, update `SITE_KNOWLEDGE.owner` in `api/voice-agent.js` and `voice-agent.js`.

## Important limitations and safety notes
- This is a front-end learning/demo project. It does not have a real backend or secure authentication.
- Plant photo analysis posts the selected image as multipart form data to `POST /api/analyze-plant`. The endpoint is not implemented in this static demo; connect a validated plant-health model on a secure backend before using diagnosis results. Return JSON with `disease`, `symptoms`, `problem`, `severity`, `solutions`, and `guidance: { "en": [], "te": [] }` (optional `confidence`). The image is sent to that backend for analysis.
- Demo registration stores the entered mobile number and password in browser `localStorage` as plain text. Use only fake test details. Do not enter a real password or sensitive information.
- To launch publicly, replace demo login with a secure backend (for example, Django/Node + database), password hashing, HTTPS, server-side validation, rate limiting and privacy controls.
- Crop suggestions, soil nutrient bands and calendar tasks are broad educational examples, not agronomic prescriptions. Photo diagnosis requires a validated model and may be uncertain; confirm results with a Krishi Vigyan Kendra (KVK), agriculture department or qualified agronomist before treatment.
- Weather is fetched from Open-Meteo. Forecasts can change and should not be treated as a guarantee.
- Mandi prices are daily wholesale reports sourced from AGMARKNET through a third-party API mirror. They may be delayed or unavailable and are not guaranteed farm-gate offers.
- Scheme links point to official portals, but eligibility and application details may change.

## Suggested next upgrades
- Add a secure Django backend and farmer profile database.
- Add verified Andhra Pradesh crop calendars and KVK contacts.
- Add a secure server-side connection to the official data.gov.in market-price API for production use.
- Connect `/api/analyze-plant` to a validated model and expert-reviewed dataset, with privacy controls and localized crop-specific guidance.
