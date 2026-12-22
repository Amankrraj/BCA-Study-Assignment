import { useEffect, useRef, useState } from 'react';
import { ALL_SUBJECTS, YEARS, SUBJECT_MAP, yearOfSubject } from '../data/index.js';
import { KEYS, useStored } from '../lib/storage.js';
import { scrollTop } from '../lib/scroll.js';
import { CheckIcon, ChevronLeft, ClockIcon } from './Icons.jsx';

const LETTERS = ['A', 'B', 'C', 'D'];
const QUIZ_SIZE = 10;

// Fisher-Yates shuffle: returns a new array in random order.
function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function fmtTime(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function fmtDate(iso) {
  try {
    return new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
  } catch {
    return '';
  }
}

export default function Quiz({ preset, clearPreset }) {
  const [best, setBest] = useStored(KEYS.quizBest, {});
  const [history, setHistory] = useStored(KEYS.quizHistory, []);
  const [subjectId, setSubjectId] = useState(null);
  const [yearFilter, setYearFilter] = useState('all');
  const [phase, setPhase] = useState('pick'); // pick | intro | run | result
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState([]);
  const [index, setIndex] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [finalTime, setFinalTime] = useState(0);
  const [newBest, setNewBest] = useState(false);
  const startRef = useRef(0);

  useEffect(() => {
    if (preset && preset.id && SUBJECT_MAP[preset.id]) {
      setSubjectId(preset.id);
      setPhase('intro');
      clearPreset?.();
    }
  }, [preset]);

  useEffect(() => {
    if (phase !== 'run') return undefined;
    startRef.current = Date.now();
    setElapsed(0);
    const t = setInterval(() => setElapsed(Math.floor((Date.now() - startRef.current) / 1000)), 500);
    return () => clearInterval(t);
  }, [phase, subjectId]);

  const subject = subjectId ? SUBJECT_MAP[subjectId] : null;

  const openSubject = (id) => {
    setSubjectId(id);
    setYearFilter('all');
    setPhase('intro');
    scrollTop();
  };

  const start = () => {
    if (!subject) return;
    const pool = yearFilter === 'all' ? subject.quiz : subject.quiz.filter((q) => q.year === yearFilter);
    if (pool.length === 0) return;
    // New random order and a fresh set every time the quiz starts.
    const picked = shuffle(pool).slice(0, Math.min(QUIZ_SIZE, pool.length));
    setQuestions(picked);
    setAnswers(Array(picked.length).fill(null));
    setIndex(0);
    setNewBest(false);
    setPhase('run');
    scrollTop();
  };

  const pick = (j) => {
    if (answers[index] !== null) return;
    setAnswers((a) => {
      const c = [...a];
      c[index] = j;
      return c;
    });
  };

  const finish = () => {
    const total = questions.length;
    const correct = answers.reduce((n, a, i) => n + (a === questions[i].a ? 1 : 0), 0);
    const pct = Math.round((correct / total) * 100);
    const time = Math.max(0, Math.floor((Date.now() - startRef.current) / 1000));
    setFinalTime(time);
    const prev = best[subjectId];
    const isNew = !prev || pct > prev.pct || (pct === prev.pct && time < (prev.time || Infinity) && pct > 0);
    setNewBest(Boolean(isNew));
    if (!prev || pct > prev.pct) {
      setBest({ ...best, [subjectId]: { pct, correct, total, time, date: new Date().toISOString() } });
    }
    setHistory([{ subjectId, pct, correct, total, time, date: new Date().toISOString() }, ...history].slice(0, 80));
    setPhase('result');
    scrollTop();
  };

  const next = () => {
    if (index < questions.length - 1) setIndex(index + 1);
    else finish();
  };

  // ---------------- Subject picker ----------------
  if (phase === 'pick') {
    const attempted = ALL_SUBJECTS.filter((s) => best[s.id]).length;
    return (
      <section>
        <div className="page-head">
          <div>
            <h1 className="page-title">Quiz</h1>
            <p className="page-sub">{Object.keys(best).length} of {ALL_SUBJECTS.length} subjects attempted. Pick a subject to start a timed quiz.</p>
          </div>
        </div>

        <div className="stack-lg">
          {YEARS.map((y) => (
            <div key={y.id}>
              <div className="eyebrow" style={{ marginBottom: 8 }}>{y.label}</div>
              <div className="stack-sm">
                {ALL_SUBJECTS.filter((s) => s.papers.some((pid) => pid.startsWith(y.id + '-'))).map((s) => {
                  const b = best[s.id];
                  return (
                    <button className="card card-tap" key={s.id} onClick={() => openSubject(s.id)} style={{ padding: 13 }}>
                      <div className="row" style={{ gap: 12 }}>
                        <span className="subj-badge">{s.short}</span>
                        <span className="grow">
                          <span className="subj-name" style={{ display: 'block' }}>{s.name}</span>
                          <span className="tiny muted">{s.quiz.length} questions</span>
                        </span>
                        {b ? <span className="badge solid">Best {b.pct}%</span> : <span className="badge soft">New</span>}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
        <p className="tiny faint center" style={{ marginTop: 18 }}>Scores, best results and history are saved in this browser.</p>
      </section>
    );
  }

  if (!subject) return null;

  // ---------------- Intro ----------------
  if (phase === 'intro') {
    const b = best[subject.id];
    const recent = history.filter((h) => h.subjectId === subject.id).slice(0, 4);
    const quizYears = [...new Set(subject.quiz.map((q) => q.year).filter(Boolean))].sort((a, b2) => b2 - a);
    const poolCount = yearFilter === 'all' ? subject.quiz.length : subject.quiz.filter((q) => q.year === yearFilter).length;
    return (
      <section className="fade-in">
        <div style={{ paddingTop: 16 }}>
          <button className="linkbtn" onClick={() => { setPhase('pick'); setSubjectId(null); }}>
            <ChevronLeft size={16} /> All subjects
          </button>
        </div>

        <div className="row-top" style={{ marginTop: 12, gap: 14 }}>
          <span className="subj-badge lg">{subject.short}</span>
          <div className="grow">
            <div className="eyebrow">{YEARS.find((y) => y.id === yearOfSubject(subject))?.label}</div>
            <h1 className="page-title" style={{ fontSize: 24 }}>{subject.name}</h1>
            <p className="page-sub">{subject.desc}</p>
          </div>
        </div>

        <div className="card mt-16">
          {quizYears.length > 0 && (
            <div style={{ marginBottom: 14 }}>
              <div className="eyebrow" style={{ marginBottom: 8 }}>Choose year</div>
              <div className="chips">
                <button className={'chip' + (yearFilter === 'all' ? ' active' : '')} onClick={() => setYearFilter('all')}>All years</button>
                {quizYears.map((y) => (
                  <button key={y} className={'chip' + (yearFilter === y ? ' active' : '')} onClick={() => setYearFilter(y)}>{y}</button>
                ))}
              </div>
            </div>
          )}
          <div className="chips">
            <span className="badge">{Math.min(QUIZ_SIZE, poolCount)} random questions</span>
            <span className="badge">{poolCount} in question bank</span>
            <span className="badge">4 options each</span>
            <span className="badge">Timer</span>
            <span className="badge">Instant explanation</span>
          </div>
          <p className="small muted" style={{ margin: '12px 0 0' }}>
            Every attempt shuffles the question bank and picks a fresh set of {Math.min(QUIZ_SIZE, poolCount)} questions, so you see new questions each time. Pick one answer for each question. The correct answer and a short explanation appear right away. At the end you get a score and a review of every wrong answer.{quizYears.length > 0 ? ' Questions from real papers show the year they came from. Pick a year above to practise only that year.' : ''}
          </p>
          <button className="btn block mt-16" onClick={start}>Start quiz</button>
        </div>

        <div className="card mt-12">
          <div className="row-between">
            <span className="eyebrow">Your record</span>
            {b && <span className="badge solid">Best {b.pct}%</span>}
          </div>
          {b ? (
            <>
              <div className="h3 mt-8">{b.correct}/{b.total} correct · {fmtTime(b.time || 0)}</div>
              <div className="tiny muted mt-4">Best score set on {new Date(b.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</div>
            </>
          ) : (
            <p className="small muted" style={{ margin: '8px 0 0' }}>No attempt yet. Your best score will be saved here after the first quiz.</p>
          )}
          {recent.length > 0 && (
            <div className="mt-12">
              <hr className="divider" style={{ marginBottom: 8 }} />
              {recent.map((h, i) => (
                <div className="row-between small" key={i} style={{ padding: '5px 0' }}>
                  <span className="muted">{fmtDate(h.date)} · {h.correct}/{h.total} · {fmtTime(h.time)}</span>
                  <span className="strong">{h.pct}%</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    );
  }

  // ---------------- Running ----------------
  if (phase === 'run') {
    if (!questions.length) return null;
    const q = questions[index];
    const answered = answers[index] !== null;
    const chosen = answers[index];
    const total = questions.length;
    const isLast = index === total - 1;
    const score = answers.reduce((n, a, i) => n + (a !== null && a === questions[i].a ? 1 : 0), 0);

    return (
      <section className="fade-in">
        <div className="row-between" style={{ paddingTop: 18 }}>
          <div>
            <div className="eyebrow">{subject.short}{q.year ? ` · ${q.year} paper` : ''}</div>
            <div className="strong" style={{ fontSize: 16 }}>Question {index + 1} of {total}</div>
          </div>
          <div className="row">
            <span className="timer-chip"><ClockIcon size={14} /> {fmtTime(elapsed)}</span>
          </div>
        </div>
        <div className="progress mt-12"><span style={{ width: `${((index + (answered ? 1 : 0)) / total) * 100}%` }} /></div>

        <div className="card mt-16">
          <div className="row-between" style={{ marginBottom: 10 }}>
            <span className="eyebrow">Score so far</span>
            <span className="tiny muted strong">{score} correct</span>
          </div>
          <h2 style={{ margin: '0 0 14px', fontSize: 18, fontWeight: 650, lineHeight: 1.4, letterSpacing: '-0.015em' }}>{q.q}</h2>
          <div className="stack-sm">
            {q.o.map((opt, j) => {
              let cls = 'option';
              if (answered) {
                if (j === q.a) cls += ' correct';
                else if (j === chosen) cls += ' wrong';
                else cls += ' dim';
              }
              return (
                <button key={j} className={cls} onClick={() => pick(j)} disabled={answered} aria-pressed={chosen === j}>
                  <span className="letter">{answered && j === q.a ? <CheckIcon size={13} /> : LETTERS[j]}</span>
                  <span className="grow">{opt}</span>
                </button>
              );
            })}
          </div>

          {answered && (
            <div className="explain mt-16 fade-in">
              <div className="label">{chosen === q.a ? 'Correct' : 'Not quite'}</div>
              {chosen !== q.a && (
                <div style={{ marginBottom: 4 }}><strong>Correct answer: {LETTERS[q.a]}) {q.o[q.a]}</strong></div>
              )}
              {q.e}
            </div>
          )}

          <div className="mt-16">
            <button className="btn block" onClick={next} disabled={!answered}>
              {isLast ? 'See result' : 'Next question'}
            </button>
          </div>
        </div>
      </section>
    );
  }

  // ---------------- Result ----------------
  const total = questions.length;
  const correct = answers.reduce((n, a, i) => n + (a === questions[i].a ? 1 : 0), 0);
  const pct = total ? Math.round((correct / total) * 100) : 0;
  const wrong = questions.map((q, i) => ({ q, your: answers[i], i })).filter((x) => x.your !== x.q.a);
  const message = pct >= 90 ? 'Excellent, Aman. You are exam ready on this subject.'
    : pct >= 70 ? 'Good work. Fix the wrong ones below and try again.'
    : pct >= 50 ? 'A fair start. Read each explanation and retry in a while.'
    : 'Keep going. Revise the notes in Chat, then attempt again.';

  return (
    <section className="fade-in">
      <div className="page-head">
        <div>
          <div className="eyebrow">{subject.name}</div>
          <h1 className="page-title">Quiz result</h1>
        </div>
      </div>

      <div className="card center">
        <div className="score-ring" style={{ '--p': pct }}>
          <div>
            <div className="score-big">{pct}<span style={{ fontSize: 22, fontWeight: 700 }}>%</span></div>
            <div className="tiny muted">{correct} of {total}</div>
          </div>
        </div>
        <div className="row center wrap" style={{ justifyContent: 'center', marginTop: 14 }}>
          {newBest && <span className="badge solid">New best score</span>}
          <span className="badge"><ClockIcon size={13} /> {fmtTime(finalTime)}</span>
          {best[subjectId] && <span className="badge">Best {best[subjectId].pct}%</span>}
        </div>
        <p className="small muted" style={{ margin: '12px 0 0' }}>{message}</p>
        <div className="btn-row mt-16">
          <button className="btn grow" onClick={start}>Try again</button>
          <button className="btn ghost grow" onClick={() => { setPhase('pick'); setSubjectId(null); }}>All subjects</button>
        </div>
      </div>

      <div className="card mt-12">
        <div className="row-between">
          <div className="h3">{wrong.length ? `Review · ${wrong.length} to fix` : 'Review'}</div>
          {wrong.length === 0 && <span className="badge solid">All correct</span>}
        </div>
        {wrong.length === 0 ? (
          <p className="small muted" style={{ margin: '8px 0 0' }}>Nothing to review. Every answer was correct.</p>
        ) : (
          wrong.map(({ q, your, i }) => (
            <div className="review-item" key={i}>
              <div className="q-text">{i + 1}. {q.q} {q.year && <span className="badge">{q.year}</span>}</div>
              <div className="stack-sm mt-8">
                <div className="review-ans">
                  <span className="badge" style={{ flex: 'none' }}>You</span>
                  <span className="muted">{your === null ? 'Not answered' : `${LETTERS[your]}) ${q.o[your]}`}</span>
                </div>
                <div className="review-ans">
                  <span className="badge solid" style={{ flex: 'none' }}>Correct</span>
                  <span>{LETTERS[q.a]}) {q.o[q.a]}</span>
                </div>
              </div>
              <div className="explain mt-8">{q.e}</div>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
