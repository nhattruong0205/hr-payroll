function LoginPage({ onSubmit }) {
  return (
    <form onSubmit={onSubmit}>
      <label htmlFor="loginEmail">Email</label>
      <input id="loginEmail" type="email" placeholder="name@company.com" required />

      <label htmlFor="loginPassword">Password</label>
      <input id="loginPassword" type="password" placeholder="Enter password" required />

      <button type="submit">Log in</button>
    </form>
  );
}

export default LoginPage;
