import { useEffect, useMemo, useState } from 'react';
import { ALL_SUBJECTS, SUBJECT_MAP, YEARS, yearOfSubject } from '../data/index.js';
import { QUESTION_TYPES } from '../data/helpers.js';

export default function Predict({ preset, clearPreset }) {
  const [subjectId, setSubjectId] = useState('cf');
  const [type, setType] = useState('All');

  useEffect(() => {
    if (preset && preset.id && SUBJECT_MAP[preset.id]) {
      setSubjectId(preset.id);
      setType('All');
      clearPreset?.();
    }
  }, [preset]);

  const subject = SUBJECT_MAP[subjectId] || SUBJECT_MAP.cf;

  const groups = useMemo(() => {
    const map = new Map();
    const out = [];
    subject.predicted.forEach((p) => {
      if (type !== 'All' && p.type !== type) return;
      if (!map.has(p.topic)) {
        const g = { topic: p.topic, items: [] };
        map.set(p.topic, g);
        out.push(g);
      }
      map.get(p.topic).items.push(p);
    });
    return out;
  }, [subject, type]);

  const shown = groups.reduce((n, g) => n + g.items.length, 0);
  const high = subject.predicted.filter((p) => p.tag === 'High').length;
  const typeCounts = useMemo(() => {
    const c = { All: subject.predicted.length };
    QUESTION_TYPES.forEach((t) => { c[t] = subject.predicted.filter((p) => p.type === t).length; });
    return c;
  }, [subject]);

  return (
    <section>
      <div className="page-head">
        <div>
          <h1 className="page-title">Question Prediction</h1>
          <p className="page-sub">AI-predicted important questions per subject, grouped by topic, with a confidence tag and reasoning.</p>
        </div>
      </div>

      <div className="notice">
        <div>
          <strong>Practice questions only.</strong> These are AI-predicted questions based on topic weight, marks split and common repeat patterns. They are <strong>not real or leaked question papers</strong>. Use them to plan revision.
        </div>
      </div>

      <div className="field mt-16">
        <label className="label" htmlFor="pred-subject">Subject</label>
        <select id="pred-subject" className="input" value={subjectId} onChange={(e) => setSubjectId(e.target.value)}>
          {YEARS.map((y) => (
            <optgroup label={y.label} key={y.id}>
              {ALL_SUBJECTS.filter((s) => yearOfSubject(s) === y.id).map((s) => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))}
            </optgroup>
          ))}
        </select>
      </div>

      <div className="chips scroll mt-12">
        {['All', ...QUESTION_TYPES].map((t) => (
          <button key={t} className={'chip' + (type === t ? ' active' : '')} onClick={() => setType(t)}>
            {t === 'All' ? 'All types' : t}<span className="count">{typeCounts[t] || 0}</span>
          </button>
        ))}
      </div>

      <div className="card-soft mt-12">
        <div className="row-between">
          <div className="h3">{subject.name}</div>
          <span className="badge solid">{high} high priority</span>
        </div>
        <div className="tiny muted mt-4">{subject.predicted.length} predicted questions · {shown} shown</div>
      </div>

      {groups.length === 0 && (
        <div className="empty mt-12">No {type} questions predicted for this subject. Try another type.</div>
      )}

      <div className="stack mt-12">
        {groups.map((g) => (
          <div className="card" key={g.topic}>
            <div className="topic-group-head">
              <div className="h3">{g.topic}</div>
              <span className="badge soft">{g.items.length} Q</span>
            </div>
            <div>
              {g.items.map((p, i) => (
                <div className="review-item" key={i}>
                  <div className="row wrap" style={{ gap: 6, marginBottom: 6 }}>
                    <span className={'badge' + (p.tag === 'High' ? ' solid' : ' dark-outline')}>{p.tag} priority</span>
                    <span className="badge">{p.type}</span>
                  </div>
                  <div className="q-text">{p.q}</div>
                  <div className="why"><strong>Why likely in this exam:</strong> {p.why}</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <p className="tiny faint center" style={{ marginTop: 18 }}>
        Confidence tags: <strong>High</strong> = repeated concept or core unit; <strong>Medium</strong> = regular alternative question. These are study predictions, not real papers.
      </p>
    </section>
  );
}
