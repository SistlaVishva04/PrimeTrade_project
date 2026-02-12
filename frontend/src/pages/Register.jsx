import { useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = async () => {
    try {
      await API.post("/auth/register", { email, password });
      alert("Registered successfully");
      navigate("/");
    } catch (err) {
      alert(err.response?.data?.detail || "Error");
    }
  };

  return (
  <div className="auth-wrapper">
    <div className="auth-card">
      <h2>Register</h2>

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
        
      <button onClick={handleRegister}>Register</button>
      <p style={{ marginTop: "18px", textAlign: "center" }}>
        Already have an account?{" "}
        <span
          onClick={() => navigate("/")}
          style={{ color: "#1976d2", cursor: "pointer", fontWeight: "bold" }}
        >
          Login
        </span>
      </p>

    </div>
  </div>
);

}
