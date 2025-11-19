const fs = require('fs');
const path = require('path');

const educationHTML = fs.readFileSync(path.join(__dirname, 'education.html'), 'utf8');

module.exports = function({logger = console} = {}) {
  return (req, res, next) => {
    const ua = (req.headers['user-agent'] || '').toLowerCase();

    // ✅ 1. Known AI crawlers and data scrapers
    const aiAgents = [
      'gptbot',           // OpenAI
      'chatgpt', 
      'openai', 
      'anthropic-ai',     // Claude
      'claudebot',
      'perplexitybot',
      'cohere', 
      'google-extended',  // Google AI crawl
      'facebookexternalhit', // Meta LLM indexing
      'tiktokbot', 
      'youchat', 
      'pi.ai', 
      'bard', 
      'gemini', 
      'duckassist',
      'bingbot', 
      'copilot',          // Microsoft Copilot
      'deepseek', 
      'deepsite', 
      'diffbot', 
      'huggingface', 
      'anthropic',
      'ai',               // broad catch
    ];

    // ✅ 2. Generic automation and scrapers
    const botPatterns = [
      'bot', 'spider', 'crawler', 'fetch', 'curl', 'wget',
      'python', 'python-requests', 'scrapy', 'aiohttp',
      'node-fetch', 'go-http-client', 'httpclient', 'java',
      'headless', 'selenium', 'puppeteer', 'playwright'
    ];

    // ✅ 3. Combine regex
    const pattern = new RegExp([...aiAgents, ...botPatterns].join('|'), 'i');
    const isKnownBot = pattern.test(ua);

    // ✅ 4. Proxy / Securly / Filter detection
    const isProxy =
      req.headers['x-forwarded-for']?.includes('securly') ||
      req.headers['via']?.toLowerCase().includes('securly') ||
      req.headers['x-securly-filter'] !== undefined ||
      req.headers['via']?.includes('proxy') ||
      req.headers['x-forwarded-for']?.includes('proxy');

    // ✅ 5. Behavior-based heuristics (missing typical browser headers)
    const missingHeaders = [
      !req.headers['accept-language'],
      !req.headers['sec-ch-ua'],
      !req.headers['sec-fetch-site'],
    ].filter(Boolean).length;

    const looksLikeScript = missingHeaders >= 2;

    // ✅ 6. Final decision
    if (isKnownBot || isProxy || looksLikeScript) {
      logger.info && logger.info('Blocked AI/Bot:', req.ip, { ua });
      res.set('Content-Type', 'text/html; charset=utf-8');
      return res.status(200).send(educationHTML);
    }

    next();
  };
};
