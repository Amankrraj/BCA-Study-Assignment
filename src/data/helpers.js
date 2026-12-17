// Small builders that keep the study data compact and consistent.

// Quiz question: text, 4 options, index of correct option, explanation.
export const Q = (q, o, a, e) => ({ q, o, a, e });

// Topic with sub-topics.
export const T = (name, sub) => ({ name, sub });

// Predicted practice question. type: Short | Long | Numeric | Programming.
// tag: High | Medium. `why` explains why it is likely.
export const PR = (topic, type, q, tag, why) => ({ topic, type, q, tag, why });

// Seeded past-paper-style question. These are representative practice questions,
// NOT real university papers. `seed: true` keeps that label in the UI.
export const P = (year, type, q) => ({ year, type, q, seed: true });

export const QUESTION_TYPES = ['Short', 'Long', 'Numeric', 'Programming'];
