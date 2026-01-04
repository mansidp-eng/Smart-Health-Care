import axios from "axios";
import { useState } from "react";

export default function Prescription() {
  const [file, setFile] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);

  const scanPrescription = async () => {
    if (!file) {
      alert("Please select an image first");
      return;
    }

    setLoading(true);

    const form = new FormData();
    form.append("image", file);

    const res = await axios.post(
      "http://localhost:5000/prescription/scan",
      form
    );

    setHistory([...history, res.data.text]);
    setLoading(false);
  };

  return (
    <div className="card">
      <h2>Prescription Scan</h2>

      <input
        type="file"
        onChange={(e) => setFile(e.target.files[0])}
      />

      <button onClick={scanPrescription}>
        {loading ? "Scanning..." : "Scan Prescription"}
      </button>

      <h3>Prescription History</h3>
      {history.map((p, i) => (
        <pre key={i} style={{ whiteSpace: "pre-wrap" }}>
          📄 {p}
        </pre>
      ))}
    </div>
  );
}
