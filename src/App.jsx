
import { useState, useEffect } from "react";
import Timer from "./components/timer";
import Stats from "./components/stats";
import Settings from "./components/settings";
import "./App.css";

const defaults = { focus: 25, short: 5, long: 15 };

const todayKey = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

const getSavedLog = () => {
  try {
    return JSON.parse(localStorage.getItem("dailyLog")) || {};
  } catch {
    return {};
  }
};

const playSound = () => {
  try {
    const Audio = window.AudioContext || window.webkitAudioContext;
    const audio = new Audio();
    const oscillator = audio.createOscillator();
    const gain = audio.createGain();

    oscillator.connect(gain);
    gain.connect(audio.destination);
    oscillator.frequency.value = 660;
    gain.gain.setValueAtTime(0.12, audio.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + 0.5);
    oscillator.start();
    oscillator.stop(audio.currentTime + 0.5);
  } catch {}
};

function App() {
  const [durations, setDurations] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("durations")) || defaults;
    } catch {
      return defaults;
    }
  });

  const [mode, setMode] = useState("focus");
  const [time, setTime] = useState(durations.focus * 60);
  const [running, setRunning] = useState(false);
  const [dailyLog, setDailyLog] = useState(getSavedLog);

  const today = todayKey();
  const todayData = dailyLog[today] || { sessions: 0, minutes: 0, breaks: 0 };

  const getStreak = () => {
    let date = new Date();
    if (!dailyLog[todayKey(date)]?.sessions) {
      date.setDate(date.getDate() - 1);
    }

    let streak = 0;
    while (dailyLog[todayKey(date)]?.sessions > 0) {
      streak++;
      date.setDate(date.getDate() - 1);
    }
    return streak;
  };

  useEffect(() => {
    if (!running) return;

    const id = setInterval(() => {
      setTime(t => Math.max(0, t - 1));
    }, 1000);

    return () => clearInterval(id);
  }, [running]);

  useEffect(() => {
    if (!running || time !== 0) return;

    setRunning(false);
    playSound();

    if (mode === "focus") {
      const count = todayData.sessions + 1;

      setDailyLog(log => ({
        ...log,
        [today]: {
          ...(log[today] || { sessions: 0, minutes: 0, breaks: 0 }),
          sessions: count,
          minutes: (log[today]?.minutes || 0) + durations.focus
        }
      }));

      const nextMode = count % 4 === 0 ? "long" : "short";
      setMode(nextMode);
      setTime(durations[nextMode] * 60);
    } else {
      setDailyLog(log => ({
        ...log,
        [today]: {
          ...(log[today] || { sessions: 0, minutes: 0, breaks: 0 }),
          breaks: (log[today]?.breaks || 0) + 1
        }
      }));

      setMode("focus");
      setTime(durations.focus * 60);
    }
  }, [time, running, mode]);

  useEffect(() => {
    localStorage.setItem("dailyLog", JSON.stringify(dailyLog));
    localStorage.setItem("durations", JSON.stringify(durations));
  }, [dailyLog, durations]);

  const changeMode = newMode => {
    setRunning(false);
    setMode(newMode);
    setTime(durations[newMode] * 60);
  };

  const reset = () => {
    setRunning(false);
    setTime(durations[mode] * 60);
  };

  const updateSettings = newDurations => {
    setDurations(newDurations);
    setRunning(false);
    setMode("focus");
    setTime(newDurations.focus * 60);
  };

  return (
    <div className="app">
      <nav className="navbar">
        <h2>EKAGRA</h2>
        <span>Study smarter. Stay focused.</span>
      </nav>

      <main>
        <p className="welcome">YOUR PERSONAL PRODUCTIVITY SPACE</p>
        <h1>Make time for what matters.</h1>
        <p className="subtitle">One session at a time. One goal at a time.</p>

        <Timer
          time={time}
          mode={mode}
          running={running}
          setRunning={setRunning}
          reset={reset}
          changeMode={changeMode}
        />

        <Stats
          sessions={todayData.sessions}
          totalTime={todayData.minutes}
          breaks={todayData.breaks}
          streak={getStreak()}
        />

        <Settings durations={durations} updateSettings={updateSettings} />
      </main>

      <footer>EKAGRA· Stay consistent, keep growing.</footer>
      
      
    </div>
  );
}

export default App;
