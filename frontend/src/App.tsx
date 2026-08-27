import { useEffect, useMemo, useState } from "react";
import type { AccountabilityReview, StudySession } from "./types";

type ReviewField = "completed" | "failed" | "distraction" | "score" | "tomorrow";

const STORAGE_KEY = "final-exam-tracker:sessions";
const REVIEW_KEY = "final-exam-tracker:review";

const initialSchedule: StudySession[] = [
  {
    id: 1,
    time: "10:00 – 12:00",
    title: "Deep Work Block 1",
    description: "Hardest high-yield subject. Active recall and written answers.",
    type: "study",
    duration: 7200,
    completed: false,
  },
  {
    id: 2,
    time: "12:00 – 12:20",
    title: "Break",
    description: "Water, food and walking. No scrolling.",
    type: "break",
    duration: 1200,
    completed: false,
  },
  {
    id: 3,
    time: "12:20 – 2:20",
    title: "Deep Work Block 2",
    description: "Second major subject. Focus on PYQs and long answers.",
    type: "study",
    duration: 7200,
    completed: false,
  },
  {
    id: 4,
    time: "2:20 – 3:00",
    title: "Lunch + Reset",
    description: "Eat and reset for the next block.",
    type: "break",
    duration: 2400,
    completed: false,
  },
  {
    id: 5,
    time: "3:00 – 5:00",
    title: "Deep Work Block 3",
    description: "High-yield revision followed by recall without notes.",
    type: "study",
    duration: 7200,
    completed: false,
  },
  {
    id: 6,
    time: "5:00 – 5:30",
    title: "Exercise + Snack",
    description: "Walk, exercise and recharge.",
    type: "break",
    duration: 1800,
    completed: false,
  },
  {
    id: 7,
    time: "5:30 – 7:00",
    title: "PYQ Attack",
    description: "Previous-year questions under time pressure.",
    type: "study",
    duration: 5400,
    completed: false,
  },
  {
    id: 8,
    time: "7:00 – 8:00",
    title: "Dinner",
    description: "Proper break before the final push.",
    type: "break",
    duration: 3600,
    completed: false,
  },
  {
    id: 9,
    time: "8:00 – 10:00",
    title: "Deep Work Block 4",
    description: "Attack your weakest topic.",
    type: "study",
    duration: 7200,
    completed: false,
  },
  {
    id: 10,
    time: "10:00 – 10:20",
    title: "Short Break",
    description: "Reset. Do not get trapped in distractions.",
    type: "break",
    duration: 1200,
    completed: false,
  },
  {
    id: 11,
    time: "10:20 – 11:30",
    title: "Rapid Recall",
    description: "Recall today's work before checking notes.",
    type: "review",
    duration: 4200,
    completed: false,
  },
  {
    id: 12,
    time: "11:30 – 11:45",
    title: "Accountability Review",
    description: "Review performance and prepare tomorrow.",
    type: "review",
    duration: 900,
    completed: false,
  },
];

const blankReview: AccountabilityReview = {
  completed: "",
  failed: "",
  distraction: "",
  score: "",
  tomorrow: "",
};

function readStoredSessions() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored ? (JSON.parse(stored) as StudySession[]) : initialSchedule;
  } catch {
    return initialSchedule;
  }
}

function readStoredReview() {
  try {
    const stored = window.localStorage.getItem(REVIEW_KEY);
    return stored ? (JSON.parse(stored) as AccountabilityReview) : blankReview;
  } catch {
    return blankReview;
  }
}

function formatTime(totalSeconds: number) {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return [hours, minutes, seconds].map((value) => value.toString().padStart(2, "0")).join(":");
}

function Icon({ children, size = 18, className = "" }: { children: React.ReactNode; size?: number; className?: string }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  );
}

function CalendarIcon({ size = 18 }: { size?: number }) {
  return <Icon size={size}><rect x="3" y="4.5" width="18" height="16" rx="2" /><path d="M16 2.5v4M8 2.5v4M3 9.5h18" /><path d="M8 13h.01M12 13h.01M16 13h.01M8 17h.01M12 17h.01" /></Icon>;
}

function PlayIcon() {
  return <Icon size={15}><path d="m8 5 9 7-9 7V5Z" fill="currentColor" stroke="none" /></Icon>;
}

function PauseIcon() {
  return <Icon size={15}><path d="M8 5v14M16 5v14" strokeWidth="2.4" /></Icon>;
}

function RotateIcon() {
  return <Icon size={15}><path d="M3 12a9 9 0 0 1 15.5-6.2L21 8" /><path d="M21 3v5h-5M21 12a9 9 0 0 1-15.5 6.2L3 16" /><path d="M3 21v-5h5" /></Icon>;
}

function CheckIcon({ size = 18 }: { size?: number }) {
  return <Icon size={size}><path d="m5 12 4 4L19 6" strokeWidth="2.3" /></Icon>;
}

function ArrowIcon() {
  return <Icon size={15}><path d="M5 12h13M13 6l6 6-6 6" /></Icon>;
}

function TargetIcon({ size = 19 }: { size?: number }) {
  return <Icon size={size}><circle cx="12" cy="12" r="8.5" /><circle cx="12" cy="12" r="4" /><path d="M12 3.5V2M20.5 12H22M12 20.5V22M3.5 12H2" /></Icon>;
}

function SparkleIcon({ size = 18 }: { size?: number }) {
  return <Icon size={size}><path d="m12 3 1.35 5.65L19 10l-5.65 1.35L12 17l-1.35-5.65L5 10l5.65-1.35L12 3ZM19 16l.6 2.4L22 19l-2.4-.6L19 22l-.6-2.4L16 19l2.4-.6L19 16Z" /></Icon>;
}

function App() {
  const [sessions, setSessions] = useState<StudySession[]>(readStoredSessions);
  const [activeId, setActiveId] = useState(1);
  const [running, setRunning] = useState(false);
  const [seconds, setSeconds] = useState(initialSchedule[0].duration);
  const [review, setReview] = useState<AccountabilityReview>(readStoredReview);
  const [toast, setToast] = useState("");

  const activeSession = sessions.find((session) => session.id === activeId) ?? sessions[0];
  const studySessions = sessions.filter((session) => session.type !== "break");
  const completedSessions = sessions.filter((session) => session.completed);
  const completedStudy = studySessions.filter((session) => session.completed);
  const progress = Math.round((completedSessions.length / sessions.length) * 100);
  const accountabilityScore = Math.min(completedStudy.length * 4, 40);
  const dateLabel = useMemo(() => new Intl.DateTimeFormat("en-US", { weekday: "short", month: "short", day: "numeric" }).format(new Date()), []);
  const reviewSaved = Boolean(review.savedAt);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions));
  }, [sessions]);

  useEffect(() => {
    if (!running) return;
    const interval = window.setInterval(() => {
      setSeconds((value) => Math.max(value - 1, 0));
    }, 1000);
    return () => window.clearInterval(interval);
  }, [running]);

  useEffect(() => {
    if (running && seconds === 0) {
      setRunning(false);
      setToast("Block complete. Mark it done when you are ready.");
    }
  }, [running, seconds]);

  useEffect(() => {
    if (!toast) return;
    const timeout = window.setTimeout(() => setToast(""), 3200);
    return () => window.clearTimeout(timeout);
  }, [toast]);

  const selectSession = (session: StudySession) => {
    setActiveId(session.id);
    setRunning(false);
    setSeconds(session.duration);
  };

  const toggleSession = (id: number) => {
    setSessions((current) => current.map((session) => session.id === id ? { ...session, completed: !session.completed } : session));
  };

  const resetTimer = () => {
    setRunning(false);
    setSeconds(activeSession?.duration ?? 0);
  };

  const resetDay = () => {
    if (!window.confirm("Reset all completed blocks for today?")) return;
    setSessions(initialSchedule);
    setActiveId(1);
    setSeconds(initialSchedule[0].duration);
    setRunning(false);
    setToast("Today has been reset.");
  };

  const updateReview = (field: ReviewField, value: string) => {
    setReview((current) => ({ ...current, [field]: value, savedAt: undefined }));
  };

  const saveReview = () => {
    const nextReview = { ...review, savedAt: new Date().toISOString() };
    setReview(nextReview);
    window.localStorage.setItem(REVIEW_KEY, JSON.stringify(nextReview));
    setToast("Accountability review saved locally.");
  };

  return (
    <main className="app-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <div className="app-container">
        <header className="topbar">
          <a className="brand" href="/" aria-label="Final Exam Tracker home">
            <span className="brand-mark"><TargetIcon size={19} /></span>
            <span>FINAL EXAM <strong>TRACKER</strong></span>
          </a>
          <div className="topbar-actions">
            <span className="date-pill"><CalendarIcon size={15} /> {dateLabel.toUpperCase()}</span>
            <button className="text-button" onClick={resetDay}>Reset day</button>
          </div>
        </header>

        <section className="hero-section">
          <div className="hero-copy">
            <div className="status-line"><span className="live-dot" /> DAILY COMMAND CENTER</div>
            <h1>Make the hours<br /><em>count.</em></h1>
            <p className="hero-description">A ruthless, realistic plan for your final BDS exam. Select a block, start the clock, and leave evidence that you showed up.</p>
            <div className="hero-meta">
              <span><SparkleIcon size={15} /> {completedStudy.length} study blocks cleared</span>
              <span className="meta-separator" />
              <span>Target <strong>32+ / 40</strong></span>
            </div>
          </div>

          <div className="hero-timer-card">
            <div className="timer-heading"><span>ACTIVE BLOCK</span><span className={`timer-status ${running ? "is-running" : ""}`}>{running ? "RUNNING" : "READY"}</span></div>
            <div className="timer-label">{activeSession?.title}</div>
            <div className={`timer-value ${running ? "is-running" : ""}`}>{formatTime(seconds)}</div>
            <div className="timer-progress"><span style={{ width: `${activeSession ? Math.max(4, Math.min(100, (1 - seconds / activeSession.duration) * 100)) : 0}%` }} /></div>
            <div className="timer-controls">
              <button className="primary-button" onClick={() => setRunning((value) => !value)}>{running ? <PauseIcon /> : <PlayIcon />}{running ? "Pause clock" : "Start block"}</button>
              <button className="icon-button" onClick={resetTimer} aria-label="Reset timer"><RotateIcon /></button>
            </div>
          </div>
        </section>

        <section className="metrics-grid" aria-label="Daily progress metrics">
          <div className="metric-card metric-progress"><div className="metric-icon"><TargetIcon /></div><div><span className="metric-label">DAILY PROGRESS</span><strong>{progress}<small>%</small></strong><p>{completedSessions.length} of {sessions.length} blocks complete</p></div><div className="metric-ring" style={{ "--progress": `${progress * 3.6}deg` } as React.CSSProperties}><span>{progress}%</span></div></div>
          <div className="metric-card"><div className="metric-icon accent-icon"><SparkleIcon /></div><div><span className="metric-label">ACCOUNTABILITY</span><strong>{accountabilityScore}<small>/40</small></strong><p>Target line: <b>32+</b></p></div><div className="metric-bar"><span style={{ width: `${Math.min((accountabilityScore / 40) * 100, 100)}%` }} /></div></div>
          <div className="metric-card"><div className="metric-icon"><CheckIcon /></div><div><span className="metric-label">STUDY BLOCKS</span><strong>{completedStudy.length}<small>/{studySessions.length}</small></strong><p>Deep work completed</p></div><div className="mini-bars" aria-hidden="true">{[1, 2, 3, 4, 5].map((bar) => <span key={bar} className={bar <= Math.ceil(completedStudy.length / Math.max(studySessions.length, 1) * 5) ? "filled" : ""} />)}</div></div>
        </section>

        <div className="section-grid">
          <section className="schedule-panel panel">
            <div className="panel-heading"><div><div className="section-kicker">TODAY'S PLAN</div><h2>Execute. Don’t negotiate.</h2></div><span className="block-count">{sessions.length} BLOCKS</span></div>
            <div className="schedule-list">
              {sessions.map((session, index) => (
                <div className={`schedule-row ${activeId === session.id ? "active" : ""} ${session.completed ? "completed" : ""}`} key={session.id}>
                  <button className="schedule-main" onClick={() => selectSession(session)} aria-label={`Select ${session.title}`}>
                    <span className="timeline-marker"><span>{String(index + 1).padStart(2, "0")}</span></span>
                    <span className="schedule-details"><span className="schedule-time">{session.time} <i className={`type-dot ${session.type}`} /></span><strong>{session.title}</strong><small>{session.description}</small></span>
                  </button>
                  <button className={`complete-button ${session.completed ? "checked" : ""}`} onClick={() => toggleSession(session.id)} aria-label={`${session.completed ? "Unmark" : "Mark"} ${session.title} ${session.completed ? "incomplete" : "complete"}`}>{session.completed ? <CheckIcon size={16} /> : <span />}</button>
                </div>
              ))}
            </div>
          </section>

          <aside className="rules-panel panel">
            <div className="section-kicker">THE STANDARD</div>
            <h2>Non-negotiable<br /><em>rules.</em></h2>
            <p className="rules-intro">Your environment decides your output. Make the right choice once, then repeat it.</p>
            <ol className="rules-list"><li><span>01</span><p>Phone away during deep work.</p></li><li><span>02</span><p>Use active recall, not passive reading.</p></li><li><span>03</span><p>Every session must create output.</p></li><li><span>04</span><p>Lost time is not spent planning.</p></li><li><span>05</span><p>Start the next block immediately.</p></li></ol>
            <div className="target-card"><div><span>TODAY'S TARGET</span><strong>32<span>+</span><small> / 40</small></strong></div><div className="target-badge">KEEP<br />GOING</div></div>
          </aside>
        </div>

        <section className="review-panel panel">
          <div className="review-header"><div><div className="section-kicker">11:30 PM REVIEW</div><h2>No excuses. Review reality.</h2><p>Turn the day into data. Be specific enough that tomorrow’s first move is obvious.</p></div><div className={`review-state ${reviewSaved ? "saved" : ""}`}><span className="state-dot" />{reviewSaved ? "SAVED ON THIS DEVICE" : "NOT YET SAVED"}</div></div>
          <div className="review-grid">
            <label><span>01 / COMPLETE</span><textarea placeholder="What did I complete?" value={review.completed} onChange={(event) => updateReview("completed", event.target.value)} /></label>
            <label><span>02 / MISSED</span><textarea placeholder="What did I fail to complete?" value={review.failed} onChange={(event) => updateReview("failed", event.target.value)} /></label>
            <label><span>03 / DISTRACTION</span><textarea placeholder="What distracted me?" value={review.distraction} onChange={(event) => updateReview("distraction", event.target.value)} /></label>
            <label><span>04 / SCORE</span><textarea placeholder="What is my score out of 40?" value={review.score} onChange={(event) => updateReview("score", event.target.value)} /></label>
            <label className="wide-field"><span>05 / TOMORROW'S FIRST MOVE</span><textarea placeholder="What is my first task tomorrow?" value={review.tomorrow} onChange={(event) => updateReview("tomorrow", event.target.value)} /></label>
          </div>
          <div className="review-footer"><span>Saved locally in your browser. No account required.</span><button className="primary-button" onClick={saveReview}>Save accountability review <ArrowIcon /></button></div>
        </section>

        <footer className="footer"><span>FINAL EXAM TRACKER <b>•</b> HIGH OUTPUT, LOW DRAMA</span><span>BUILD THE EVIDENCE.</span></footer>
      </div>

      {toast && <div className="toast" role="status"><span className="toast-icon"><CheckIcon size={14} /></span>{toast}</div>}
    </main>
  );
}

export default App;
