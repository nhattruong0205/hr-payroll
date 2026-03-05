function AuthNavigation({ page, navigateTo }) {
  return (
    <div className="auth-links">
      {page !== 'login' && (
        <button type="button" className="link-button" onClick={() => navigateTo('login')}>
          Back to login
        </button>
      )}
      {page !== 'register' && (
        <button type="button" className="link-button" onClick={() => navigateTo('register')}>
          Create account
        </button>
      )}
      {page !== 'forgot-password' && (
        <button type="button" className="link-button" onClick={() => navigateTo('forgot-password')}>
          Forgot password?
        </button>
      )}
    </div>
  );
}

export default AuthNavigation;
