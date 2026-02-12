import { useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const formData = new URLSearchParams();
      formData.append("username", email);
      formData.append("password", password);

      const res = await API.post("/auth/login", formData, {
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
      });

      localStorage.setItem("token", res.data.access_token);
      navigate("/dashboard");
    } catch (err) {
      alert("Invalid credentials");
    }
  };

  return (
  <div className="auth-wrapper">
    <div className="auth-card">
      <h2>Login</h2>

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
      

      <button onClick={handleLogin}>Login</button>
      <p style={{ marginTop: "18px", textAlign: "center" }}>
        Don’t have an account?{" "}
        <span
          onClick={() => navigate("/register")}
          style={{ color: "#1976d2", cursor: "pointer", fontWeight: "bold" }}
        >
          Register
        </span>
      </p>
    </div>
  </div>
);

}
