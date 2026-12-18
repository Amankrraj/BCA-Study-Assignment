import { useEffect, useRef, useState } from 'react';
import { KEYS, useStored } from '../lib/storage.js';
import { answerOffline, relatedTopics } from '../lib/tutor.js';
import RichText from './RichText.jsx';
import Hero from './Hero.jsx';
import TodayPlan from './TodayPlan.jsx';
import { SendIcon, SearchIcon } from './Icons.jsx';

const SUGGESTIONS = [
  'Explain pointers in C with an example',
  'Short notes on normalization',
  'SQL join example',
  'Practice questions on Core Java',
  'Explain the OSI model',
  'C++ program using inheritance',
];

const googleUrl = (q) => 'https://www.google.com/search?q=' + encodeURIComponent(q);

const welcomeText = (name) => [
  `### Namaste ${name || 'Aman'} 👋`,
  'I am your BCA study assistant. I answer from built-in BCA notes. For more help online, tap **Search on Google** under any answer or use the Google button in the box below. No API key is needed.',
  '',
  '**Ask me to:**',
  '- Explain a topic simply, with examples and code (C, C++, Java, Python, SQL, PHP, HTML/CSS/JS, VB.Net)',
  '- Make short notes: say "short notes on normalization"',
  '- Generate practice questions: say "practice questions on DBMS"',
  '- List predicted important questions: say "important questions for OS"',
].join('\n');

export default function Chat({ isOnline, userName, onOpenExams }) {
  const [messages, setMessages] = useStored(KEYS.chat, []);
  const [input, setInput] = useState('');
  const endRef = useRef(null);
  const taRef = useRef(null);
  const prevLen = useRef(messages.length);

  // Scroll to the newest message only when a message is added in this visit.
  // On first open the page stays at the top so the study plan card is visible.
  useEffect(() => {
    const grew = messages.length > prevLen.current;
    prevLen.current = messages.length;
    if (grew) endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages.length]);

  const autoGrow = () => {
    const el = taRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = Math.min(130, el.scrollHeight) + 'px';
  };

  const send = (raw) => {
    const text = (raw ?? input).trim();
    if (!text) return;
    const userMsg = { role: 'user', content: text };
    const reply = answerOffline(text);
    setMessages((m) => [...m, userMsg, { role: 'assistant', content: reply }].slice(-60));
    setInput('');
    if (taRef.current) taRef.current.style.height = 'auto';
  };

  const askGoogle = (raw) => {
    const text = (raw ?? input).trim();
    if (!text) return;
    window.open(googleUrl(text), '_blank', 'noopener,noreferrer');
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
        online={isOnline}
        isOnline={isOnline}
        canClear={messages.length > 0}
        onClear={clearChat}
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

        {messages.map((m, i) => {
          if (m.role === 'user') {
            return (
              <div className="user-row" key={i}>
                <div className="bubble-user">{m.content}</div>
                <a className="search-link" href={googleUrl(m.content)} target="_blank" rel="noopener noreferrer">
                  <SearchIcon size={13} /> Search on Google
                </a>
              </div>
            );
          }
          const prev = i > 0 && messages[i - 1].role === 'user' ? messages[i - 1].content : '';
          const related = prev ? relatedTopics(prev) : [];
          return (
            <div className="bubble-ai" key={i}>
              <div className="ai-label">
                <span className="live-dot" />
                Tutor
              </div>
              <RichText text={m.content} />
              {related.length > 0 && (
                <div className="related-block">
                  <div className="related-title">Related topics</div>
                  <div className="chips">
                    {related.map((topic) => (
                      <button key={topic} className="chip related-chip" onClick={() => send('Explain ' + topic)}>
                        {topic}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              {prev && (
                <a className="search-link" href={googleUrl(prev)} target="_blank" rel="noopener noreferrer">
                  <SearchIcon size={13} /> Search on Google
                </a>
              )}
            </div>
          );
        })}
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
          <button
            type="button"
            className="sendbtn googlebtn"
            disabled={!input.trim() || !isOnline}
            aria-label="Search on Google"
            title="Search on Google"
            onClick={() => askGoogle()}
          >
            <SearchIcon size={19} />
          </button>
          <button type="submit" className="sendbtn" disabled={!input.trim()} aria-label="Send">
            <SendIcon size={19} />
          </button>
        </form>
        <p className="chat-hint">
          {isOnline
            ? 'Answers come from built-in BCA notes. Tap the Google button to search online.'
            : 'No internet. Built-in BCA notes still work.'}
        </p>
      </div>
    </section>
  );
}
