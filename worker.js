// Cloudflare Worker for the BCA Study Assignment site.
// It serves the built static files and adds a small free-AI proxy:
//   GET  /api/health -> { ready, model }
//   POST /api/chat   -> { text, model }  (body: { messages: [{ role, content }, ...] })
// The AI key stays on the server as the Worker secret AI_API_KEY.
// Optional: AI_BASE_URL (default Groq) and AI_MODEL (default openai/gpt-oss-120b).

const DEFAULT_BASE_URL = 'https://api.groq.com/openai/v1';
const DEFAULT_MODEL = 'openai/gpt-oss-120b';

const SYSTEM_PROMPT = [
  'You are a friendly BCA study tutor for Aman, a BCA student in India (Sanskrit University / Purvanchal-style curriculum).',
  'Explain topics simply, in short sentences, with small examples. Give code snippets for C, C++, Java, Python, SQL, PHP, HTML/CSS/JS and VB.Net when useful.',
  'Use short markdown: headings, bullet points and fenced code blocks. Keep answers exam-focused. If asked for notes, give crisp bullet notes. If asked for practice questions, give questions with answers.',
  'If you are not sure about a fact, say so. Do not claim to have real leaked question papers.',
].join(' ');

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
  });
}

function config(env) {
  const apiKey = (env.AI_API_KEY || '').trim();
  const base = (env.AI_BASE_URL || DEFAULT_BASE_URL).trim().replace(/\/+$/, '');
  const model = (env.AI_MODEL || DEFAULT_MODEL).trim();
  return { apiKey, base, model };
}

async function handleChat(request, env) {
  if (request.method !== 'POST') return json({ error: 'Use POST' }, 405);
  const { apiKey, base, model } = config(env);
  if (!apiKey) return json({ error: 'The free AI is not set up yet. Add the AI_API_KEY secret.' }, 503);

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: 'Bad request body' }, 400);
  }

  const messages = (Array.isArray(body?.messages) ? body.messages : [])
    .filter((m) => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string' && m.content.trim())
    .slice(-10)
    .map((m) => ({ role: m.role, content: m.content.slice(0, 6000) }));
  if (!messages.some((m) => m.role === 'user')) return json({ error: 'No question was sent' }, 400);

  const url = /\/chat\/completions$/.test(base) ? base : base + '/chat/completions';
  let upstream;
  try {
    upstream = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + apiKey },
      body: JSON.stringify({
        model,
        messages: [{ role: 'system', content: SYSTEM_PROMPT }, ...messages],
        temperature: 0.4,
        max_tokens: 1500,
      }),
    });
  } catch {
    return json({ error: 'Could not reach the AI service' }, 502);
  }

  if (!upstream.ok) {
    let detail = 'HTTP ' + upstream.status;
    try {
      const j = await upstream.json();
      if (j?.error?.message) detail = String(j.error.message).slice(0, 200);
    } catch {
      /* ignore parse errors */
    }
    if (upstream.status === 429) return json({ error: 'Free AI limit reached. Try again in a minute.' }, 429);
    return json({ error: 'AI service error: ' + detail }, 502);
  }

  let data;
  try {
    data = await upstream.json();
  } catch {
    return json({ error: 'Bad reply from the AI service' }, 502);
  }
  const text = (data?.choices?.[0]?.message?.content || '').trim();
  if (!text) return json({ error: 'Empty reply from the model' }, 502);
  return json({ text, model });
}

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (pathname === '/api/health') {
      const { apiKey, model } = config(env);
      return json({ ready: Boolean(apiKey), model });
    }
    if (pathname === '/api/chat') return handleChat(request, env);
    return env.ASSETS.fetch(request);
  },
};
