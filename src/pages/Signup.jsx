import { useState } from "react";
import axios from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // ✅ 🔥 NEW (ROLE STATE)
  const [role, setRole] = useState("user");

  const navigate = useNavigate();

  const handleSignup = async () => {
    try {
      await axios.post("/api/auth/signup", {
        username,
        email,
        password,
        role   // ✅ 🔥 ROLE SEND KAR DIYA
      });

      alert("Signup Successful ✅");
      navigate("/login");
    } catch (err) {
      alert(err.response?.data?.error || "Signup Failed ❌");
    }
  };

  return (
    <div className="container">
      <div className="post">
        <h2>Signup</h2>

        <input
          placeholder="Username"
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          placeholder="Password"
          type="password"
          onChange={(e) => setPassword(e.target.value)}
        />

        {/* ✅ 🔥 YAHAN ADD KIYA ROLE SELECT */}
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          style={{ marginTop: "10px", padding: "5px" }}
        >
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>

        <button onClick={handleSignup} style={{ marginTop: "10px" }}>
          Signup
        </button>
      </div>
    </div>
  );
}