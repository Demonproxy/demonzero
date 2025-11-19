// server.js
const express = require("express");
const http = require("http");
const { createBareServer } = require("@tomphttp/bare-server-node");
const path = require("path");
const cors = require("cors");
const dotenv = require("dotenv");
const fs = require("fs");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// === Middleware setup ===
app.use(cors());
app.use(express.json());

// === /b JSON endpoint (status/info) ===
app.get("/b", (req, res) => {
  const memoryMB = (process.memoryUsage().heapUsed / 1024 / 1024).toFixed(2);

  res.json({
    versions: ["v1", "v2", "v3"],
    language: "NodeJS",
    memoryUsage: parseFloat(memoryMB),
    project: {
      name: "bare-server-node",
      description: "TOMPHTTP NodeJS Bare Server",
      repository: "https://github.com/tomphttp/bare-server-node",
      version: "2.0.5"
    }
  });
});

// === Bot detection ===
const educationPath = path.join(__dirname, "education.html");

function isBot(req) {
  const ua = (req.headers["user-agent"] || "").toLowerCase();
  return /curl|wget|python-requests|scrapy|headless|bot|spider|deepsite|deepseek/i.test(ua);
}

// Middleware: Serve educational page to bots
app.use((req, res, next) => {
  if (isBot(req)) {
    console.log(`Serving education.html to bot: ${req.ip} UA: ${req.headers["user-agent"]}`);
    res.set("Content-Type", "text/html; charset=utf-8");
    return res.sendFile(educationPath);
  }
  next();
});

// === Static serving (root folder) ===
app.use(express.static(path.join(__dirname)));

// === 404 fallback (for humans) ===
app.use((req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// === Bare server setup ===
const bareServer = createBareServer("/b/");

const server = http.createServer((req, res) => {
  if (bareServer.shouldRoute(req)) {
    bareServer.routeRequest(req, res);
  } else {
    app(req, res);
  }
});

// === WebSocket / Upgrade handling for Bare ===
server.on("upgrade", (req, socket, head) => {
  if (bareServer.shouldRoute(req)) {
    bareServer.routeUpgrade(req, socket, head);
  } else {
    socket.destroy();
  }
});

// === Start server ===
server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
