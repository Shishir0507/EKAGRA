
import { Target, Clock3, Coffee, Flame } from "lucide-react";

function Stats({ sessions, totalTime, breaks, streak }) {
  const data = [
    { icon: Target, value: sessions, label: "Sessions Today" },
    { icon: Clock3, value: totalTime, label: "Focus Minutes" },
    { icon: Coffee, value: breaks, label: "Breaks Taken" },
    { icon: Flame, value: streak, label: "Day Streak" }
  ];

  return (
    <section className="stats">
      {data.map(({ icon: Icon, value, label }) => (
        <div className="stat-box" key={label}>
          <Icon size={23} strokeWidth={1.6} />
          <h2>{value}</h2>
          <p>{label}</p>
        </div>
      ))}
    </section>
  );
}

export default Stats;
