// Vercel Serverless Function: Secure Google Gemini AI Proxy
// Keeps GEMINI_API_KEY strictly on the server side
// Features: Restricted CORS, bounded IP rate-limiting, payload validation, and strict timeout cascade.

import { AI_SYSTEM_PROMPT } from '../src/services/aiSystemPrompt.js';

const ALLOWED_LOCAL_ORIGINS = new Set([
  'https://shiyab.vercel.app',
  'http://localhost:3000',
  'http://localhost:4173',
  'http://localhost:5173',
]);

function isAllowedOrigin(origin) {
  if (!origin) return false;
  if (ALLOWED_LOCAL_ORIGINS.has(origin)) return true;
  try {
    const { protocol, hostname } = new URL(origin);
    return (
      protocol === 'https:' &&
      hostname.endsWith('.vercel.app') &&
      (hostname === 'shiyab.vercel.app' || hostname.startsWith('shiyab-'))
    );
  } catch {
    return false;
  }
}

// Bounded per-instance IP rate limiting map
const rateLimitMap = new Map();
const RATE_LIMIT_WINDOW_MS = 60 * 1000; // 1 minute
const MAX_REQUESTS_PER_WINDOW = 20;     // Max 20 queries/minute per IP
const MAX_TRACKED_IPS = 2000;

function isRateLimited(ip) {
  const now = Date.now();
  const record = rateLimitMap.get(ip);

  if (!record || now > record.resetTime) {
    if (!record && rateLimitMap.size >= MAX_TRACKED_IPS) {
      const oldestKey = rateLimitMap.keys().next().value;
      rateLimitMap.delete(oldestKey);
    }
    rateLimitMap.set(ip, { count: 1, resetTime: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  if (record.count >= MAX_REQUESTS_PER_WINDOW) {
    return true;
  }

  record.count += 1;
  return false;
}

export default async function handler(req, res) {
  const origin = req.headers.origin;
  const originAllowed = isAllowedOrigin(origin);

  if (originAllowed) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
  }
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    if (origin && !originAllowed) {
      return res.status(403).end();
    }
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed. Use POST.' });
  }

  if (origin && !originAllowed) {
    return res.status(403).json({ error: 'Origin not permitted.' });
  }

  // 1. IP Rate Limiting
  const clientIp = (
    req.headers['x-vercel-forwarded-for'] ||
    req.headers['x-real-ip'] ||
    req.headers['x-forwarded-for'] ||
    req.socket?.remoteAddress ||
    'anonymous'
  ).split(',')[0].trim();

  if (isRateLimited(clientIp)) {
    return res.status(429).json({
      error: 'Too many requests. Please wait a moment before sending another query.',
    });
  }

  // 2. Server-side API Key check (strictly GEMINI_API_KEY, never VITE_*)
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(503).json({
      error: 'AI service is temporarily unavailable (API key not configured on server).',
    });
  }

  // 3. Payload & Input Validation
  const { messages } = req.body || {};
  if (!messages || !Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({ error: 'Invalid payload: messages array is required.' });
  }

  if (messages.length > 10) {
    return res.status(400).json({ error: 'Payload exceeds maximum history length (10 messages).' });
  }

  let totalChars = 0;
  const sanitizedMessages = [];

  for (const m of messages) {
    if (!m || typeof m !== 'object' || (m.role !== 'user' && m.role !== 'model')) {
      return res.status(400).json({ error: 'Invalid message role or structure.' });
    }

    const textPart = m.parts?.[0]?.text;
    if (typeof textPart !== 'string') {
      return res.status(400).json({ error: 'Each message must include a text part string.' });
    }

    const cleanText = textPart.trim().slice(0, 800);
    if (!cleanText) {
      return res.status(400).json({ error: 'Message text cannot be empty.' });
    }

    totalChars += cleanText.length;
    sanitizedMessages.push({
      role: m.role,
      parts: [{ text: cleanText }],
    });
  }

  if (totalChars > 3500) {
    return res.status(400).json({ error: 'Total message content exceeds character limit (3500 chars).' });
  }

  if (sanitizedMessages[0].role !== 'user') {
    return res.status(400).json({ error: 'Conversation must start with a user turn.' });
  }

  // 4. Model Cascade bounded safely inside Vercel 10s limit
  const models = ['gemini-flash-lite-latest', 'gemini-3.5-flash-lite'];
  const deadline = Date.now() + 8500;

  for (const model of models) {
    const remainingMs = deadline - Date.now();
    if (remainingMs < 1500) break;

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), Math.min(remainingMs, 5000));

    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
      const response = await fetch(url, {
        method: 'POST',
        signal: controller.signal,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{ text: AI_SYSTEM_PROMPT }],
          },
          contents: sanitizedMessages,
          generationConfig: {
            temperature: 0.3,
            maxOutputTokens: 320,
          },
        }),
      });

      if (response.ok) {
        const data = await response.json();
        const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || '';
        if (reply) {
          return res.status(200).json({ text: reply });
        }
      } else if (response.status >= 400 && response.status < 500 && response.status !== 429) {
        break;
      }
    } catch {
      // Continue to fallback model
    } finally {
      clearTimeout(timeoutId);
    }
  }

  return res.status(502).json({
    error: 'Unable to reach AI services at this moment. Please use local suggestions.',
  });
}
