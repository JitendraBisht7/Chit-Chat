import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import { MessageSquare } from 'lucide-react';

function AppContent() {
  const { isAuthenticated, loading } = useAuth();
  const [currentPage, setCurrentPage] = useState('login');

  if (loading) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', background: 'hsl(var(--bg-primary))' }}>
        <div className="spinner" />
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      
      {/* Sticky Header Navbar */}
      <nav className="navbar">
        <div className="navbar-brand">
          <MessageSquare size={24} style={{ color: 'hsl(var(--primary))' }} />
          <span>Chit Chat</span>
        </div>
        <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
          {isAuthenticated ? (
            <span style={{ fontSize: '0.88rem', color: 'hsl(var(--text-secondary))', fontWeight: '600', letterSpacing: '0.02em', background: 'hsl(var(--primary-glow))', padding: '6px 14px', borderRadius: 'var(--radius-sm)', border: '1px solid hsl(var(--primary) / 0.2)' }}>
              Connected Workspace
            </span>
          ) : (
            <div style={{ display: 'flex', gap: '18px' }}>
              <button 
                onClick={() => setCurrentPage('login')} 
                style={{ 
                  background: 'transparent', 
                  color: currentPage === 'login' ? 'hsl(var(--text-primary))' : 'hsl(var(--text-muted))',
                  cursor: 'pointer',
                  fontWeight: '700',
                  fontSize: '0.88rem',
                  transition: 'color 0.2s'
                }}
              >
                Sign In
              </button>
              <button 
                onClick={() => setCurrentPage('register')} 
                style={{ 
                  background: 'transparent', 
                  color: currentPage === 'register' ? 'hsl(var(--text-primary))' : 'hsl(var(--text-muted))',
                  cursor: 'pointer',
                  fontWeight: '700',
                  fontSize: '0.88rem',
                  transition: 'color 0.2s'
                }}
              >
                Register
              </button>
            </div>
          )}
        </div>
      </nav>

      {/* Page Content Shell */}
      <main style={{ flex: 1 }}>
        {isAuthenticated ? (
          <Dashboard />
        ) : currentPage === 'login' ? (
          <Login onNavigate={setCurrentPage} />
        ) : (
          <Register onNavigate={setCurrentPage} />
        )}
      </main>
      
      {/* Footer */}
      <footer style={{ 
        textAlign: 'center', 
        padding: '30px', 
        borderTop: '1px solid hsl(var(--border-glass))', 
        fontSize: '0.78rem', 
        color: 'hsl(var(--text-muted))',
        background: 'hsl(var(--bg-secondary) / 0.3)',
        fontWeight: '500'
      }}>
        © 2026 Chit Chat Inc. All Rights Reserved. Built with Node.js, Express, Sequelize, MySQL, and React.
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
