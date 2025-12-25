import React, { useState, useEffect } from 'react';
import LoginPage from './LoginPage';
import Dashboard from './Dashboard';
import Main from './Main';

function App() {
  const [path, setPath] = useState(window.location.pathname || '/');

  useEffect(() => {
    const onPop = () => setPath(window.location.pathname);
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const navigate = (to) => {
    if (to === path) return;
    window.history.pushState({}, '', to);
    setPath(to);
  };

  // provide global hook for login page fallback
  window.__onLoginSuccess = () => navigate('/dashboard');

  if (path === '/dashboard') {
    return <Dashboard navigate={navigate} />;
  }

  if (path === '/main') {
    return <Main navigate={navigate} />;
  }

  // default: login page
  return <LoginPage onLoginSuccess={() => navigate('/dashboard')} />;
}

export default App;
