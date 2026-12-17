import { KB } from '../data/kb.js';
import { ALL_SUBJECTS, SUBJECT_MAP, YEARS } from '../data/index.js';

// ---------------------------------------------------------------------------
// Subject and knowledge-base matching
// ---------------------------------------------------------------------------

const ALIASES = {
  cf: ['computer fundamental', 'computer fundamentals', 'cf', 'generations of computer', 'input device', 'output device', 'block diagram of computer', 'human brain'],
  office: ['ms office', 'office automation', 'microsoft office', 'ms word', 'mail merge', 'ms excel', 'excel', 'powerpoint', 'ms powerpoint', 'ms access', 'outlook', 'worksheet', 'workbook'],
  web: ['html', 'css', 'javascript', 'js', 'web application', 'web page', 'web design', 'flexbox', 'dom', 'responsive design'],
  cprog: ['c program', 'c programs', 'c language', 'in c', 'c code', 'algorithm', 'flowchart', 'c basics', 'c loop', 'c pointer', 'c array', 'c function'],
  os: ['operating system', 'operating systems', 'os', 'linux', 'windows', 'deadlock', 'scheduling', 'paging', 'segmentation', 'virtual memory', 'process', 'fcfs', 'sjf', 'round robin', 'disk scheduling', 'unix'],
  sad: ['sad', 'software engineering', 'sdlc', 'software analysis', 'waterfall', 'spiral model', 'prototyping', 'dfd', 'data flow diagram', 'srs', 'software testing', 'black box', 'white box', 'cocomo', 'system analyst'],
  ds: ['data structure', 'data structures', 'ds', 'stack', 'queue', 'linked list', 'binary tree', 'bst', 'binary search tree', 'graph', 'bfs', 'dfs', 'sorting', 'bubble sort', 'quick sort', 'merge sort', 'binary search', 'linear search', 'hashing', 'traversal', 'heap'],
  dco: ['dco', 'digital system', 'computer organization', 'computer architecture', 'logic gate', 'logic gates', 'boolean algebra', 'k-map', 'kmap', 'flip-flop', 'flip flop', 'half adder', 'full adder', 'multiplexer', 'von neumann', 'number system', 'addressing mode', 'memory hierarchy', 'de morgan'],
  cpp: ['c++', 'cpp', 'object oriented', 'oop', 'constructor', 'destructor', 'inheritance', 'virtual function', 'operator overloading', 'function overloading', 'polymorphism', 'class in c++', 'templates'],
  java: ['java', 'jvm', 'jdk', 'jre', 'bytecode', 'thread', 'multithreading', 'exception handling', 'arraylist', 'hashmap', 'stringbuffer', 'interface', 'abstract class', 'runnable', 'try catch', 'jdbc'],
  cn: ['computer network', 'computer networks', 'networking', 'cn', 'osi', 'osi model', 'tcp', 'tcp/ip', 'udp', 'ip address', 'subnet', 'subnetting', 'dns', 'http', 'router', 'topology', 'topologies', 'lan', 'wan', 'hub', 'switch', 'transmission media', 'network device', 'ipv4'],
  python: ['python', 'py', 'dictionary in python', 'list in python', 'tuple', 'lambda', 'mini project', 'pandas'],
  vbnet: ['vb.net', 'vbnet', 'vb .net', 'visual basic', 'vb program', 'vb', '.net', 'clr', 'ado.net', 'windows form', 'sqldatareader', 'sqldataadapter'],
  dbms: ['dbms', 'sql', 'sql server', 'database', 'select query', 'join', 'inner join', 'left join', 'normalization', 'normalisation', '1nf', '2nf', '3nf', 'bcnf', 'primary key', 'foreign key', 'candidate key', 'acid', 'transaction', 'er diagram', 'create table', 'group by', 'stored procedure', 'trigger', 'indexing', 'relational model'],
  php: ['php', 'mysqli', 'session', 'cookie', 'server side scripting', 'php form', 'php mysql'],
  ai: ['artificial intelligence', 'ai', 'turing test', 'expert system', 'machine learning', 'supervised', 'unsupervised', 'reinforcement learning', 'nlp', 'natural language processing', 'heuristic', 'a* search', 'a*', 'intelligent agent', 'neural network', 'robotics', 'computer vision', 'water jug'],
  multimedia: ['multimedia', 'bitmap', 'vector graphics', 'sampling rate', 'bit depth', 'frame rate', 'lossy', 'lossless', 'compression', 'animation', 'gif', 'mp3', 'cmyk', 'rgb', 'authoring tool', 'hypermedia'],
  gs: ['general studies', 'fundamental rights', 'constitution', 'inflation', 'gdp', 'panchayati raj', 'isro', 'pollution', 'current affairs'],
  hindi: ['hindi', 'निबंध', 'संधि', 'समास', 'मुहावरे', 'पत्र लेखन', 'संक्षेपण', 'पल्लवन', 'व्याकरण', 'अनुवाद'],
  'sub1-y1': ['information technology', 'e-commerce', 'e-governance', 'phishing', 'cyber security', 'it fundamentals'],
  'sub2-y1': ['business communication', 'business letter', 'job application', 'email etiquette', 'non-verbal', 'communication process'],
  'sub1-y2': ['discrete mathematics', 'set theory', 'tautology', 'truth table', 'permutation', 'combination', 'matrix', 'determinant', 'graph theory'],
  'sub2-y2': ['accounting', 'trial balance', 'journal', 'ledger', 'tally', 'current ratio', 'balance sheet', 'double entry', 'depreciation'],
};

const SUBJECT_IDS = Object.keys(ALIASES);
const SUBJECT_NAME_HINTS = {
  web: ['web'],
  cprog: ['c'],
  os: ['os'],
  ds: ['ds'],
  cn: ['cn'],
  ai: ['ai'],
  gs: ['gs'],
  hindi: ['hindi'],
};

function escapeRe(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// Check whether a key occurs in the text. Short keys and keys with symbols
// need word boundaries so "ai" does not match "explain".
function hasKey(text, key) {
  if (key.length <= 3 || /[^a-z0-9 ]/.test(key)) {
    return new RegExp('(^|[^a-z0-9])' + escapeRe(key) + '([^a-z0-9]|$)', 'i').test(text);
  }
  return text.includes(key);
}

// Explicit language or subject cues. When a question names a language
// ("Python program for bubble sort"), that subject wins over topic words.
const LANG_CUES = {
  python: [/\bpython\b/, /\bpy\b/],
  java: [/\bjava\b/],
  cpp: [/\bc\+\+\b/, /\bcpp\b/],
  cprog: [/\bc program/, /\bc programs/, /\bc language/, /\bin c\b/, /\bc code/],
  php: [/\bphp\b/],
  vbnet: [/\bvb\.?net\b/, /visual basic/],
  web: [/\bjavascript\b/, /\bhtml\b/, /\bcss\b/],
  dbms: [/\bsql\b/, /\bdbms\b/],
  hindi: [/[\u0900-\u097F]/],
};

export function detectSubjects(question) {
  const q = ' ' + question.toLowerCase().replace(/[?!.,;:()]/g, ' ').replace(/\s+/g, ' ') + ' ';
  const scores = {};
  SUBJECT_IDS.forEach((id) => {
    let score = 0;
    ALIASES[id].forEach((a) => {
      if (hasKey(q, a)) score += a.includes(' ') ? 4 : 3;
    });
    (LANG_CUES[id] || []).forEach((re) => {
      if (re.test(q)) score += 6;
    });
    // Full subject name words give a strong signal.
    const s = SUBJECT_MAP[id];
    if (s) {
      const main = s.name.toLowerCase().split(/[:(·]/)[0].trim();
      if (main.length > 4 && q.includes(main)) score += 6;
    }
    if (score > 0) scores[id] = score;
  });
  return Object.entries(scores).sort((a, b) => b[1] - a[1]).map(([id, score]) => ({ id, score }));
}

export function matchKB(question, subjectId) {
  const q = question.toLowerCase().replace(/\s+/g, ' ');
  let best = null;
  KB.forEach((entry) => {
    let score = 0;
    entry.keys.forEach((k) => {
      if (hasKey(q, k)) score += k.length + k.split(' ').length * 2;
    });
    if (score > 0 && subjectId) {
      if (entry.subject === subjectId) score += 2;
      // If the question names a language (C, Python, Java, ...), notes from
      // other subjects need a much clearer match to win, and notes from a
      // different language lose more.
      else if (LANG_CUES[subjectId]) score -= LANG_CUES[entry.subject] ? 6 : 3;
    }
    if (!best || score > best.score) best = { entry, score };
  });
  if (best && best.score >= 4) return best;
  return null;
}

// ---------------------------------------------------------------------------
// Offline tutor
// ---------------------------------------------------------------------------

const STOP = new Set(['practice', 'questions', 'question', 'short', 'notes', 'note', 'explain', 'about', 'please', 'give', 'make', 'some', 'from', 'with', 'example', 'examples', 'important', 'predicted', 'prediction', 'the', 'and', 'for', 'what', 'how', 'write', 'bca', 'subject', 'topic', 'this', 'that', 'difference', 'between', 'simply', 'easy', 'in', 'on', 'of', 'to', 'a', 'an', 'me', 'my', 'is', 'are', 'do', 'does', 'can', 'you', 'tell', 'more', 'few', 'also', 'using', 'use', 'point', 'marks', 'exam', 'likely', 'why', 'it', 'its']);

function keywords(question) {
  return [...new Set(question.toLowerCase().replace(/[^a-z0-9+# ]/g, ' ').split(/\s+/).filter((w) => w.length > 2 && !STOP.has(w)))];
}

function yearLabel(id) {
  return YEARS.find((y) => y.id === id)?.label || '';
}

function listSubjects() {
  return ALL_SUBJECTS.map((s) => `- **${s.name}** (${yearLabel(s.papers[0]?.split('-')[0])})`).join('\n');
}

function subjectOverview(subject) {
  const high = [];
  const seen = new Set();
  subject.predicted.forEach((p) => {
    if (p.tag === 'High' && !seen.has(p.topic)) {
      seen.add(p.topic);
      high.push(p.topic);
    }
  });
  const kbTitles = KB.filter((e) => e.subject === subject.id).slice(0, 4).map((e) => e.title);
  return [
    `### ${subject.name}`,
    `${subject.desc}`,
    '',
    '**Topics in the syllabus**',
    ...subject.topics.map((t, i) => `${i + 1}. **${t.name}** — ${t.sub.join(', ')}`),
    '',
    '**Most likely exam topics** (from the predicted question list)',
    ...high.map((t) => `- ${t}`),
    '',
    kbTitles.length ? `**You can ask me to explain:** ${kbTitles.join('; ')}` : '',
    `**Try:** "short notes on ${subject.topics[0].name}", "practice questions on ${subject.short}"`,
  ].filter(Boolean).join('\n');
}

function practiceQuestions(question, subject) {
  const words = keywords(question);
  const matched = subject.quiz.filter((item) => {
    const hay = (item.q + ' ' + item.e).toLowerCase();
    return words.some((w) => hay.includes(w));
  });
  const target = Math.min(8, Math.max(5, matched.length));
  const rest = subject.quiz.filter((i) => !matched.includes(i));
  const picks = [...matched, ...rest].slice(0, target);
  const letters = ['A', 'B', 'C', 'D'];
  const lines = [
    `### Practice questions — ${subject.name}`,
    `_${picks.length} questions. Attempt them first, then check the answer key._`,
    '',
  ];
  picks.forEach((item, i) => {
    lines.push(`**${i + 1}.** ${item.q}`);
    item.o.forEach((opt, j) => lines.push(`- ${letters[j]}) ${opt}`));
    lines.push('');
  });
  lines.push('**Answer key**');
  picks.forEach((item, i) => {
    lines.push(`${i + 1}. **${letters[item.a]}) ${item.o[item.a]}** — ${item.e}`);
  });
  lines.push('', 'Want a full scored quiz with a timer? Open the **Quiz** tab.');
  return lines.join('\n');
}

function predictedQuestions(subject) {
  const order = { High: 0, Medium: 1, Low: 2 };
  const items = [...subject.predicted].sort((a, b) => order[a.tag] - order[b.tag]);
  return [
    `### Predicted important questions — ${subject.name}`,
    '_AI-predicted practice questions based on topic weight and common repeat patterns. These are not real or leaked papers._',
    '',
    ...items.map((p) => `- **[${p.tag}] ${p.topic} · ${p.type}** — ${p.q}\n  - Why likely: ${p.why}`),
    '',
    'See the **Predict** tab for every subject.',
  ].join('\n');
}

function shortNotes(question, subject, kb) {
  if (kb) return kb.entry.body;
  if (subject) {
    const words = keywords(question);
    const topic = subject.topics.find((t) => words.some((w) => t.name.toLowerCase().includes(w) || t.sub.join(' ').toLowerCase().includes(w)));
    if (topic) {
      return [
        `### Short notes: ${topic.name}`,
        `_Subject: ${subject.name}_`,
        '',
        '**Points to cover**',
        ...topic.sub.map((s) => `- ${s}`),
        '',
        `**Exam tip:** write the definition first, then explain each point in one or two lines, and finish with one example or diagram.`,
      ].join('\n');
    }
    return subjectOverview(subject);
  }
  return null;
}

export function answerOffline(question) {
  const raw = (question || '').trim();
  const q = raw.toLowerCase();
  if (!raw) return 'Please type a question.';

  // Greetings and help.
  if (/^(hi|hii+|hello|hey|namaste|namaskar|good (morning|afternoon|evening))\b/i.test(q) && q.split(/\s+/).length <= 4) {
    return [
      'Hello Aman! I am your BCA study assistant. I work **offline** with a built-in BCA knowledge base, so you do not need any API key.',
      '',
      '**I can:**',
      '- Explain any BCA topic simply, with examples and code (C, C++, Java, Python, SQL, PHP, HTML/CSS/JS, VB.Net)',
      '- Make short notes on a topic',
      '- Generate practice questions for any subject',
      '- Show predicted important questions for a subject',
      '',
      '**Try asking:**',
      '- "Explain pointers in C with an example"',
      '- "Short notes on normalization"',
      '- "Practice questions on Core Java"',
      '- "SQL join example"',
      '- "What is deadlock in OS?"',
    ].join('\n');
  }
  if (/\b(what can you do|help|how do you work|who are you|features)\b/i.test(q) && q.split(/\s+/).length <= 8) {
    return [
      'I am your offline BCA tutor. I match your question with a built-in knowledge base of BCA subjects and give a simple answer with examples.',
      '',
      '- **Explain:** "explain <topic>" or just ask your question.',
      '- **Short notes:** "short notes on <topic>".',
      '- **Practice:** "practice questions on <subject>" or "quiz me on <topic>".',
      '- **Important questions:** "important questions for DBMS".',
      '',
      'If you add an OpenAI-compatible API key in **Settings**, I can also use a live model. Without a key I keep working offline.',
    ].join('\n');
  }

  const subjects = detectSubjects(raw);
  const subjectId = subjects[0]?.id || null;
  const subject = subjectId ? SUBJECT_MAP[subjectId] : null;
  const kb = matchKB(raw, subjectId || kbSubjectFromQuestion(raw));

  const wantsPractice = /\b(practice|quiz|mcq|mcqs|test me|mock test|sample questions|objective questions)\b/i.test(q) || /\bquestions?\s+(on|from|about|for)\b/i.test(q);
  const wantsNotes = /\b(short notes?|notes? (on|for|about)|make notes|write notes|summary|summarize|summarise)\b/i.test(q);
  const wantsPredicted = /\b(important question|important questions|predicted|prediction|likely question|exam question|expected question)/i.test(q);
  const wantsTopics = /\b(syllabus|topics|chapters|units)\b/i.test(q) && subject;

  if (wantsPredicted && subject) return predictedQuestions(subject);
  if (wantsTopics && subject) return subjectOverview(subject);

  if (wantsPractice) {
    if (subject) return practiceQuestions(raw, subject);
    return [
      'Which subject should I make practice questions for? Here are the subjects I know:',
      '',
      listSubjects(),
      '',
      'Example: "practice questions on DBMS".',
    ].join('\n');
  }

  if (wantsNotes) {
    const notes = shortNotes(raw, subject, kb);
    if (notes) return notes;
    return [
      'Tell me the topic for the short notes. For example:',
      '- "short notes on normalization"',
      '- "short notes on generations of computers"',
      '- "short notes on inheritance in C++"',
    ].join('\n');
  }

  // Normal explanation: knowledge base first.
  if (kb) {
    let out = kb.entry.body;
    // If the user clearly asked about a different subject than the entry, add a hint.
    if (subject && kb.entry.subject !== subject.id && subject.id !== 'cprog' && subject.id !== 'web') {
      out += `\n\n_This answer is from the ${SUBJECT_MAP[kb.entry.subject]?.name || kb.entry.subject} notes. Ask again with the topic name if you meant ${subject.name}._`;
    }
    return out;
  }

  // Subject-aware fallback: give the subject overview and related topics.
  if (subject) {
    const related = subjects.slice(1, 3).map((s) => SUBJECT_MAP[s.id]).filter(Boolean);
    let out = subjectOverview(subject);
    if (related.length) out += `\n\n_Also related: ${related.map((s) => s.name).join(', ')}._`;
    return out;
  }

  return [
    'I could not find that exact topic in my offline notes yet. I can still help with these:',
    '',
    listSubjects(),
    '',
    '**Try a clearer question, for example:**',
    '- "Explain the OSI model"',
    '- "Write a C program for bubble sort"',
    '- "What is normalization in DBMS?"',
    '- "Short notes on the box model in CSS"',
    '',
    'Or connect a live model in **Settings** for open-ended questions. The offline tutor keeps working either way.',
  ].join('\n');
}

function kbSubjectFromQuestion(question) {
  const m = matchKB(question, null);
  return m ? m.entry.subject : null;
}

// ---------------------------------------------------------------------------
// Optional live LLM (OpenAI-compatible). Offline mode never calls this.
// ---------------------------------------------------------------------------

const SYSTEM_PROMPT = [
  'You are a friendly BCA study tutor for Aman, a BCA student in India (Sanskrit University / Purvanchal-style curriculum).',
  'Explain topics simply, in short sentences, with small examples. Give code snippets for C, C++, Java, Python, SQL, PHP, HTML/CSS/JS and VB.Net when useful.',
  'Use short markdown: headings, bullet points and fenced code blocks. Keep answers exam-focused. If asked for notes, give crisp bullet notes. If asked for practice questions, give questions with answers.',
  'If you are not sure about a fact, say so. Do not claim to have real leaked question papers.',
].join(' ');

export async function askLive({ endpoint, apiKey, model, history, question }) {
  const base = (endpoint || '').trim().replace(/\/+$/, '');
  if (!base) throw new Error('No endpoint set');
  const url = /\/chat\/completions$/.test(base) ? base : base + '/chat/completions';
  const messages = [
    { role: 'system', content: SYSTEM_PROMPT },
    ...(history || []).slice(-8).map((m) => ({ role: m.role, content: m.content })),
    { role: 'user', content: question },
  ];
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: 'Bearer ' + apiKey,
    },
    body: JSON.stringify({ model: model || 'gpt-4o-mini', messages, temperature: 0.4 }),
  });
  if (!res.ok) {
    let detail = 'HTTP ' + res.status;
    try {
      const j = await res.json();
      if (j?.error?.message) detail += ': ' + j.error.message;
    } catch {
      /* ignore parse errors */
    }
    throw new Error(detail);
  }
  const data = await res.json();
  const text = data?.choices?.[0]?.message?.content;
  if (!text || !text.trim()) throw new Error('Empty reply from the model');
  return text.trim();
}

// ---------------------------------------------------------------------------
// Free built-in AI (through the site's own /api/chat route).
// The API key stays in the server secret, so the browser never sees it.
// ---------------------------------------------------------------------------

export async function getSiteAI() {
  try {
    const res = await fetch('/api/health', { cache: 'no-store' });
    const type = res.headers.get('content-type') || '';
    if (!res.ok || !type.includes('application/json')) return { ready: false, model: '' };
    const data = await res.json();
    return { ready: Boolean(data?.ready), model: data?.model || '' };
  } catch {
    return { ready: false, model: '' };
  }
}

export async function askSiteAI({ history, question }) {
  const messages = [
    ...(history || []).slice(-8).map((m) => ({ role: m.role, content: m.content })),
    { role: 'user', content: question },
  ];
  const res = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages }),
  });
  const type = res.headers.get('content-type') || '';
  if (!type.includes('application/json')) throw new Error('AI route is not available');
  const data = await res.json();
  if (!res.ok) throw new Error(data?.error || 'HTTP ' + res.status);
  const text = (data?.text || '').trim();
  if (!text) throw new Error('Empty reply from the model');
  return text;
}
