import { year1 } from './year1.js';
import { year2 } from './year2.js';
import { year3 } from './year3.js';
import { english } from './english.js';
import { EXTRA_QUIZ } from './quiz-extra.js';
import { EXTRA_QUIZ_2 } from './quiz-extra2.js';
import { EXTRA_PAST, EXTRA_QUIZ_3 } from './past-extra.js';
import { EXTRA_PAST_2, EXTRA_QUIZ_4 } from './past-extra2.js';
import { EXTRA_PAST_3, EXTRA_QUIZ_5 } from './past-extra3.js';
import { EXTRA_PAST_4, EXTRA_QUIZ_6 } from './past-extra4.js';

// All subjects from Aman's syllabus (bca-syllabus.md) plus standard-filled
// support papers (Subsidiary I/II, English Composition, Hindi Composition, General Studies).
// Extra quiz questions are merged into each subject's quiz bank here.
const PAST_EXTRA = { ...EXTRA_PAST };
[EXTRA_PAST_2, EXTRA_PAST_3, EXTRA_PAST_4].forEach((extra) => Object.entries(extra).forEach(([id, list]) => { PAST_EXTRA[id] = [...(PAST_EXTRA[id] || []), ...list]; }));
const QUIZ_EXTRA = { ...EXTRA_QUIZ_3 };
[EXTRA_QUIZ_4, EXTRA_QUIZ_5, EXTRA_QUIZ_6].forEach((extra) => Object.entries(extra).forEach(([id, list]) => { QUIZ_EXTRA[id] = [...(QUIZ_EXTRA[id] || []), ...list]; }));

export const ALL_SUBJECTS = [...year1, ...year2, ...year3, ...english].map((s) => {
  const extra = [...(EXTRA_QUIZ[s.id] || []), ...(EXTRA_QUIZ_2[s.id] || []), ...(QUIZ_EXTRA[s.id] || [])];
  const past = [...(s.past || []), ...(PAST_EXTRA[s.id] || [])];
  if (!extra.length && !(PAST_EXTRA[s.id] || []).length) return s;
  return { ...s, past, quiz: [...s.quiz, ...extra] };
});

export const SUBJECT_MAP = Object.fromEntries(ALL_SUBJECTS.map((s) => [s.id, s]));
export const getSubject = (id) => SUBJECT_MAP[id];

// Papers per year. Marks split follows the syllabus: Hons = Theory 75 + Internal/Practical 25.
export const YEARS = [
  {
    id: 'y1',
    label: '1st Year',
    papers: [
      { id: 'y1-p1', code: 'Hons Paper I', year: 'y1', subjects: ['cf', 'office', 'web'], marks: { theory: 75, internal: 25, total: 100 } },
      { id: 'y1-p2', code: 'Hons Paper II', year: 'y1', subjects: ['cprog', 'os', 'sad'], marks: { theory: 75, internal: 25, total: 100 } },
      {
        id: 'y1-sub',
        code: 'Subsidiary Papers',
        year: 'y1',
        subjects: ['sub1-y1', 'sub2-y1', 'english', 'hindi'],
        marks: { total: 100, each: true },
        note: 'Subsidiary I (100), Subsidiary II (100), Composition: English (100) and Composition: Hindi (100). Each paper carries 100 marks.',
      },
    ],
  },
  {
    id: 'y2',
    label: '2nd Year',
    papers: [
      { id: 'y2-p3', code: 'Hons Paper III', year: 'y2', subjects: ['ds', 'dco', 'cpp'], marks: { theory: 75, internal: 25, total: 100 } },
      { id: 'y2-p4', code: 'Hons Paper IV', year: 'y2', subjects: ['java', 'cn', 'python'], marks: { theory: 75, internal: 25, total: 100 } },
      {
        id: 'y2-sub',
        code: 'Subsidiary Papers',
        year: 'y2',
        subjects: ['sub1-y2', 'sub2-y2', 'english', 'hindi'],
        marks: { total: 100, each: true },
        note: 'Subsidiary I (100), Subsidiary II (100), Composition: English (100) and Composition: Hindi (100). Each paper carries 100 marks.',
      },
    ],
  },
  {
    id: 'y3',
    label: '3rd Year',
    papers: [
      { id: 'y3-p5', code: 'Hons Paper V', year: 'y3', subjects: ['vbnet', 'dbms', 'cpp'], marks: { theory: 75, internal: 25, total: 100 } },
      { id: 'y3-p6', code: 'Hons Paper VI', year: 'y3', subjects: ['php', 'ai', 'multimedia'], marks: { theory: 75, internal: 25, total: 100 } },
      {
        id: 'y3-p7',
        code: 'Hons Paper VII',
        title: 'Practical and Viva',
        year: 'y3',
        subjects: [],
        marks: { total: 100 },
        guide: [
          'Maintain lab records and a practical file for C, C++, Java, Python, PHP, SQL and web programs.',
          'Practice writing complete programs by hand: output prediction, dry run and logic.',
          'Prepare viva answers from Hons Papers I to VI: definitions, differences and small examples.',
          'Revise SQL queries and table creation, since database practicals are common.',
        ],
        guideShort: ['Lab record and practical file', 'Program writing practice', 'Viva answers from Papers I to VI', 'SQL queries and table creation'],
      },
      {
        id: 'y3-p8',
        code: 'Hons Paper VIII',
        title: 'Project Work and Viva',
        year: 'y3',
        subjects: [],
        marks: { total: 100 },
        guide: [
          'Choose one business application: library management, billing, student record, attendance or payroll.',
          'Prepare the SRS, ER diagram or DFD and a simple module list first.',
          'Build it with a front end plus a database: PHP + MySQL, Java + MySQL, VB.Net + SQL Server or Python + MySQL.',
          'Test each module, write a short project report, and prepare to explain your database design and code in the viva.',
        ],
        guideShort: ['Choose the project topic', 'SRS, ER diagram and module list', 'Build with front end and database', 'Test, project report and viva'],
      },
      { id: 'y3-gen', code: 'General Studies', year: 'y3', subjects: ['gs'], marks: { total: 100 } },
    ],
  },
];

export const ALL_PAPERS = YEARS.flatMap((y) => y.papers);
export const PAPER_MAP = Object.fromEntries(ALL_PAPERS.map((p) => [p.id, p]));

// Subjects that are shown in a given year (for pickers).
export const subjectsForYear = (yearId) => {
  const ids = new Set();
  YEARS.find((y) => y.id === yearId)?.papers.forEach((p) => p.subjects.forEach((id) => ids.add(id)));
  return [...ids].map((id) => SUBJECT_MAP[id]);
};

export const yearOfSubject = (subject) => subject.papers[0]?.split('-')[0] || 'y1';

export const paperLabel = (paperId) => {
  const p = PAPER_MAP[paperId];
  if (!p) return '';
  const y = YEARS.find((yr) => yr.id === p.year);
  return `${y?.label || ''} · ${p.code}${p.title ? ' (' + p.title + ')' : ''}`;
};

// Seed exam list for Exam Prep. Dates are editable. Paper IDs link each exam
// to its subjects so checklists and important topics can be generated.
export const EXAM_SEEDS = [
  { id: 'ex-p1', paperId: 'y1-p1', title: 'Hons Paper I', date: '2027-03-02', weightage: '75 + 25' },
  { id: 'ex-p2', paperId: 'y1-p2', title: 'Hons Paper II', date: '2027-03-05', weightage: '75 + 25' },
  { id: 'ex-p3', paperId: 'y2-p3', title: 'Hons Paper III', date: '2027-03-09', weightage: '75 + 25' },
  { id: 'ex-p4', paperId: 'y2-p4', title: 'Hons Paper IV', date: '2027-03-12', weightage: '75 + 25' },
  { id: 'ex-p5', paperId: 'y3-p5', title: 'Hons Paper V', date: '2027-03-16', weightage: '75 + 25' },
  { id: 'ex-p6', paperId: 'y3-p6', title: 'Hons Paper VI', date: '2027-03-19', weightage: '75 + 25' },
  { id: 'ex-p7', paperId: 'y3-p7', title: 'Practical and Viva', date: '2027-03-27', weightage: '100 (practical)' },
  { id: 'ex-p8', paperId: 'y3-p8', title: 'Project Work and Viva', date: '2027-04-03', weightage: '100 (project)' },
  { id: 'ex-gs', paperId: 'y3-gen', title: 'General Studies', date: '2027-03-23', weightage: '100' },
];

// High-importance predicted topics for a subject (used in Exam Prep).
export const importantTopics = (subjectId) => {
  const s = SUBJECT_MAP[subjectId];
  if (!s) return [];
  const seen = new Set();
  const out = [];
  s.predicted.filter((p) => p.tag === 'High').forEach((p) => {
    if (!seen.has(p.topic)) {
      seen.add(p.topic);
      out.push({ topic: p.topic, reason: p.why, type: p.type });
    }
  });
  return out;
};

// Revision checklist items for an exam, from its subjects' topics.
export const checklistForPaper = (paperId) => {
  const p = PAPER_MAP[paperId];
  if (!p) return [];
  if (p.subjects.length === 0 && p.guide) {
    return p.guide.map((g, i) => ({ id: 'guide:' + g, label: g, short: (p.guideShort && p.guideShort[i]) || g, subject: p.code }));
  }
  const items = [];
  p.subjects.forEach((sid) => {
    const s = SUBJECT_MAP[sid];
    if (!s) return;
    s.topics.forEach((t) => items.push({ id: `${sid}:${t.name}`, label: t.name, subject: s.short }));
  });
  return items;
};
