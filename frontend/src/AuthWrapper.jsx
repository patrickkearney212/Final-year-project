import { useState, useEffect } from 'react'
import App from './App.jsx'
import Auth from './Login.jsx'
import LandingPage from './landing.jsx'

// ─── Root Component with Authentication ───────────────────────────────────────
export default function AuthWrapper() {
  const [view, setView] = useState('landing'); // 'landing', 'login', or 'app'
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Check if user has a token in localStorage
    const token = localStorage.getItem('token');
    const storedUser = localStorage.getItem('user');
    if (token && storedUser) {
      setUser(JSON.parse(storedUser));
      setView('app');
    }
    setLoading(false);
  }, []);

  const handleSignIn = () => {
    setView('login');
  };

  const handleLogin = async (email, password) => {
    try {
      const response = await fetch('http://localhost:3000/api/users/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Login failed');
      }

      const data = await response.json();
      console.log('Login response received:', data); // Debug log
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.data));
      console.log('User data stored:', data.data); // Debug log
      setUser(data.data);
      setView('app');
    } catch (error) {
      alert('Login failed: ' + error.message);
      throw error;
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    setView('landing');
  };

  if (loading) {
    return <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>Loading...</div>;
  }

  // Render based on current view
  if (view === 'landing') {
    return <LandingPage onSignIn={handleSignIn} />;
  }
  
  if (view === 'login') {
    return <Auth onLogin={handleLogin} />;
  }
  
  return <App onLogout={handleLogout} user={user} />;
}
