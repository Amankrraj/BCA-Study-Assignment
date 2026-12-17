import { EXAM_SEEDS, PAPER_MAP, checklistForPaper } from '../data/index.js';
import { KEYS, useStored } from '../lib/storage.js';
import { buildPlan, daysUntil, todayItems as planForToday } from '../lib/planner.js';
import { CalendarIcon, ChevronRight } from './Icons.jsx';

function shortCountdown(days) {
  if (days === 0) return 'Today';
  if (days === 1) return 'Tomorrow';
  return `${days} days`;
}

// Short "Today's study plan" card for the Chat home screen.
// For each upcoming exam it shows the topics planned for today.
export default function TodayPlan({ onOpenExams }) {
  const [exams] = useStored(KEYS.exams, EXAM_SEEDS);
  const [checklist] = useStored(KEYS.examChecklist, {});

  const dateLabel = new Date().toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });

  const rows = exams
    .map((ex) => {
      const paper = ex.paperId ? PAPER_MAP[ex.paperId] : null;
      if (!paper) return null;
      const days = daysUntil(ex.date);
      const plan = buildPlan(checklistForPaper(paper.id), checklist[ex.id] || {}, days);
      // Shows only exams that are today or later and still have topics left.
      if (plan.status !== 'ok' && plan.status !== 'done') return null;
      return { ex, days, plan, todayItems: planForToday(plan) };
    })
    .filter(Boolean)
    .sort((a, b) => a.days - b.days);

  return (
    <div className="card today-plan">
      <div className="row-between" style={{ gap: 8 }}>
        <div className="row" style={{ gap: 10 }}>
          <span className="today-plan-icon"><CalendarIcon size={16} /></span>
          <div>
            <div className="h3">Today's study plan</div>
            <div className="tiny muted">
              {dateLabel}{rows.length > 0 ? ` · ${rows.length} exam${rows.length > 1 ? 's' : ''}` : ''}
            </div>
          </div>
        </div>
        <button className="linkbtn" onClick={() => onOpenExams && onOpenExams(null)}>
          Exam Prep <ChevronRight size={14} />
        </button>
      </div>

      {rows.length === 0 ? (
        <p className="small muted" style={{ margin: '10px 0 0' }}>
          No upcoming exams with unchecked topics. Add exam dates in Exam Prep to get a daily plan.
        </p>
      ) : (
        <div className="today-plan-list">
          {rows.map(({ ex, days, plan, todayItems }) => (
            <button
              key={ex.id}
              type="button"
              className="today-plan-row"
              onClick={() => onOpenExams && onOpenExams(ex.id)}
              title="Open this exam in Exam Prep"
            >
              <div className="row-between" style={{ gap: 8 }}>
                <span className="today-plan-title">{ex.title}</span>
                <span className={'badge' + (days <= 1 ? ' solid' : ' soft')}>{shortCountdown(days)}</span>
              </div>
              {plan.status === 'done' ? (
                <div className="today-plan-topics muted">All topics revised. Free for practice papers.</div>
              ) : todayItems.length === 0 ? (
                <div className="today-plan-topics muted">Free day today. Revise weak topics or practice a paper.</div>
              ) : (
                <div className="today-plan-topics">
                  {todayItems.map((it) => (
                    <span key={it.id} className="today-topic">
                      <span className="today-topic-dot" />
                      <span>{it.short || it.label} <span className="faint">· {it.subject}</span></span>
                    </span>
                  ))}
                </div>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
