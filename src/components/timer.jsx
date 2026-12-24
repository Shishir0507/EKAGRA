
function Timer({ time, mode, running, setRunning, reset, changeMode }) {
  const formatTime = (seconds) => {
    const min = Math.floor(seconds / 60);
    const sec = seconds % 60;
    return `${String(min).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
  };

  return (
    <section className="timer-box">
      <div className="modes">
        {["focus", "short", "long"].map(m => (
          <button
            key={m}
            className={mode === m ? "active" : ""}
            onClick={() => changeMode(m)}
          >
            {m === "focus" ? "Focus" : m === "short" ? "Short Break" : "Long Break"}
          </button>
        ))}
      </div>

      <div className="clock">{formatTime(time)}</div>

      <p className="timer-label">
        {running ? "Stay focused. You've got this!" : "Ready when you are."}
      </p>

      <div className="controls">
        <button className="start" onClick={() => setRunning(!running)}>
          {running ? "Pause" : "Start"}
        </button>
        <button className="reset" onClick={reset}>Reset</button>
      </div>
    </section>
  );
}

export default Timer;
