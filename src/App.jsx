import { useEffect, useRef, useState } from 'react';
import { KEYS, uid, useStored } from './lib/storage.js';
import { useOnline } from './lib/network.js';
import { dbReady, saveUserToDb } from './lib/users.js';
import UserGate from './components/UserGate.jsx';
import Chat from './components/Chat.jsx';
import Syllabus from './components/Syllabus.jsx';
import Quiz from './components/Quiz.jsx';
import ExamPrep from './components/ExamPrep.jsx';
import Predict from './components/Predict.jsx';
import PastPapers from './components/PastPapers.jsx';
import Logo from './components/Logo.jsx';
import { ChatIcon, BookIcon, QuizIcon, CalendarIcon, TargetIcon, ArchiveIcon, SunIcon, MoonIcon } from './components/Icons.jsx';

const TABS = [
  { id: 'chat', label: 'Chat', Icon: ChatIcon },
  { id: 'syllabus', label: 'Syllabus', Icon: BookIcon },
  { id: 'quiz', label: 'Quiz', Icon: QuizIcon },
  { id: 'exams', label: 'Exams', Icon: CalendarIcon },
  { id: 'predict', label: 'Predict', Icon: TargetIcon },
  { id: 'past', label: 'Papers', Icon: ArchiveIcon },
];

const initialTheme = () => {
  try {
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  } catch {
    return 'light';
  }
};

export default function App() {
  const [tab, setTab] = useState('chat');
  const [theme, setTheme] = useStored(KEYS.theme, initialTheme());
  const [user, setUser] = useStored(KEYS.user, null);
  const [quizPreset, setQuizPreset] = useState(null);
  const [predictPreset, setPredictPreset] = useState(null);
  const [examPreset, setExamPreset] = useState(null);

  const isOnline = useOnline();
  const syncingRef = useRef(false);

  const displayName = (user && user.name) || 'Aman';

  // Send the new user row once. If offline or the database fails, try again later.
  useEffect(() => {
    if (!user || user.synced || !isOnline || !dbReady || syncingRef.current) return;
    const deviceId = user.deviceId;
    syncingRef.current = true;
    saveUserToDb(user)
      .then(() => {
        setUser((u) => (u && u.deviceId === deviceId ? { ...u, synced: true } : u));
      })
      .catch(() => {
        /* stays unsynced and is retried on the next visit or when internet returns */
      })
      .finally(() => {
        syncingRef.current = false;
      });
  }, [user, isOnline, setUser]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#0a0a0a' : '#ffffff');
  }, [theme]);

  const go = (next) => {
    setTab(next);
    window.scrollTo(0, 0);
  };

  const openQuiz = (subjectId) => {
    setQuizPreset({ id: subjectId, ts: Date.now() });
    go('quiz');
  };
  const openPredict = (subjectId) => {
    setPredictPreset({ id: subjectId, ts: Date.now() });
    go('predict');
  };
  const openExam = (examId) => {
    if (examId) setExamPreset({ id: examId, ts: Date.now() });
    go('exams');
  };

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <div className="brand-logo"><Logo size={31} /></div>
          <div style={{ minWidth: 0 }}>
            <div className="brand-name">BCA Study Assignment</div>
            <div className="brand-sub">{displayName} · Study tutor</div>
          </div>
        </div>
        <div className="row" style={{ gap: 8 }}>
          <button className="iconbtn" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'} title="Toggle dark mode">
            {theme === 'dark' ? <SunIcon size={18} /> : <MoonIcon size={18} />}
          </button>
        </div>
      </header>

      <main key={tab} className="fade-in">
        {tab === 'chat' && (
          <Chat
            isOnline={isOnline}
            userName={displayName}
            onOpenExams={openExam}
          />
        )}
        {tab === 'syllabus' && <Syllabus onQuiz={openQuiz} onPredict={openPredict} />}
        {tab === 'quiz' && <Quiz preset={quizPreset} clearPreset={() => setQuizPreset(null)} />}
        {tab === 'exams' && <ExamPrep preset={examPreset} clearPreset={() => setExamPreset(null)} />}
        {tab === 'predict' && <Predict preset={predictPreset} clearPreset={() => setPredictPreset(null)} />}
        {tab === 'past' && <PastPapers />}
      </main>

      <nav className="tabbar" aria-label="Main sections">
        {TABS.map(({ id, label, Icon }) => (
          <button key={id} className={'tab' + (tab === id ? ' active' : '')} onClick={() => go(id)} aria-current={tab === id ? 'page' : undefined}>
            <span className="tab-icon"><Icon size={20} /></span>
            {label}
          </button>
        ))}
      </nav>

      {!user && (
        <UserGate
          onSave={(info) =>
            setUser({
              deviceId: uid(),
              name: info.name,
              college: info.college,
              age: info.age,
              createdAt: new Date().toISOString(),
              synced: false,
            })
          }
        />
      )}
    </div>
  );
}
