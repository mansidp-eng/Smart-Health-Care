import { useState } from "react";

export default function Reminder() {
  const [name, setName] = useState("");
  const [dose, setDose] = useState("");
  const [time, setTime] = useState("");
  const [list, setList] = useState([]);

  const setReminder = () => {
    const now = new Date();
    const [h, m] = time.split(":");
    const remindTime = new Date();
    remindTime.setHours(h, m, 0);

    const delay = remindTime - now;

    if (delay < 0) {
      alert("Select future time");
      return;
    }

    setTimeout(() => {
      new Notification("Medicine Reminder", {
        body: `${name} - ${dose}`
      });
    }, delay);

    setList([...list, { name, dose, time }]);
  };

  return (
    <div className="card">
      <h2>Medicine Reminder</h2>

      <input placeholder="Medicine Name" onChange={e => setName(e.target.value)} />
      <input placeholder="Dosage" onChange={e => setDose(e.target.value)} />
      <input type="time" onChange={e => setTime(e.target.value)} />

      <button onClick={setReminder}>Set Reminder</button>

      <h3>Scheduled Medicines</h3>
      {list.map((m, i) => (
        <p key={i}>
          💊 {m.name} | {m.dose} | ⏰ {m.time}
        </p>
      ))}
    </div>
  );
}
