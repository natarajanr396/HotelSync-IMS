import { useState } from "react";
import "./Register.css";

function Register({ onBackToLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const registerUser = async () => {
    if (!username || !password || !confirmPassword) {
      alert("Please fill all fields");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      // Direct POST request to your Spring Boot server
      const response = await fetch("http://localhost:8080/users/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: username,
          password: password,
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        alert(errorText || "Registration failed. Username might already exist.");
        return;
      }

      alert("Registration Successful. Waiting for Admin Approval.");
      setUsername("");
      setPassword("");
      setConfirmPassword("");

      if (onBackToLogin) {
        onBackToLogin();
      }
    } catch (error) {
      console.error("Registration error:", error);
      alert("Network communication failure with Spring Boot service.");
    }
  };

  return (
    <div className="register-container">
      <div className="register-box">
        <h1>Hotel Inventory System</h1>
        <h2>Register</h2>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <input
          type="password"
          placeholder="Confirm Password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />

        <button className="register-btn" onClick={registerUser}>
          Register
        </button>

        <p>
          Already have an account?{" "}
          <span className="login-link" onClick={onBackToLogin}>
            Login Here
          </span>
        </p>
      </div>
    </div>
  );
}

export default Register;