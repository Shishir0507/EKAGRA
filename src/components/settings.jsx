
import { useState } from "react";

function Settings({ durations, updateSettings }) {
  const [values, setValues] = useState(durations);

  const handleChange = (key, value) => {
    setValues({ ...values, [key]: Math.max(1, Number(value) || 1) });
  };

  return (
    <section className="settings">
      <h2>Timer Settings</h2>

      {Object.keys(values).map(key => (
        <label key={key}>
          {key === "focus" ? "Focus" : key === "short" ? "Short Break" : "Long Break"}
          <input
            type="number"
            min="1"
            value={values[key]}
            onChange={e => handleChange(key, e.target.value)}
          />
        </label>
      ))}

      <button onClick={() => updateSettings(values)}>Save Settings</button>
    </section>
  );
}

export default Settings;
