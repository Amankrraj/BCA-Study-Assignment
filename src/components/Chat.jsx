import { useEffect, useRef, useState } from 'react';
import { KEYS, useStored } from '../lib/storage.js';
import { answerOffline, askLive, askSiteAI } from '../lib/tutor.js';
import RichText from './RichText.jsx';
import Hero from './Hero.jsx';
import TodayPlan from './TodayPlan.jsx';
import { SendIcon } from './Icons.jsx';

const SUGGESTIONS = [
  'Explain pointers in C with an example',
  'Short notes on normalization',
  'SQL join example',
  'Practice questions on Core Java',
  'Explain the OSI model',
  'C++ program using inheritance',
];

const welcomeText = (name) => [
  `### Namaste ${name || 'Aman'} 👋`,
  'I am your BCA study assistant. I use the free live AI when you are online, and built-in BCA notes when you are offline. No API key is needed.',
  '',
  '**Ask me to:**',
  '- Explain a topic simply, with examples and code (C, C++, Java, Python, SQL, PHP, HTML/CSS/JS, VB.Net)',
  '- Make short notes: say "short notes on normalization"',
  '- Generate practice questions: say "practice questions on DBMS"',
  '- List predicted important questions: say "important questions for OS"',
].join('\n');

export default function Chat({ settings, live, online, isOnline, aiSource, model, userName, onToggleMode, onOpenSettings, onOpenExams }) {
  const [messages, setMessages] = useStored(KEYS.chat, []);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const endRef = useRef(null);
  const taRef = useRef(null);
  const prevLen = useRef(messages.length);

  // Scroll to the newest message only when a message is added in this visit.
  // On first open the page stays at the top so the study plan card is visible.
  useEffect(() => {
    const grew = messages.length > prevLen.current;
    prevLen.current = messages.length;
    if (grew || busy) endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages.length, busy]);

  const autoGrow = () => {
    const el = taRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = Math.min(130, el.scrollHeight) + 'px';
  };

  const send = async (raw) => {
    const text = (raw ?? input).trim();
    if (!text || busy) return;
    const userMsg = { role: 'user', content: text };
    const history = messages.slice(-8).map((m) => ({ role: m.role, content: m.content }));
    setMessages((m) => [...m, userMsg].slice(-60));
    setInput('');
    setBusy(true);
    if (taRef.current) taRef.current.style.height = 'auto';

    let reply;
    let source = 'offline';
    if (live) {
      try {
        reply =
          aiSource === 'own'
            ? await askLive({
                endpoint: settings.endpoint,
                apiKey: settings.apiKey,
                model: settings.model,
                history,
                question: text,
              })
            : await askSiteAI({ history, question: text });
        source = 'live';
      } catch (err) {
        const reason = (err && err.message ? err.message : 'request failed').replace(/\.$/, '');
        reply = `**Live model failed:** ${reason}. I answered with the offline tutor instead.\n\n` + answerOffline(text);
      }
    } else {
      reply = answerOffline(text);
    }
    setMessages((m) => [...m, { role: 'assistant', content: reply, source }].slice(-60));
    setBusy(false);
  };

  const onSubmit = (e) => {
    e.preventDefault();
    send();
  };

  const onKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      send();
    }
  };

  const clearChat = () => {
    if (window.confirm('Clear the chat history?')) setMessages([]);
  };

  return (
    <section>
      <Hero
        live={live}
        online={online}
        isOnline={isOnline}
        aiSource={aiSource}
        model={model}
        canClear={messages.length > 0}
        onClear={clearChat}
        onOpenSettings={onOpenSettings}
        onToggleMode={onToggleMode}
      />

      <TodayPlan onOpenExams={onOpenExams} />

      <div className="chat-list">
        {messages.length === 0 && (
          <>
            <div className="bubble-ai">
              <div className="ai-label"><span className="live-dot" /> Tutor</div>
              <RichText text={welcomeText(userName)} />
            </div>
            <div>
              <div className="eyebrow" style={{ marginBottom: 8 }}>Try one of these</div>
              <div className="chips">
                {SUGGESTIONS.map((s) => (
                  <button key={s} className="chip" onClick={() => send(s)}>{s}</button>
                ))}
              </div>
            </div>
          </>
        )}

        {messages.map((m, i) => (
          m.role === 'user' ? (
            <div className="bubble-user" key={i}>{m.content}</div>
          ) : (
            <div className="bubble-ai" key={i}>
              <div className="ai-label">
                <span className="live-dot" />
                Tutor{m.source === 'live' ? ' · live' : ''}
              </div>
              <RichText text={m.content} />
            </div>
          )
        ))}

        {busy && (
          <div className="bubble-ai">
            <div className="ai-label"><span className="live-dot" /> Tutor</div>
            <div className="typing" aria-label="Thinking"><span /><span /><span /></div>
          </div>
        )}
        <div ref={endRef} />
      </div>

      <div className="composer">
        <form className="composer-box" onSubmit={onSubmit}>
          <textarea
            ref={taRef}
            rows={1}
            value={input}
            placeholder="Ask any BCA question…"
            onChange={(e) => { setInput(e.target.value); autoGrow(); }}
            onKeyDown={onKeyDown}
            aria-label="Your question"
          />
          <button type="submit" className="sendbtn" disabled={!input.trim() || busy} aria-label="Send">
            <SendIcon size={19} />
          </button>
        </form>
        <p className="chat-hint">
          {!isOnline ? 'No internet. Offline tutor is active. Live model returns when you are back online.' : !online ? 'Offline mode is on. Switch to Online in the header to use the live model.' : live ? 'Live answers. Offline tutor takes over if the request fails.' : (
            <>Offline tutor. <button className="linkbtn" style={{ fontSize: 11 }} onClick={onOpenSettings}>Add an API key</button> to use a live model.</>
          )}
        </p>
      </div>
    </section>
  );
}
