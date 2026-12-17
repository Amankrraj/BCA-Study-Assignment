// Shared study-planner helpers. Used by Exam Prep (full checklist + plan)
// and by the "Today's study plan" card on the Chat home screen.
import { SUBJECT_MAP } from '../data/index.js';

// Whole days from today until a date string (YYYY-MM-DD). Negative = past.
export function daysUntil(dateStr) {
  if (!dateStr) return null;
  const target = new Date(dateStr + 'T00:00:00');
  if (isNaN(target.getTime())) return null;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Math.round((target - today) / 86400000);
}

// A checklist item is "started" when the same topic is ticked in Syllabus.
export function topicStarted(itemId, syllabus) {
  const cut = itemId.indexOf(':');
  if (cut < 0) return false;
  const sid = itemId.slice(0, cut);
  const name = itemId.slice(cut + 1);
  const s = SUBJECT_MAP[sid];
  if (!s) return false;
  const ti = s.topics.findIndex((t) => t.name === name);
  return ti >= 0 && Array.isArray(syllabus[sid]) && syllabus[sid].includes(ti);
}

// Label and date for the day that is `offset` days from today.
export function dateFor(offset) {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + offset);
  const label = offset === 0 ? 'Today' : offset === 1 ? 'Tomorrow' : d.toLocaleDateString('en-IN', { weekday: 'short' });
  const date = d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
  return { label, date };
}

// Split the unchecked checklist items across the days left before the exam.
// Days are counted from today. Extra topics go to the earliest days.
// When there are more days than topics, topics take one day each and the
// rest of the days stay free for revision.
export function buildPlan(items, doneMap, daysLeft) {
  const total = items.length;
  const remaining = items.filter((it) => !doneMap[it.id]);
  if (!total) return { status: 'nopaper', total, remaining: [], days: [], studyDays: 0, freeDays: 0 };
  if (daysLeft === null) return { status: 'nodate', total, remaining, days: [], studyDays: 0, freeDays: 0 };
  if (daysLeft < 0) return { status: 'past', total, remaining, days: [], studyDays: 0, freeDays: 0 };
  if (remaining.length === 0) return { status: 'done', total, remaining, days: [], studyDays: Math.max(1, daysLeft), freeDays: 0 };

  const studyDays = Math.max(1, daysLeft);
  const n = remaining.length;
  const base = Math.floor(n / studyDays);
  const extra = n % studyDays;
  const days = [];
  let idx = 0;
  for (let d = 0; d < studyDays && idx < n; d++) {
    const count = base + (d < extra ? 1 : 0);
    if (count <= 0) continue;
    days.push({ offset: d, items: remaining.slice(idx, idx + count) });
    idx += count;
  }
  const perDayMin = Math.min(...days.map((d) => d.items.length));
  const perDayMax = Math.max(...days.map((d) => d.items.length));
  return { status: 'ok', total, remaining, days, studyDays, freeDays: studyDays - days.length, perDayMin, perDayMax };
}

// The checklist items planned for today (first day of the plan).
export function todayItems(plan) {
  if (!plan || plan.status !== 'ok') return [];
  return plan.days.find((d) => d.offset === 0)?.items || [];
}
