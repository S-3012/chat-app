import React, { useState } from 'react';

const Login = ({ onLogin }) => {
  const [username, setUsername] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username.trim()) {
      onLogin(username.trim());
    }
  };

  return (
    <div className="login-container glass-panel">
      <h1>Cosmic Chat</h1>
      <form onSubmit={handleSubmit} style={{ width: '100%' }}>
        <input
          type="text"
          className="login-input"
          placeholder="Enter your username..."
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          autoFocus
        />
        <button type="submit" className="btn-primary" disabled={!username.trim()}>
          Join Chat
        </button>
      </form>
    </div>
  );
};

export default Login;
