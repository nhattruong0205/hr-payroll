export function getPageFromHash(hash) {
  const cleanedHash = hash.replace(/^#\/?/, '');

  if (cleanedHash === 'register') return 'register';
  if (cleanedHash === 'forgot-password') return 'forgot-password';
  if (cleanedHash === 'dashboard') return 'dashboard';

  return 'login';
}
