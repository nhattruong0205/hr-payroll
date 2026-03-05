function RegisterPage({ onSubmit }) {
  return (
    <form onSubmit={onSubmit}>
      <label htmlFor="registerName">Full name</label>
      <input id="registerName" type="text" placeholder="Jane Doe" required />

      <label htmlFor="registerEmail">Email</label>
      <input id="registerEmail" type="email" placeholder="name@company.com" required />

      <label htmlFor="registerPassword">Password</label>
      <input id="registerPassword" name="password" type="password" placeholder="Create password" required />

      <label htmlFor="registerConfirmPassword">Confirm password</label>
      <input
        id="registerConfirmPassword"
        name="confirmPassword"
        type="password"
        placeholder="Confirm password"
        required
      />

      <button type="submit">Register</button>
    </form>
  );
}

export default RegisterPage;
