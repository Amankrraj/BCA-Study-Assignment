import { useEffect, useRef, useState } from 'react';
import { KEYS, uid, useStored } from './lib/storage.js';
import { useOnline } from './lib/network.js';
import { dbReady, saveUserToDb } from './lib/users.js';
import { getSiteAI } from './lib/tutor.js';
import SettingsModal from './components/SettingsModal.jsx';
import UserGate from './components/UserGate.jsx';
import Chat from './components/Chat.jsx';
import Syllabus from './components/Syllabus.jsx';
import Quiz from './components/Quiz.jsx';
import ExamPrep from './components/ExamPrep.jsx';
import Predict from './components/Predict.jsx';
import PastPapers from './components/PastPapers.jsx';
import Logo from './components/Logo.jsx';
import { ChatIcon, BookIcon, QuizIcon, CalendarIcon, TargetIcon, ArchiveIcon, SunIcon, MoonIcon, GearIcon } from './components/Icons.jsx';

const TABS = [
  { id: 'chat', label: 'Chat', Icon: ChatIcon },
  { id: 'syllabus', label: 'Syllabus', Icon: BookIcon },
  { id: 'quiz', label: 'Quiz', Icon: QuizIcon },
  { id: 'exams', label: 'Exams', Icon: CalendarIcon },
  { id: 'predict', label: 'Predict', Icon: TargetIcon },
  { id: 'past', label: 'Papers', Icon: ArchiveIcon },
];

const DEFAULT_SETTINGS = { apiKey: '', endpoint: 'https://api.openai.com/v1', model: 'gpt-4o-mini' };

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
  const [settings, setSettings] = useStored(KEYS.settings, DEFAULT_SETTINGS);
  const [user, setUser] = useStored(KEYS.user, null);
  const [modePref, setModePref] = useStored(KEYS.mode, 'online'); // 'online' | 'offline'
  const [showSettings, setShowSettings] = useState(false);
  const [quizPreset, setQuizPreset] = useState(null);
  const [predictPreset, setPredictPreset] = useState(null);
  const [examPreset, setExamPreset] = useState(null);
  const [siteAI, setSiteAI] = useState({ ready: false, model: '' });

  const isOnline = useOnline();
  const syncingRef = useRef(false);

  // Free built-in AI: check once when online whether the site has its key.
  useEffect(() => {
    if (!isOnline) return;
    let alive = true;
    getSiteAI().then((info) => {
      if (alive) setSiteAI(info);
    });
    return () => {
      alive = false;
    };
  }, [isOnline]);

  const hasKey = Boolean(settings.apiKey && settings.apiKey.trim() && settings.endpoint && settings.endpoint.trim());
  // Own key first, then the free built-in AI. No key at all means offline tutor only.
  const aiSource = hasKey ? 'own' : siteAI.ready ? 'site' : null;
  // No internet always means offline. The manual switch can force offline too.
  const online = isOnline && modePref !== 'offline';
  const live = online && aiSource !== null;
  const activeModel = hasKey ? settings.model || 'model' : siteAI.model;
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

  const toggleMode = () => {
    if (!isOnline) return;
    const next = modePref === 'offline' ? 'online' : 'offline';
    setModePref(next);
    if (next === 'online' && aiSource === null) setShowSettings(true);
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
            <div className="brand-sub">{live ? `Live · ${activeModel || 'model'}` : `${displayName} · Offline tutor`}</div>
          </div>
        </div>
        <div className="row" style={{ gap: 8 }}>
          <button className="iconbtn" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'} title="Toggle dark mode">
            {theme === 'dark' ? <SunIcon size={18} /> : <MoonIcon size={18} />}
          </button>
          <button className="iconbtn" onClick={() => setShowSettings(true)} aria-label="Chat settings" title="Chat settings">
            <GearIcon size={18} />
            {live && <span className="dot" />}
          </button>
        </div>
      </header>

      <main key={tab} className="fade-in">
        {tab === 'chat' && (
          <Chat
            settings={settings}
            live={live}
            online={online}
            isOnline={isOnline}
            aiSource={aiSource}
            model={activeModel}
            userName={displayName}
            onToggleMode={toggleMode}
            onOpenSettings={() => setShowSettings(true)}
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

      <SettingsModal open={showSettings} onClose={() => setShowSettings(false)} settings={settings} onSave={setSettings} />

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
