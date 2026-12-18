import { useEffect, useMemo, useState } from 'react';
import { ALL_PAPERS, EXAM_SEEDS, PAPER_MAP, SUBJECT_MAP, checklistForPaper, importantTopics, paperLabel } from '../data/index.js';
import { KEYS, uid, useStored } from '../lib/storage.js';
import { scrollTop } from '../lib/scroll.js';
import { buildPlan, dateFor, daysUntil, todayItems, topicStarted } from '../lib/planner.js';
import { CheckIcon, ChevronLeft, ChevronRight, EditIcon, PlusIcon, TrashIcon } from './Icons.jsx';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function dateParts(dateStr) {
  const d = new Date(dateStr + 'T00:00:00');
  if (isNaN(d.getTime())) return null;
  return { day: d.getDate(), month: MONTHS[d.getMonth()], year: d.getFullYear() };
}

function countdownLabel(days) {
  if (days === null) return { text: 'No date', soon: false, past: false };
  if (days < 0) return { text: `Past · ${-days} day${-days === 1 ? '' : 's'} ago`, soon: false, past: true };
  if (days === 0) return { text: 'Today', soon: true, past: false };
  if (days === 1) return { text: 'Tomorrow', soon: true, past: false };
  return { text: `${days} days left`, soon: days <= 7, past: false };
}

const EMPTY_FORM = { title: '', date: '', weightage: '', paperId: '' };

export default function ExamPrep({ preset, clearPreset }) {
  const [exams, setExams] = useStored(KEYS.exams, EXAM_SEEDS);
  const [checklist, setChecklist] = useStored(KEYS.examChecklist, {});
  const [syllabus] = useStored(KEYS.syllabus, {});
  const [expanded, setExpanded] = useState(null);
  const [editingId, setEditingId] = useState(null); // 'new' or exam id
  const [form, setForm] = useState(EMPTY_FORM);

  // Opened from the "Today's study plan" card on the Chat home screen.
  useEffect(() => {
    if (preset && preset.id) {
      setExpanded(preset.id);
      clearPreset?.();
    }
  }, [preset]);

  const sorted = useMemo(() => [...exams].sort((a, b) => (a.date || '9999').localeCompare(b.date || '9999')), [exams]);

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const openAdd = () => {
    setForm(EMPTY_FORM);
    setEditingId('new');
  };

  const openEdit = (ex) => {
    setForm({ title: ex.title || '', date: ex.date || '', weightage: ex.weightage || '', paperId: ex.paperId || '' });
    setEditingId(ex.id);
    scrollTop(true);
  };

  const save = (e) => {
    e.preventDefault();
    const title = form.title.trim();
    if (!title) return;
    const data = { title, date: form.date, weightage: form.weightage.trim(), paperId: form.paperId };
    if (editingId === 'new') {
      setExams([...exams, { id: uid(), ...data }]);
    } else {
      setExams(exams.map((x) => (x.id === editingId ? { ...x, ...data } : x)));
    }
    setEditingId(null);
    setForm(EMPTY_FORM);
  };

  const remove = (id) => {
    if (!window.confirm('Delete this exam?')) return;
    setExams(exams.filter((x) => x.id !== id));
    setChecklist((c) => {
      const next = { ...c };
      delete next[id];
      return next;
    });
    if (expanded === id) setExpanded(null);
  };

  const toggleItem = (examId, itemId) => {
    setChecklist((c) => {
      const cur = c[examId] || {};
      return { ...c, [examId]: { ...cur, [itemId]: !cur[itemId] } };
    });
  };

  return (
    <section>
      <div className="page-head">
        <div>
          <h1 className="page-title">Exam Prep</h1>
          <p className="page-sub">Countdowns, weightage, revision checklist, a day-by-day study plan and important topics. Edit the dates to match your date sheet.</p>
        </div>
        <button className="btn sm" onClick={openAdd} style={{ flex: 'none' }}><PlusIcon size={15} /> Add</button>
      </div>

      {editingId && (
        <form className="card fade-in" onSubmit={save} style={{ marginBottom: 12 }}>
          <div className="h3" style={{ marginBottom: 12 }}>{editingId === 'new' ? 'Add exam' : 'Edit exam'}</div>
          <div className="stack">
            <div className="field">
              <label className="label" htmlFor="ex-title">Exam title</label>
              <input id="ex-title" className="input" value={form.title} onChange={(e) => set('title', e.target.value)} placeholder="e.g. Hons Paper V" required />
            </div>
            <div className="row wrap" style={{ gap: 10, alignItems: 'flex-start' }}>
              <div className="field grow" style={{ minWidth: 140 }}>
                <label className="label" htmlFor="ex-date">Date</label>
                <input id="ex-date" className="input" type="date" value={form.date} onChange={(e) => set('date', e.target.value)} />
              </div>
              <div className="field grow" style={{ minWidth: 140 }}>
                <label className="label" htmlFor="ex-weight">Weightage</label>
                <input id="ex-weight" className="input" value={form.weightage} onChange={(e) => set('weightage', e.target.value)} placeholder="e.g. 75 + 25" />
              </div>
            </div>
            <div className="field">
              <label className="label" htmlFor="ex-paper">Linked paper (builds the revision checklist)</label>
              <select id="ex-paper" className="input" value={form.paperId} onChange={(e) => set('paperId', e.target.value)}>
                <option value="">None</option>
                {ALL_PAPERS.map((p) => (
                  <option key={p.id} value={p.id}>{paperLabel(p.id)}</option>
                ))}
              </select>
            </div>
            <div className="btn-row">
              <button type="submit" className="btn grow">{editingId === 'new' ? 'Add exam' : 'Save changes'}</button>
              <button type="button" className="btn ghost" onClick={() => { setEditingId(null); setForm(EMPTY_FORM); }}>Cancel</button>
            </div>
          </div>
        </form>
      )}

      {sorted.length === 0 && (
        <div className="empty">No exams yet. Tap <strong>Add</strong> to create your first exam with a date and weightage.</div>
      )}

      <div className="stack">
        {sorted.map((ex) => {
          const days = daysUntil(ex.date);
          const cd = countdownLabel(days);
          const parts = dateParts(ex.date);
          const paper = ex.paperId ? PAPER_MAP[ex.paperId] : null;
          const items = paper ? checklistForPaper(paper.id) : [];
          const doneMap = checklist[ex.id] || {};
          const doneCount = items.filter((it) => doneMap[it.id]).length;
          const pct = items.length ? Math.round((doneCount / items.length) * 100) : 0;
          const open = expanded === ex.id;
          const plan = paper ? buildPlan(items, doneMap, days) : null;
          const todayCount = todayItems(plan).length;

          return (
            <div className="card" key={ex.id} style={{ opacity: cd.past ? 0.62 : 1, padding: 14 }}>
              <div className="row-top" style={{ gap: 12 }}>
                <div className="date-tile">
                  <span className="d">{parts ? parts.day : '—'}</span>
                  <span className="m">{parts ? parts.month : ''}</span>
                </div>
                <div className="grow">
                  <div className="row-between" style={{ alignItems: 'flex-start' }}>
                    <div className="h3">{ex.title}</div>
                    <span className={'badge' + (cd.soon ? ' solid' : '')}>{cd.text}</span>
                  </div>
                  <div className="tiny muted" style={{ marginTop: 3 }}>
                    {paper ? paperLabel(paper.id) : 'Custom exam'}
                    {parts ? ` · ${parts.day} ${parts.month} ${parts.year}` : ''}
                  </div>
                  <div className="row wrap mt-8" style={{ gap: 6 }}>
                    {ex.weightage && <span className="badge soft">Weightage {ex.weightage}</span>}
                    {items.length > 0 && <span className="badge soft">{doneCount}/{items.length} revised</span>}
                    {plan && plan.status === 'ok' && (
                      <span className="badge soft">Today: {todayCount > 0 ? `${todayCount} topic${todayCount > 1 ? 's' : ''}` : 'free'}</span>
                    )}
                  </div>
                </div>
              </div>

              <div className="row-between mt-12">
                {items.length > 0 ? (
                  <button className="linkbtn" onClick={() => setExpanded(open ? null : ex.id)}>
                    {open ? <ChevronLeft size={15} /> : <ChevronRight size={15} />}
                    {open ? 'Hide checklist and plan' : 'Checklist and study plan'}
                  </button>
                ) : (
                  <span className="tiny faint">Link a paper to get a checklist</span>
                )}
                <div className="row" style={{ gap: 6 }}>
                  <button className="iconbtn" style={{ width: 34, height: 34, borderRadius: 10 }} onClick={() => openEdit(ex)} aria-label={`Edit ${ex.title}`}><EditIcon size={15} /></button>
                  <button className="iconbtn" style={{ width: 34, height: 34, borderRadius: 10 }} onClick={() => remove(ex.id)} aria-label={`Delete ${ex.title}`}><TrashIcon size={15} /></button>
                </div>
              </div>

              {open && (
                <div className="fade-in" style={{ marginTop: 12 }}>
                  <div className="progress"><span style={{ width: pct + '%' }} /></div>
                  <div className="topic-list mt-8">
                    {items.map((it) => {
                      const isDone = Boolean(doneMap[it.id]);
                      const started = topicStarted(it.id, syllabus);
                      return (
                        <button
                          key={it.id}
                          className={'topic-row' + (isDone ? ' done' : '') + (!isDone && !started ? ' not-started' : '')}
                          style={{ padding: '10px 2px' }}
                          onClick={() => toggleItem(ex.id, it.id)}
                          aria-pressed={isDone}
                        >
                          <span className="checkbox" style={{ width: 21, height: 21 }}><CheckIcon size={13} /></span>
                          <span className="grow">
                            <span className="topic-name" style={{ fontSize: 14, fontWeight: isDone ? 500 : !started ? 700 : 600 }}>{it.label}</span>
                            <span className="tiny faint" style={{ display: 'block' }}>{it.subject}</span>
                          </span>
                          {!isDone && !started && <span className="badge solid" style={{ flex: 'none', alignSelf: 'center' }}>Not started</span>}
                          {!isDone && started && <span className="badge soft" style={{ flex: 'none', alignSelf: 'center' }}>Started</span>}
                        </button>
                      );
                    })}
                  </div>

                  {plan && plan.status !== 'nopaper' && (
                    <div className="card-soft plan-box" style={{ marginTop: 12 }}>
                      <div className="row-between wrap" style={{ gap: 6 }}>
                        <div className="eyebrow">Study plan · what to revise each day</div>
                        {plan.status === 'ok' && <span className="badge solid">{plan.remaining.length} left</span>}
                      </div>

                      {plan.status === 'done' && (
                        <p className="small muted" style={{ margin: '8px 0 0' }}>All {plan.total} topics are revised. Use the days before the exam for practice papers and viva questions.</p>
                      )}
                      {plan.status === 'past' && (
                        <p className="small muted" style={{ margin: '8px 0 0' }}>The exam date has passed. Edit the date to get a fresh day-by-day plan.</p>
                      )}
                      {plan.status === 'nodate' && (
                        <p className="small muted" style={{ margin: '8px 0 0' }}>Add an exam date to split the topics into days.</p>
                      )}

                      {plan.status === 'ok' && (
                        <>
                          <p className="small muted" style={{ margin: '8px 0 0' }}>
                            {plan.remaining.length} unchecked topic{plan.remaining.length > 1 ? 's' : ''} across {plan.studyDays} day{plan.studyDays > 1 ? 's' : ''} ·{' '}
                            {plan.perDayMin === plan.perDayMax
                              ? `${plan.perDayMax} topic${plan.perDayMax > 1 ? 's' : ''} per day`
                              : `${plan.perDayMin}–${plan.perDayMax} topics per day`}.
                          </p>
                          <p className="tiny muted" style={{ margin: '4px 0 0' }}>
                            <strong>Not started</strong> means the topic is not ticked in Syllabus or in the checklist. Tap a topic here when you finish it.
                          </p>
                          <div className="mt-8">
                            {plan.days.map((day) => {
                              const { label, date } = dateFor(day.offset);
                              return (
                                <div className="plan-day" key={day.offset}>
                                  <div className="row-between">
                                    <span className="plan-day-label">{label} <span className="tiny muted" style={{ fontWeight: 500 }}>· {date}</span></span>
                                    <span className="tiny muted">{day.items.length} topic{day.items.length > 1 ? 's' : ''}</span>
                                  </div>
                                  <div className="stack-sm" style={{ marginTop: 7 }}>
                                    {day.items.map((it) => {
                                      const started = topicStarted(it.id, syllabus);
                                      return (
                                        <button
                                          key={it.id}
                                          type="button"
                                          className={'plan-item' + (started ? '' : ' not-started')}
                                          onClick={() => toggleItem(ex.id, it.id)}
                                          title="Tap to mark as revised"
                                        >
                                          <span className="plan-dot" />
                                          <span className="grow">
                                            <span className="plan-topic">{it.label}</span>
                                            <span className="tiny faint" style={{ display: 'block' }}>{it.subject}</span>
                                          </span>
                                          {started
                                            ? <span className="badge soft" style={{ flex: 'none' }}>Started</span>
                                            : <span className="badge solid" style={{ flex: 'none' }}>Not started</span>}
                                        </button>
                                      );
                                    })}
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                          {plan.freeDays > 0 && (
                            <p className="tiny muted" style={{ margin: '10px 0 0' }}>
                              {plan.freeDays} more day{plan.freeDays > 1 ? 's' : ''} before the exam {plan.freeDays > 1 ? 'are' : 'is'} free. Use {plan.freeDays > 1 ? 'them' : 'it'} for revision, practice papers and weak topics.
                            </p>
                          )}
                        </>
                      )}
                    </div>
                  )}

                  {paper && paper.subjects.length > 0 && (
                    <div className="card-soft" style={{ marginTop: 12 }}>
                      <div className="eyebrow" style={{ marginBottom: 8 }}>Important topics for this paper</div>
                      <div className="stack-sm">
                        {paper.subjects.map((sid) => {
                          const s = SUBJECT_MAP[sid];
                          const imp = importantTopics(sid);
                          if (!s || imp.length === 0) return null;
                          return (
                            <div className="small" key={sid}>
                              <span className="strong">{s.short}:</span>{' '}
                              <span className="muted">{imp.map((i) => i.topic).join(' · ')}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {exams !== EXAM_SEEDS && exams.length === 0 && (
        <p className="tiny faint center mt-16">Tip: use Add to put your own date sheet back.</p>
      )}
    </section>
  );
}
