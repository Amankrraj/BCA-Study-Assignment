import { useState, useEffect, useCallback } from 'react';

// localStorage-backed state. All app progress stays on this device.
export function useStored(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw == null ? initial : JSON.parse(raw);
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* storage full or blocked: keep working in memory */
    }
  }, [key, value]);
  return [value, setValue];
}

export const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);

export const KEYS = {
  syllabus: 'bca.syllabus.v1',
  quizBest: 'bca.quizBest.v1',
  quizHistory: 'bca.quizHistory.v1',
  exams: 'bca.exams.v1',
  examChecklist: 'bca.examChecklist.v1',
  pastAdded: 'bca.pastAdded.v1',
  chat: 'bca.chat.v1',
  chatHistory: 'bca.chatHistory.v1',
  settings: 'bca.settings.v1',
  theme: 'bca.theme.v1',
  custom: 'bca.custom.v1',
  user: 'bca.user.v1',
  mode: 'bca.mode.v1',
};
