import React, { useEffect, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, User } from 'firebase/auth';
import { auth, googleProvider } from './lib/firebase';
import { ErrorBoundary } from './components/ErrorBoundary';
import { STARTER_QUESTIONS } from './data/starterQuestions';
import { LATENCY_LADDER, SYSTEM_DESIGN_NUMBERS } from './data/systemDesignNumbers';
import { LEARNING_RESOURCES } from './data/resources';

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [guest, setGuest] = useState(false);
  const [tab, setTab] = useState<'today' | 'questions' | 'de' | 'brain' | 'vault'>('today');
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => setUser(u));
    return () => unsub();
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
  }, [dark]);

  const handleGoogleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (e) {
      alert('Sign-in failed. Check Authorized Domains in Firebase Console.');
    }
  };

  if (!user && !guest) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-white dark:bg-[#1b221f] border border-[#dce3d9] dark:border-[#2e3a35] rounded-2xl p-8 text-center shadow-sm">
          <h1 className="text-2xl font-bold mb-2">🌿 PrepZen</h1>
          <p className="text-sm text-[#607067] dark:text-[#97a89f] mb-6">
            Calm, 1-question-a-day Senior Data &amp; Backend Interview Prep.
          </p>
          <button
            onClick={handleGoogleLogin}
            className="w-full py-2.5 rounded-xl bg-[#4a7362] text-white font-semibold mb-3 hover:opacity-90"
          >
            Continue with Google
          </button>
          <button
            onClick={() => setGuest(true)}
            className="w-full py-2 rounded-xl border border-[#dce3d9] dark:border-[#2e3a35] text-sm font-medium"
          >
            Continue as Guest (Local Only)
          </button>
        </div>
      </div>
    );
  }

  const todayQ = STARTER_QUESTIONS[0];

  return (
    <div className="max-w-4xl mx-auto p-5 pb-20">
      <header className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
          <h1 className="text-xl font-bold">🌿 PrepZen Starter</h1>
          <p className="text-xs text-[#607067] dark:text-[#97a89f]">
            Connected to Firebase project: <code>prepzen-e7649</code>
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => setDark(!dark)} className="px-3 py-1.5 rounded-lg border border-[#dce3d9] dark:border-[#2e3a35] text-xs font-semibold">
            {dark ? '☀️ Light' : '🌙 Dark'}
          </button>
          {user ? (
            <button onClick={() => signOut(auth)} className="px-3 py-1.5 rounded-lg bg-[#4a7362] text-white text-xs font-semibold">
              Sign Out ({user.displayName?.split(' ')[0] || 'User'})
            </button>
          ) : (
            <button onClick={handleGoogleLogin} className="px-3 py-1.5 rounded-lg bg-[#4a7362] text-white text-xs font-semibold">
              Sign In
            </button>
          )}
        </div>
      </header>

      <nav className="flex flex-wrap gap-2 bg-white dark:bg-[#1b221f] p-1.5 rounded-xl border border-[#dce3d9] dark:border-[#2e3a35] mb-6">
        {[
          ['today', '🎯 Today'],
          ['questions', '📚 Questions'],
          ['de', '⚙️ Data Eng'],
          ['brain', '🧠 Brain Gym'],
          ['vault', '📖 Vault']
        ].map(([id, label]) => (
          <button
            key={id}
            onClick={() => setTab(id as any)}
            className={`flex-1 min-w-[100px] py-2 px-3 rounded-lg text-sm font-semibold ${
              tab === id ? 'bg-[#4a7362] text-white' : 'text-[#607067] dark:text-[#97a89f]'
            }`}
          >
            {label}
          </button>
        ))}
      </nav>

      <ErrorBoundary>
        {tab === 'today' && (
          <div className="bg-white dark:bg-[#1b221f] border border-[#dce3d9] dark:border-[#2e3a35] rounded-2xl p-6">
            <div className="text-xs font-bold uppercase tracking-wider text-[#4a7362] mb-1">Today's 1 Focus Task</div>
            <h2 className="text-xl font-bold mb-3">{todayQ.title}</h2>
            <p className="text-sm text-[#607067] dark:text-[#97a89f] mb-4">
              {todayQ.track} · {todayQ.difficulty} · {todayQ.topic} · ~{todayQ.est_minutes} min
            </p>
            <div className="p-4 rounded-xl bg-[#eef2ec] dark:bg-[#222b27] text-sm space-y-2">
              <div className="font-semibold text-[#4a7362]">🗣️ Say This Out Loud (Cue Card)</div>
              <p><strong>Open:</strong> {todayQ.cue_card.open}</p>
              <p><strong>Trade-off:</strong> {todayQ.cue_card.tradeoff}</p>
            </div>
          </div>
        )}

        {tab === 'questions' && (
          <div className="space-y-3">
            {STARTER_QUESTIONS.map((q) => (
              <div key={q.id} className="bg-white dark:bg-[#1b221f] border border-[#dce3d9] dark:border-[#2e3a35] rounded-xl p-4">
                <div className="font-semibold">{q.title}</div>
                <div className="text-xs text-[#607067] dark:text-[#97a89f]">{q.track} · {q.difficulty} · {q.topic}</div>
              </div>
            ))}
          </div>
        )}

        {tab === 'de' && (
          <div className="space-y-3">
            {STARTER_QUESTIONS.filter((q) => q.track === 'DATA_ENG' || q.track === 'DE_HLD').map((q) => (
              <div key={q.id} className="bg-white dark:bg-[#1b221f] border border-[#dce3d9] dark:border-[#2e3a35] rounded-xl p-4">
                <div className="font-semibold">{q.title}</div>
                <div className="text-xs text-[#607067] dark:text-[#97a89f]">{q.track} · {q.topic}</div>
              </div>
            ))}
          </div>
        )}

        {tab === 'brain' && (
          <div className="space-y-4">
            <div className="bg-[#e2ede8] dark:bg-[#23332c] rounded-xl p-4">
              <div className="font-bold text-sm mb-2">6-Rung Latency Ladder</div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
                {LATENCY_LADDER.map((r) => (
                  <div key={r.rung} className="bg-white dark:bg-[#1b221f] p-2 rounded-lg">
                    <div className="font-bold text-[#4a7362]">{r.rung}</div>
                    <div>{r.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="text-xs text-[#607067] dark:text-[#97a89f]">
              {SYSTEM_DESIGN_NUMBERS.length} System Design &amp; Data Engineering number cards loaded in <code>src/data/systemDesignNumbers.ts</code>.
            </div>
          </div>
        )}

        {tab === 'vault' && (
          <div className="space-y-3">
            {LEARNING_RESOURCES.map((r) => (
              <a
                key={r.id}
                href={r.url}
                target="_blank"
                rel="noreferrer"
                className="block bg-white dark:bg-[#1b221f] border border-[#dce3d9] dark:border-[#2e3a35] rounded-xl p-4 hover:opacity-90"
              >
                <div className="text-xs font-bold text-[#4a7362]">{r.type}</div>
                <div className="font-semibold">{r.title} ↗</div>
                <div className="text-xs text-[#607067] dark:text-[#97a89f] mt-1">{r.summary}</div>
              </a>
            ))}
          </div>
        )}
      </ErrorBoundary>
    </div>
  );
}
