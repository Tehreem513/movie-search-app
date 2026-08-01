import React, { useState } from 'react';

export const Auth = () => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [user, setUser] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) return;

    // Simulate Auth state change
    const userData = { email, loggedIn: true };
    setUser(userData);
    localStorage.setItem('movieAppUser', JSON.stringify(userData));
    alert(`${isSignUp ? 'Account created' : 'Logged in'} successfully!`);
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('movieAppUser');
    setEmail('');
    setPassword('');
  };

  return (
    <div style={{
      maxWidth: '400px',
      margin: '60px auto',
      padding: '30px',
      background: '#1a1a1a',
      borderRadius: '12px',
      border: '1px solid #333',
      color: '#fff',
      textAlign: 'center',
      fontFamily: 'sans-serif',
      boxShadow: '0 8px 24px rgba(0,0,0,0.5)'
    }}>
      {user ? (
        <div>
          <h2>👤 User Profile</h2>
          <p style={{ color: '#28a745', fontWeight: 'bold', margin: '15px 0' }}>
            Logged in as: <br />
            <span style={{ color: '#007bff' }}>{user.email}</span>
          </p>
          <button
            onClick={handleLogout}
            style={{
              width: '100%',
              padding: '12px',
              background: '#dc3545',
              color: '#fff',
              border: 'none',
              borderRadius: '6px',
              fontWeight: 'bold',
              cursor: 'pointer',
              marginTop: '10px'
            }}
          >
            Logout
          </button>
        </div>
      ) : (
        <div>
          <h2>🔐 {isSignUp ? 'Create Account' : 'Welcome Back'}</h2>
          <p style={{ color: '#888', fontSize: '14px', marginBottom: '20px' }}>
            {isSignUp ? 'Sign up to manage your account' : 'Login to your MovieApp account'}
          </p>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={{
                padding: '12px',
                borderRadius: '6px',
                border: '1px solid #444',
                background: '#222',
                color: '#fff',
                fontSize: '14px'
              }}
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={{
                padding: '12px',
                borderRadius: '6px',
                border: '1px solid #444',
                background: '#222',
                color: '#fff',
                fontSize: '14px'
              }}
            />

            <button
              type="submit"
              style={{
                padding: '12px',
                background: '#007bff',
                color: '#fff',
                border: 'none',
                borderRadius: '6px',
                fontWeight: 'bold',
                cursor: 'pointer',
                fontSize: '15px'
              }}
            >
              {isSignUp ? 'Sign Up' : 'Login'}
            </button>
          </form>

          <div style={{ marginTop: '20px', fontSize: '14px', color: '#aaa' }}>
            {isSignUp ? "Already have an account? " : "Don't have an account? "}
            <span
              onClick={() => setIsSignUp(!isSignUp)}
              style={{ color: '#007bff', cursor: 'pointer', fontWeight: 'bold', textDecoration: 'underline' }}
            >
              {isSignUp ? 'Login' : 'Sign Up'}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};