import React, { useState } from 'react';
import './LoginPage.css';

function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState('');

  const handleSignIn = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      const res = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setMessage(data.error || 'Login failed');
        return;
      }
      setMessage('Login successful — redirecting...');
      // call parent navigation if available
      if (typeof window.__onLoginSuccess === 'function') {
        window.__onLoginSuccess();
      }
    } catch (err) {
      setMessage('Network error');
    }
  };

  return (
    <div className="login-container">
      <div className="background-gradient"></div>
      <div className="login-box">
        <div className="login-header">
          <h1>Sign In</h1>
          <p>Enter your credentials to continue</p>
        </div>

        <form onSubmit={handleSignIn}>
          <div className="form-group">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group password-group">
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button
              type="button"
              className="toggle-password"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? '👁️' : '👁️‍🗨️'}
            </button>
          </div>

          <div style={{ marginBottom: 20 }}>
            <button type="submit" className="sign-in-btn">
              Sign In
            </button>
          </div>
        </form>

        {message && <p className="login-message">{message}</p>}

      </div>
    </div>
  );
}

export default LoginPage;
