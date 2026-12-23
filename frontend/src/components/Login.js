import React from "react";
import "./Login.css";

function Login({ email, setEmail, password, setPassword, login, setPage }) {
  return (
    <div className="modern-login-page">
      <div className="modern-login-card">
        <div className="login-left">
          <h2>Login In</h2>

          <input
            type="text"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <p className="forgot-text">forgot password</p>

          <button onClick={login}>Log In</button>

          <p
            className="signup-link"
            onClick={() => setPage("register")}
          >
            Sign up
          </p>

          <div className="social-icons">
            <span>G</span>
            <span>f</span>
          </div>
        </div>

        <div className="login-right">
          <img
            src="https://cdn-icons-png.flaticon.com/512/263/263142.png"
            alt="cart"
          />
        </div>
      </div>
    </div>
  );
}

export default Login;