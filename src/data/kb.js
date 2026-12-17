// Offline tutor knowledge base.
// Entries are split into two files (kb-core.js and kb-more.js) to keep files small.
import { kbCore } from './kb-core.js';
import { kbMore } from './kb-more.js';

export const KB = [...kbCore, ...kbMore];
export const KB_BY_ID = Object.fromEntries(KB.map((e) => [e.id, e]));
