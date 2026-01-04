import { useEffect, useState } from "react";

import Login from "./components/login.jsx";
import Dashboard from "./components/dashboard.jsx";
import Prescription from "./components/Prescription.jsx";
import Reminder from "./components/Reminder.jsx";
import Nutrition from "./components/Nutrition.jsx";

export default function App() {
  const [patient, setPatient] = useState(null);
  const [section, setSection] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem("patient");
    if (saved) setPatient(saved);
  }, []);

  const logout = () => {
    localStorage.removeItem("patient");
    setPatient(null);
    setSection(null);
  };

  /* ---------- LOGIN ---------- */
  if (!patient) {
    return (
      <>
        <h1>🩺 Smart Health Reminder</h1>
        <Login onLogin={setPatient} />
      </>
    );
  }

  /* ---------- DASHBOARD ---------- */
  if (!section) {
    return (
      <>
        <h1>🩺 Smart Health Reminder</h1>
        <Dashboard
          patient={patient}
          setSection={setSection}
          logout={logout}
        />
      </>
    );
  }

  /* ---------- FEATURE GRID ---------- */
  return (
    <>
      <h1>🩺 Smart Health Reminder</h1>

      <div style={{ textAlign: "center", marginBottom: "20px" }}>
        <button
          style={{ maxWidth: "220px" }}
          onClick={() => setSection(null)}
        >
          ⬅ Back to Dashboard
        </button>
      </div>

      <div className="grid-container">
        {section === "prescription" && <Prescription />}
        {section === "medicine" && <Reminder />}
        {section === "nutrition" && <Nutrition />}
      </div>
    </>
  );
}
