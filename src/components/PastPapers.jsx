import { useMemo, useState } from 'react';
import { ALL_SUBJECTS, SUBJECT_MAP, YEARS } from '../data/index.js';
import { QUESTION_TYPES } from '../data/helpers.js';
import { KEYS, uid, useStored } from '../lib/storage.js';
import { PlusIcon, SearchIcon, TrashIcon, CloseIcon, PlayIcon, PdfIcon } from './Icons.jsx';
import { openPrintPdf, pdfEsc } from '../lib/printPdf.js';

const YEARS_RANGE = Array.from({ length: 2026 - 2005 + 1 }, (_, i) => 2026 - i); // 2026 → 2005

// YouTube search link built from the question text, like the Syllabus watch buttons.
const questionVideoUrl = (item, subject) =>
  'https://www.youtube.com/results?search_query=' + encodeURIComponent(`${item.q} ${subject ? subject.name : ''} BCA`.trim().slice(0, 180));

export default function PastPapers() {
  const [added, setAdded] = useStored(KEYS.pastAdded, {});
  const [subjectId, setSubjectId] = useState('cf');
  const [year, setYear] = useState('all');
  const [type, setType] = useState('all');
  const [query, setQuery] = useState('');
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ sid: 'cf', year: '2026', type: 'Short', q: '', note: '' });
  const [flash, setFlash] = useState('');

  const q = query.trim().toLowerCase();
  const searching = q.length > 0;

  // Base pool: one subject, or all subjects while searching.
  const pool = useMemo(() => {
    const ids = searching ? ALL_SUBJECTS.map((s) => s.id) : [subjectId];
    const out = [];
    ids.forEach((sid) => {
      const s = SUBJECT_MAP[sid];
      if (!s) return;
      (added[sid] || []).forEach((item) => out.push({ ...item, sid, real: true, userAdded: true }));
      s.past.forEach((item, i) => out.push({ ...item, sid, real: !item.seed, key: `${sid}-past-${i}` }));
    });
    return out;
  }, [searching, subjectId, added]);

  const yearCounts = useMemo(() => {
    const c = {};
    pool.forEach((it) => { c[it.year] = (c[it.year] || 0) + 1; });
    return c;
  }, [pool]);

  const filtered = useMemo(() => {
    return pool
      .filter((it) => year === 'all' || String(it.year) === String(year))
      .filter((it) => type === 'all' || it.type === type)
      .filter((it) => {
        if (!searching) return true;
        const hay = `${it.q} ${it.answer || ''} ${it.note || ''} ${it.source || ''} ${it.year} ${it.type} ${SUBJECT_MAP[it.sid]?.name || ''} ${SUBJECT_MAP[it.sid]?.short || ''}`.toLowerCase();
        return q.split(/\s+/).every((w) => hay.includes(w));
      })
      .sort((a, b) => (b.year - a.year) || ((b.real ? 1 : 0) - (a.real ? 1 : 0)));
  }, [pool, year, type, q, searching]);

  const totalAdded = useMemo(() => Object.values(added).reduce((n, arr) => n + (arr?.length || 0), 0), [added]);

  // All questions of the selected subject and selected year (all types, no search filter).
  const listToExport = useMemo(() => {
    const out = [];
    const s = SUBJECT_MAP[subjectId];
    if (s) {
      (added[subjectId] || []).forEach((item) => {
        if (year === 'all' || String(item.year) === String(year)) out.push({ ...item, sid: subjectId, real: true, userAdded: true });
      });
      s.past.forEach((item, i) => {
        if (year === 'all' || String(item.year) === String(year)) out.push({ ...item, sid: subjectId, real: !item.seed, key: `${subjectId}-past-${i}` });
      });
    }
    return out.sort((a, b) => (b.year - a.year) || ((b.real ? 1 : 0) - (a.real ? 1 : 0)));
  }, [subjectId, year, added]);

  const resetFilters = () => { setYear('all'); setType('all'); setQuery(''); };

  const openAdd = () => {
    setForm({ sid: subjectId, year: year === 'all' ? '2026' : String(year), type: 'Short', q: '', note: '' });
    setShowAdd(true);
  };

  const submit = (e) => {
    e.preventDefault();
    const text = form.q.trim();
    if (!text) return;
    const item = { id: uid(), year: Number(form.year), type: form.type, q: text, note: form.note.trim(), addedAt: new Date().toISOString() };
    setAdded((prev) => ({ ...prev, [form.sid]: [item, ...(prev[form.sid] || [])] }));
    setSubjectId(form.sid);
    setYear('all');
    setType('all');
    setQuery('');
    setShowAdd(false);
    setFlash('Real question added to the archive for ' + SUBJECT_MAP[form.sid].short + ' · ' + item.year + '.');
    setTimeout(() => setFlash(''), 3500);
  };

  // Print page for one question with its answer. Save it as PDF from the print box.
  const openQuestionPdf = (item, s) => {
    const meta = [`Year: ${pdfEsc(item.year)}`, `Type: ${pdfEsc(item.type)}`, item.source ? `Source: ${pdfEsc(item.source)}` : '', item.real ? 'Real paper' : 'Representative practice'].filter(Boolean).join(' · ');
    const html = `
      <h1>${pdfEsc(s.name)}</h1>
      <div class="meta">${meta}</div>
      <div class="q">${pdfEsc(item.q)}</div>
      ${item.note ? `<div class="meta">${pdfEsc(item.note)}</div>` : ''}
      ${item.answer ? `<div class="label">Answer</div><div class="a">${pdfEsc(item.answer)}</div>` : '<div class="meta">No answer is added for this question.</div>'}`;
    openPrintPdf(`${s.short} ${item.year} question`, html);
  };

  // Print page for all questions of the selected subject and year. Save it as PDF from the print box.
  const openListPdf = () => {
    const s = SUBJECT_MAP[subjectId];
    if (!s || listToExport.length === 0) {
      setFlash('No questions to export for this subject and year.');
      setTimeout(() => setFlash(''), 3000);
      return;
    }
    const yearLabel = year === 'all' ? 'All years' : String(year);
    const parts = [];
    let lastYear = null;
    listToExport.forEach((item, idx) => {
      if (year === 'all' && item.year !== lastYear) {
        parts.push(`<h2>Year ${pdfEsc(item.year)}</h2>`);
        lastYear = item.year;
      }
      const meta = [`Year: ${pdfEsc(item.year)}`, `Type: ${pdfEsc(item.type)}`, item.source ? `Source: ${pdfEsc(item.source)}` : '', item.real ? 'Real paper' : 'Representative practice'].filter(Boolean).join(' · ');
      parts.push(`
        <div class="block">
          <div class="meta">Q${idx + 1} · ${meta}</div>
          <div class="q">${pdfEsc(item.q)}</div>
          ${item.note ? `<div class="meta">${pdfEsc(item.note)}</div>` : ''}
          ${item.answer ? `<div class="label">Answer</div><div class="a">${pdfEsc(item.answer)}</div>` : '<div class="meta">No answer is added for this question.</div>'}
        </div>`);
    });
    const html = `
      <h1>${pdfEsc(s.name)}</h1>
      <div class="meta">${pdfEsc(yearLabel)} · ${listToExport.length} question${listToExport.length === 1 ? '' : 's'} · BCA Past Questions</div>
      ${parts.join('')}`;
    openPrintPdf(`${s.short} ${yearLabel} all questions`, html);
  };

  const remove = (sid, id) => {
    if (!window.confirm('Remove this added question from the archive?')) return;
    setAdded((prev) => ({ ...prev, [sid]: (prev[sid] || []).filter((x) => x.id !== id) }));
  };

  const activeYearCount = year === 'all' ? pool.length : (yearCounts[year] || 0);

  return (
    <section>
      <div className="page-head">
        <div>
          <h1 className="page-title">Past Questions</h1>
          <p className="page-sub">20-year archive view · 2005 to 2026 · {ALL_SUBJECTS.length} subjects · {totalAdded} real question{totalAdded === 1 ? '' : 's'} added by you.</p>
        </div>
        <button className="btn sm" onClick={() => (showAdd ? setShowAdd(false) : openAdd())} style={{ flex: 'none' }}>
          {showAdd ? <CloseIcon size={15} /> : <PlusIcon size={15} />} {showAdd ? 'Close' : 'Add real paper'}
        </button>
      </div>

      <div className="notice">
        <div>
          <strong>Read the labels carefully.</strong> Items marked <strong>“Representative practice”</strong> are practice questions written in past-paper style, not real papers. Items marked <strong>“Real paper”</strong> are real questions added by you or from a real paper, with the source paper noted.
        </div>
      </div>

      {flash && <div className="card-soft mt-12 fade-in" style={{ fontWeight: 600, fontSize: 13.5 }}>{flash}</div>}

      {showAdd && (
        <form className="card mt-12 fade-in" onSubmit={submit}>
          <div className="h3">Add real paper</div>
          <p className="small muted" style={{ margin: '4px 0 12px' }}>Paste a question you remember from a real paper, or from a question bank. Choose the subject, year and type. It is saved in this browser.</p>
          <div className="stack">
            <div className="field">
              <label className="label" htmlFor="pp-subject">Subject</label>
              <select id="pp-subject" className="input" value={form.sid} onChange={(e) => setForm((f) => ({ ...f, sid: e.target.value }))}>
                {YEARS.map((y) => (
                  <optgroup label={y.label} key={y.id}>
                    {ALL_SUBJECTS.filter((s) => s.papers.some((pid) => pid.startsWith(y.id + '-'))).map((s) => (
                      <option key={s.id} value={s.id}>{s.name}</option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </div>
            <div className="row wrap" style={{ gap: 10, alignItems: 'flex-start' }}>
              <div className="field grow" style={{ minWidth: 120 }}>
                <label className="label" htmlFor="pp-year">Year</label>
                <select id="pp-year" className="input" value={form.year} onChange={(e) => setForm((f) => ({ ...f, year: e.target.value }))}>
                  {YEARS_RANGE.map((y) => <option key={y} value={y}>{y}</option>)}
                </select>
              </div>
              <div className="field grow" style={{ minWidth: 120 }}>
                <label className="label" htmlFor="pp-type">Question type</label>
                <select id="pp-type" className="input" value={form.type} onChange={(e) => setForm((f) => ({ ...f, type: e.target.value }))}>
                  {QUESTION_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
            </div>
            <div className="field">
              <label className="label" htmlFor="pp-q">Question</label>
              <textarea id="pp-q" className="input" value={form.q} onChange={(e) => setForm((f) => ({ ...f, q: e.target.value }))} placeholder="Paste the question text here…" required />
            </div>
            <div className="field">
              <label className="label" htmlFor="pp-note">Source note (optional)</label>
              <input id="pp-note" className="input" value={form.note} onChange={(e) => setForm((f) => ({ ...f, note: e.target.value }))} placeholder="e.g. Hons Paper II, 2024, Q5" />
            </div>
            <div className="btn-row">
              <button type="submit" className="btn grow" disabled={!form.q.trim()}>Add to archive</button>
              <button type="button" className="btn ghost" onClick={() => setShowAdd(false)}>Cancel</button>
            </div>
          </div>
        </form>
      )}

      <div className="stack mt-16">
        <div className="search-wrap">
          <SearchIcon size={17} />
          <input
            className="input"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search all subjects, years and types…"
            aria-label="Search the archive"
          />
        </div>

        <div className="row wrap" style={{ gap: 8, alignItems: 'flex-end' }}>
          <div className="field grow" style={{ minWidth: 150 }}>
            <label className="label" htmlFor="pp-f-subject">Subject</label>
            <select id="pp-f-subject" className="input" value={subjectId} disabled={searching} onChange={(e) => setSubjectId(e.target.value)} style={{ opacity: searching ? 0.55 : 1 }}>
              {YEARS.map((y) => (
                <optgroup label={y.label} key={y.id}>
                  {ALL_SUBJECTS.filter((s) => s.papers.some((pid) => pid.startsWith(y.id + '-'))).map((s) => (
                    <option key={s.id} value={s.id}>{s.name}</option>
                  ))}
                </optgroup>
              ))}
            </select>
          </div>
          <div className="field" style={{ width: 112, flex: 'none' }}>
            <label className="label" htmlFor="pp-f-year">Year</label>
            <select id="pp-f-year" className="input" value={year} onChange={(e) => setYear(e.target.value)}>
              <option value="all">All ({pool.length})</option>
              {YEARS_RANGE.map((y) => (
                <option key={y} value={String(y)}>{y} ({yearCounts[y] || 0})</option>
              ))}
            </select>
          </div>
          <div className="field" style={{ width: 128, flex: 'none' }}>
            <label className="label" htmlFor="pp-f-type">Type</label>
            <select id="pp-f-type" className="input" value={type} onChange={(e) => setType(e.target.value)}>
              <option value="all">All types</option>
              {QUESTION_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
        </div>

        <div className="row-between">
          <div className="small muted">
            {searching && <span className="badge solid" style={{ marginRight: 6 }}>Searching all subjects</span>}
            Showing <strong>{filtered.length}</strong> of {activeYearCount} questions
            {type !== 'all' ? ` · ${type}` : ''}{year !== 'all' ? ` · ${year}` : ''}
          </div>
          <div className="row wrap" style={{ gap: 8, alignItems: 'center' }}>
            {(query || year !== 'all' || type !== 'all') && (
              <button className="linkbtn" onClick={resetFilters}>Reset</button>
            )}
            <button
              type="button"
              className="btn sm"
              onClick={openListPdf}
              disabled={listToExport.length === 0}
              aria-label="Export all questions of this subject and year as PDF"
              title="Open a print page with all questions of this subject and year. Save it as PDF."
            >
              <PdfIcon size={14} /> Export all PDF ({listToExport.length})
            </button>
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="empty mt-12">
          No questions match this filter.
          <br />
          {searching ? 'Try a shorter word, or reset the filters.' : 'Try another year or type, or add a real paper question for this slot.'}
        </div>
      ) : (
        <div className="stack mt-12">
          {filtered.map((item) => {
            const s = SUBJECT_MAP[item.sid];
            return (
              <div className="card q-card" key={item.id || item.key}>
                <div className="row wrap" style={{ gap: 6, marginBottom: 8 }}>
                  <span className="badge solid">{item.year}</span>
                  <span className="badge">{item.type}</span>
                  {searching && <span className="badge soft">{s.short}</span>}
                  {item.real
                    ? <span className="badge dark-outline">Real paper{item.source ? ' · ' + item.source : item.userAdded ? ' · added by you' : ''}</span>
                    : <span className="badge soft">Representative practice</span>}
                  <span className="grow" />
                  {item.userAdded && (
                    <button className="linkbtn" onClick={() => remove(item.sid, item.id)} aria-label="Remove added question" title="Remove added question">
                      <TrashIcon size={14} />
                    </button>
                  )}
                </div>
                <div className="q-text">{item.q}</div>
                {item.note && <div className="why">{item.note}</div>}
                {item.answer && (
                  <details className="answer-box">
                    <summary>Show answer</summary>
                    <div className="answer-text">{item.answer}</div>
                  </details>
                )}
                {searching && <div className="tiny faint" style={{ marginTop: 6 }}>{s.name}</div>}
                <div className="video-bar" style={{ marginTop: 10 }}>
                  <a
                    className="watch-btn"
                    href={questionVideoUrl(item, s)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Watch videos on this question`}
                    title="Open YouTube search for this question"
                  >
                    <PlayIcon size={13} /> Watch video
                  </a>
                  <button
                    type="button"
                    className="watch-btn pdf-btn"
                    onClick={() => openQuestionPdf(item, s)}
                    aria-label="Open this question as PDF"
                    title="Open a print page to save as PDF"
                  >
                    <PdfIcon size={13} /> PDF
                  </button>
                  <span className="tiny muted">YouTube search for this question</span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <p className="tiny faint center" style={{ marginTop: 18 }}>
        Year filter lists all 22 years (2005–2026). A year with no questions is ready for you to add a real paper.
      </p>
    </section>
  );
}
