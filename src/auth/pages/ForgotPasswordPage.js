function ForgotPasswordPage({ onSubmit }) {
  return (
    <form onSubmit={onSubmit}>
      <label htmlFor="forgotEmail">Email</label>
      <input id="forgotEmail" type="email" placeholder="name@company.com" required />

      <button type="submit">Send reset link</button>
    </form>
  );
}

export default ForgotPasswordPage;
