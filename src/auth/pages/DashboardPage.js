function DashboardPage({ onLogout }) {
  return (
    <div className="dashboard-panel">
      <p className="dashboard-message">You are currently logged in.</p>
      <button type="button" onClick={onLogout}>
        Log out
      </button>
    </div>
  );
}

export default DashboardPage;
