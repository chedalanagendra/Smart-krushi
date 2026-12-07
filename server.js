/**
 * Lightweight local Node server for RythuMitra (Smart-krushi).
 * Serves static site assets and mounts `/api/voice-agent` and `/api/tts`.
 * Usage: node server.js
 */
const http = require("http");
const fs = require("fs");
const path = require("path");

const voiceAgentHandler = require("./api/voice-agent");
const ttsHandler = require("./api/tts");

const ROOT_DIR = path.resolve(__dirname);
const PORT = Number(process.env.PORT) || 3000;

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".webp": "image/webp"
};

function serveStatic(reqPath, res) {
  let cleanPath = decodeURIComponent(reqPath.split("?")[0]);
  if (cleanPath === "/") cleanPath = "/index.html";

  const targetPath = path.resolve(ROOT_DIR, "." + cleanPath);
  if (!targetPath.startsWith(ROOT_DIR)) {
    res.statusCode = 403;
    res.end("Forbidden");
    return;
  }

  fs.readFile(targetPath, (err, content) => {
    if (err) {
      res.statusCode = err.code === "ENOENT" ? 404 : 500;
      res.end(err.code === "ENOENT" ? "Not found" : "Server error");
      return;
    }
    const ext = path.extname(targetPath).toLowerCase();
    res.statusCode = 200;
    res.setHeader("Content-Type", MIME_TYPES[ext] || "application/octet-stream");
    res.end(content);
  });
}

const server = http.createServer(async (req, res) => {
  const urlPath = (req.url || "/").split("?")[0];

  if (urlPath === "/api/voice-agent") {
    await voiceAgentHandler(req, res);
    return;
  }
  if (urlPath === "/api/tts") {
    await ttsHandler(req, res);
    return;
  }

  if (req.method !== "GET" && req.method !== "HEAD") {
    res.statusCode = 405;
    res.end("Method not allowed");
    return;
  }

  serveStatic(req.url || "/", res);
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`RythuMitra running at http://127.0.0.1:${PORT}`);
});
