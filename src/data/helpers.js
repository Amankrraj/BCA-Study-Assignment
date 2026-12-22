// Small builders that keep the study data compact and consistent.

// Quiz question: text, 4 options, index of correct option, explanation, optional paper year.
export const Q = (q, o, a, e, year) => (year ? { q, o, a, e, year } : { q, o, a, e });

// Topic with sub-topics.
export const T = (name, sub) => ({ name, sub });

// Predicted practice question. type: Short | Long | Numeric | Programming.
// tag: High | Medium. `why` explains why it is likely.
export const PR = (topic, type, q, tag, why) => ({ topic, type, q, tag, why });

// Seeded past-paper-style question. These are representative practice questions,
// NOT real university papers. `seed: true` keeps that label in the UI.
// Optional `answer` adds a short answer.
export const P = (year, type, q, answer) => (answer ? { year, type, q, answer, seed: true } : { year, type, q, seed: true });

// Real past-paper question with its answer and source paper.
// seed: false marks it as a real paper question in the UI.
export const R = (year, type, q, answer, source = '') => ({ year, type, q, answer, source, seed: false });

export const QUESTION_TYPES = ['Short', 'Long', 'Numeric', 'Programming'];
