function AuthCard({ title, subtitle, statusMessage, children, footer }) {
  return (
    <main className="auth-card">
      <h1>{title}</h1>
      <p className="subtitle">{subtitle}</p>
      {children}
      {statusMessage && <p className="status-message">{statusMessage}</p>}
      {footer}
    </main>
  );
}

export default AuthCard;
