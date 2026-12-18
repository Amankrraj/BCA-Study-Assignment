import { useMemo, useState } from 'react';
import { YEARS, SUBJECT_MAP, PAPER_MAP, yearOfSubject } from '../data/index.js';
import { KEYS, useStored } from '../lib/storage.js';
import { scrollTop } from '../lib/scroll.js';
import { CheckIcon, ChevronLeft, ChevronRight, QuizIcon, TargetIcon, PlayIcon } from './Icons.jsx';

const youtubeUrl = (q) => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);
const chapterVideoUrl = (subject) => youtubeUrl(`${subject.name} BCA full chapter`);
const topicVideoUrl = (subject, topic) => youtubeUrl(`${topic.name} ${subject.name} BCA`);

export default function Syllabus({ onQuiz, onPredict }) {
  const [yearId, setYearId] = useState('y1');
  const [openId, setOpenId] = useState(null);
  const [progress, setProgress] = useStored(KEYS.syllabus, {});

  const year = YEARS.find((y) => y.id === yearId);

  if (openId && SUBJECT_MAP[openId]) {
    const subject = SUBJECT_MAP[openId];
    const sid = subject.id;
    const doneArr = Array.isArray(progress[sid]) ? progress[sid] : [];
    const total = subject.topics.length;
    const done = doneArr.filter((i) => i >= 0 && i < total).length;
    const pct = total ? Math.round((done / total) * 100) : 0;
    const toggle = (i) => {
      setProgress((p) => {
        const cur = Array.isArray(p[sid]) ? p[sid] : [];
        const next = cur.includes(i) ? cur.filter((x) => x !== i) : [...cur, i];
        return { ...p, [sid]: next };
      });
    };
    const subjectPapers = subject.papers.map((pid) => PAPER_MAP[pid]).filter(Boolean);
    const hons = subjectPapers.find((p) => p.marks && p.marks.theory);

    return (
      <section className="fade-in">
        <div style={{ paddingTop: 16 }}>
          <button className="linkbtn" onClick={() => setOpenId(null)}>
            <ChevronLeft size={16} /> Back to {YEARS.find((y) => y.id === yearOfSubject(subject))?.label}
          </button>
        </div>

        <div className="row-top" style={{ marginTop: 12, gap: 14 }}>
          <span className="subj-badge lg">{subject.short}</span>
          <div className="grow">
            <h1 className="page-title" style={{ fontSize: 24 }}>{subject.name}</h1>
            <p className="page-sub">{subject.desc}</p>
          </div>
        </div>

        {subject.note && <div className="notice mt-12"><div>{subject.note}</div></div>}

        <div className="video-bar mt-12">
          <a className="video-btn" href={chapterVideoUrl(subject)} target="_blank" rel="noopener noreferrer">
            <PlayIcon size={15} /> Watch chapter videos
          </a>
          <span className="tiny muted">Opens related videos on YouTube in a new tab.</span>
        </div>

        <div className="card mt-12">
          <div className="row-between wrap" style={{ gap: 12 }}>
            <div>
              <span className="eyebrow">Marks split</span>
              <div className="strong mt-4">
                {hons
                  ? `Theory ${hons.marks.theory} + Internal/Practical ${hons.marks.internal} = ${hons.marks.total} marks`
                  : `Total ${subjectPapers[0]?.marks?.total ?? 100} marks`}
              </div>
            </div>
            <div className="chips">
              {subjectPapers.map((p) => (
                <span className="badge" key={p.id}>{YEARS.find((y) => y.id === p.year)?.label} · {p.code}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="card mt-12">
          <div className="row-between">
            <div>
              <span className="eyebrow">Revision progress</span>
              <div className="strong mt-4">{done} of {total} topics done</div>
            </div>
            <span className="badge solid">{pct}%</span>
          </div>
          <div className="progress mt-12"><span style={{ width: pct + '%' }} /></div>

          <div className="topic-list mt-12">
            {subject.topics.map((t, i) => {
              const isDone = doneArr.includes(i);
              return (
                <div className={'topic-item' + (isDone ? ' done' : '')} key={t.name}>
                  <button className={'topic-row' + (isDone ? ' done' : '')} onClick={() => toggle(i)} aria-pressed={isDone}>
                    <span className="checkbox"><CheckIcon size={14} /></span>
                    <span className="grow">
                      <span className="topic-name" style={{ display: 'block' }}>{t.name}</span>
                      <span className="tiny muted">{t.sub.join(' · ')}</span>
                    </span>
                  </button>
                  <a
                    className="watch-btn"
                    href={topicVideoUrl(subject, t)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Watch video on ${t.name}`}
                    title={`Watch video on ${t.name}`}
                  >
                    <PlayIcon size={13} /> Watch
                  </a>
                </div>
              );
            })}
          </div>
        </div>

        <div className="btn-row mt-12">
          <button className="btn grow" onClick={() => onQuiz(sid)}><QuizIcon size={18} /> Quiz this subject</button>
          <button className="btn ghost grow" onClick={() => onPredict(sid)}><TargetIcon size={18} /> Predicted questions</button>
        </div>
      </section>
    );
  }

  return (
    <section>
      <div className="page-head">
        <div>
          <h1 className="page-title">Syllabus</h1>
          <p className="page-sub">Browse by year and paper. Tick each topic as you revise it.</p>
        </div>
      </div>

      <div className="segmented" role="tablist" aria-label="Year">
        {YEARS.map((y) => (
          <button key={y.id} role="tab" aria-selected={yearId === y.id} className={yearId === y.id ? 'active' : ''} onClick={() => setYearId(y.id)}>
            {y.label}
          </button>
        ))}
      </div>

      <div className="stack mt-16">
        {year.papers.map((paper) => {
          const totalTopics = paper.subjects.reduce((n, id) => n + SUBJECT_MAP[id].topics.length, 0);
          const doneTopics = paper.subjects.reduce((n, id) => {
            const arr = progress[id];
            return n + (Array.isArray(arr) ? arr.length : 0);
          }, 0);
          const pct = totalTopics ? Math.round((doneTopics / totalTopics) * 100) : 0;
          return (
            <div className="card" key={paper.id}>
              <div className="row-between wrap" style={{ gap: 8 }}>
                <div className="h3">{paper.code}{paper.title ? ` · ${paper.title}` : ''}</div>
                <div className="chips">
                  {paper.marks.theory ? (
                    <>
                      <span className="badge">Theory {paper.marks.theory}</span>
                      <span className="badge">Internal {paper.marks.internal}</span>
                      <span className="badge solid">Total {paper.marks.total}</span>
                    </>
                  ) : (
                    <span className="badge solid">Total {paper.marks.total}{paper.marks.each ? ' each' : ''}</span>
                  )}
                </div>
              </div>

              {paper.note && <p className="small muted" style={{ margin: '8px 0 0' }}>{paper.note}</p>}

              {paper.subjects.length > 0 && totalTopics > 0 && (
                <div className="row mt-12" style={{ gap: 10 }}>
                  <div className="progress grow"><span style={{ width: pct + '%' }} /></div>
                  <span className="tiny muted" style={{ whiteSpace: 'nowrap' }}>{doneTopics}/{totalTopics} topics</span>
                </div>
              )}

              {paper.subjects.length > 0 && (
                <div className="topic-list mt-8">
                  {paper.subjects.map((sid) => {
                    const s = SUBJECT_MAP[sid];
                    const done = Array.isArray(progress[sid]) ? progress[sid].length : 0;
                    const total = s.topics.length;
                    return (
                      <button className="subj-row" key={sid} onClick={() => { setOpenId(sid); scrollTop(); }}>
                        <span className="subj-badge">{s.short}</span>
                        <span className="grow">
                          <span className="subj-name" style={{ display: 'block' }}>{s.name}</span>
                          <span className="tiny muted" style={{ display: 'block', marginTop: 2 }}>{s.desc}</span>
                        </span>
                        <span className="tiny muted" style={{ whiteSpace: 'nowrap' }}>{done}/{total}</span>
                        <ChevronRight size={16} className="faint" />
                      </button>
                    );
                  })}
                </div>
              )}

              {paper.subjects.length === 0 && paper.guide && (
                <ul className="small muted" style={{ margin: '10px 0 0', paddingLeft: 18 }}>
                  {paper.guide.map((g, i) => <li key={i} style={{ marginBottom: 6 }}>{g}</li>)}
                </ul>
              )}
            </div>
          );
        })}
      </div>

      <p className="tiny faint center" style={{ marginTop: 18 }}>
        Source: Aman's bca-syllabus.md. Support papers are marked where the shared syllabus lists only the paper name.
      </p>
    </section>
  );
}
