import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { LogIn, User, Lock, MessageSquare } from 'lucide-react';

export default function Login({ onNavigate }) {
  const { login } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      setError('Please fill in all credentials.');
      return;
    }

    setError('');
    setLoading(true);

    const result = await login(username, password);
    setLoading(false);

    if (!result.success) {
      setError(result.message);
    }
  };

  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 'calc(100vh - 120px)', padding: '20px' }}>
      <div className="glass-panel-accent" style={{ width: '100%', maxWidth: '440px', padding: '40px', borderRadius: 'var(--radius-lg)' }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div style={{ display: 'inline-flex', padding: '14px', borderRadius: '50%', background: 'hsl(var(--primary-glow))', color: 'hsl(var(--primary))', marginBottom: '16px' }}>
            <MessageSquare size={32} />
          </div>
          <h2 style={{ fontSize: '1.9rem', marginBottom: '6px', fontWeight: '800' }}>Welcome Back</h2>
          <p style={{ color: 'hsl(var(--text-secondary))', fontSize: '0.9rem' }}>Securely access your Chit Chat dashboard</p>
        </div>

        {error && (
          <div style={{ padding: '14px 16px', borderRadius: 'var(--radius-md)', background: 'hsl(var(--error) / 0.15)', border: '1px solid hsl(var(--error) / 0.3)', color: 'hsl(var(--error))', fontSize: '0.85rem', fontWeight: '500', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span>⚠️</span>
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label className="input-label" htmlFor="username">Username or Email</label>
            <div style={{ position: 'relative' }}>
              <span style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'hsl(var(--text-muted))', display: 'flex', alignItems: 'center' }}>
                <User size={18} />
              </span>
              <input
                id="username"
                className="input-field"
                type="text"
                placeholder="Enter username or email"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                style={{ paddingLeft: '46px' }}
                disabled={loading}
              />
            </div>
          </div>

          <div className="input-group" style={{ marginBottom: '28px' }}>
            <label className="input-label" htmlFor="password">Password</label>
            <div style={{ position: 'relative' }}>
              <span style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'hsl(var(--text-muted))', display: 'flex', alignItems: 'center' }}>
                <Lock size={18} />
              </span>
              <input
                id="password"
                className="input-field"
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{ paddingLeft: '46px' }}
                disabled={loading}
              />
            </div>
          </div>

          <button className="btn btn-primary" type="submit" disabled={loading} style={{ width: '100%' }}>
            {loading ? <div className="spinner" style={{ width: '20px', height: '20px', borderWidth: '2px' }} /> : <><LogIn size={18} /> Sign In</>}
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '24px', fontSize: '0.88rem', color: 'hsl(var(--text-secondary))' }}>
          New to Chit Chat?{' '}
          <span onClick={() => onNavigate('register')} style={{ color: 'hsl(var(--primary))', cursor: 'pointer', fontWeight: '700' }}>
            Register now
          </span>
        </div>
      </div>
    </div>
  );
}
