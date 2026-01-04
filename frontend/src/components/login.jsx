import { useState } from "react";

export default function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = () => {
    if (!email || !password) {
      alert("Enter email and password");
      return;
    }

    // simple demo auth
    localStorage.setItem("patient", email);
    onLogin(email);
  };

  return (
    <div className="card">
      <h2>Patient Login</h2>

      <input
        type="email"
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={login}>Login</button>

      <p style={{ marginTop: "10px", fontSize: "13px" }}>
        Demo login – no real credentials required
      </p>
    </div>
  );
}
