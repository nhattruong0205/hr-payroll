import { useEffect, useState } from 'react';
import './App.css';
import AuthCard from './auth/components/AuthCard';
import AuthNavigation from './auth/components/AuthNavigation';
import ForgotPasswordPage from './auth/pages/ForgotPasswordPage';
import DashboardPage from './auth/pages/DashboardPage';
import LoginPage from './auth/pages/LoginPage';
import RegisterPage from './auth/pages/RegisterPage';
import { PAGES } from './auth/pageConfig';
import { getPageFromHash } from './auth/routing';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [page, setPage] = useState(() => getPageFromHash(window.location.hash));
  const [statusMessage, setStatusMessage] = useState('');

  useEffect(() => {
    const onHashChange = () => {
      const nextPage = getPageFromHash(window.location.hash);
      if (!isLoggedIn && nextPage === 'dashboard') {
        setPage('login');
        window.location.hash = '/login';
        return;
      }
      setPage(nextPage);
    };

    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [isLoggedIn]);

  const navigateTo = (nextPage) => {
    window.location.hash = `/${nextPage}`;
    setPage(nextPage);
  };

  useEffect(() => {
    if (!isLoggedIn && page === 'dashboard') {
      window.location.hash = '/login';
      setPage('login');
    }
  }, [isLoggedIn, page]);

  const handleLoginSubmit = (event) => {
    event.preventDefault();
    setIsLoggedIn(true);
    setStatusMessage('Logged in successfully.');
    navigateTo('dashboard');
  };

  const handleRegisterSubmit = (event) => {
    event.preventDefault();
    const password = event.target.password.value;
    const confirmPassword = event.target.confirmPassword.value;

    if (password !== confirmPassword) {
      setStatusMessage('Passwords do not match.');
      return;
    }

    setStatusMessage('Registration request submitted.');
    navigateTo('login');
  };

  const handleForgotSubmit = (event) => {
    event.preventDefault();
    setStatusMessage('Password reset link request submitted.');
    navigateTo('login');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setStatusMessage('Logged out successfully.');
    navigateTo('login');
  };

  const currentPage = !isLoggedIn && page === 'dashboard' ? 'login' : page;
  const showAuthNavigation = currentPage !== 'dashboard';

  let content = null;
  if (currentPage === 'login') content = <LoginPage onSubmit={handleLoginSubmit} />;
  if (currentPage === 'register') content = <RegisterPage onSubmit={handleRegisterSubmit} />;
  if (currentPage === 'forgot-password') content = <ForgotPasswordPage onSubmit={handleForgotSubmit} />;
  if (currentPage === 'dashboard') content = <DashboardPage onLogout={handleLogout} />;

  return (
    <div className="auth-shell">
      <AuthCard
        title={PAGES[currentPage].title}
        subtitle={PAGES[currentPage].subtitle}
        statusMessage={statusMessage}
        footer={showAuthNavigation ? <AuthNavigation page={currentPage} navigateTo={navigateTo} /> : null}
      >
        {content}
      </AuthCard>
    </div>
  );
}

export default App;
