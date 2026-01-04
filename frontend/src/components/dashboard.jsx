export default function Dashboard({ setSection, logout, patient }) {
  return (
    <>
      <h2 style={{ textAlign: "center", marginBottom: "25px" }}>
        Welcome, {patient}
      </h2>

      <div className="grid-container">
        <div className="card dashboard-card" onClick={() => setSection("prescription")}>
          <h2>📄 Prescription</h2>
          <p>Scan and view prescription history</p>
        </div>

        <div className="card dashboard-card" onClick={() => setSection("medicine")}>
          <h2>💊 Medicine</h2>
          <p>Set and manage medicine reminders</p>
        </div>

        <div className="card dashboard-card" onClick={() => setSection("nutrition")}>
          <h2>🍎 Nutrition</h2>
          <p>Track calories based on body profile</p>
        </div>
      </div>

      <div style={{ textAlign: "center", marginTop: "30px" }}>
        <button
          onClick={logout}
          style={{ background: "#ef4444", maxWidth: "200px" }}
        >
          Logout
        </button>
      </div>
    </>
  );
}
