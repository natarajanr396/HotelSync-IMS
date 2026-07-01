import { useState } from "react";
import "./Login.css";

function Login({ onLoginSuccess, onRegisterClick }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const loginUser = async () => {
    if (!username || !password) {
      alert("Please enter Username and Password");
      return;
    }

    try {
      // 1. Correctly target the POST /users/login endpoint
      const response = await fetch("http://localhost:8080/users/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password }),
      });

      if (!response.ok) {
        alert("Invalid Username or Password");
        return;
      }

      // 2. Read the text response first to protect against empty bodies
      const responseText = await response.text();
      
      if (!responseText) {
        alert("Invalid Username or Password");
        return;
      }

      // 3. Parse safely now that we know text exists
      const foundUser = JSON.parse(responseText);

      if (foundUser.status === "Pending") {
        alert("Your account is waiting for approval.");
        return;
      }

      if (foundUser.status === "Rejected") {
        alert("Your account has been rejected.");
        return;
      }

      localStorage.setItem("loggedInUser", JSON.stringify(foundUser));
      alert(`Welcome ${foundUser.username}`);

      if (onLoginSuccess) {
        onLoginSuccess(foundUser);
      }
    } catch (error) {
      console.error("Login verification error:", error);
      alert("Network communication failure or invalid server response.");
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h1>Hotel Inventory System</h1>
        <h2>Login</h2>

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

        <button className="login-btn" onClick={loginUser}>
          Login
        </button>

        <p>
          Don't have an account?{" "}
          <span className="register-link" onClick={onRegisterClick}>
            Register Here
          </span>
        </p>
      </div>
    </div>
  );
}

export default Login;