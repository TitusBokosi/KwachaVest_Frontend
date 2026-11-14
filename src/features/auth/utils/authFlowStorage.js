const VERIFICATION_EMAIL_KEY = 'kwachavest.verificationEmail';
const PASSWORD_RESET_EMAIL_KEY = 'kwachavest.passwordResetEmail';
const PASSWORD_RESET_TOKEN_KEY = 'kwachavest.passwordResetToken';

export const authFlowStorage = {
  setVerificationEmail: (email) =>
    window.sessionStorage.setItem(VERIFICATION_EMAIL_KEY, email),
  getVerificationEmail: () =>
    window.sessionStorage.getItem(VERIFICATION_EMAIL_KEY) || '',
  clearVerificationEmail: () =>
    window.sessionStorage.removeItem(VERIFICATION_EMAIL_KEY),
  setPasswordResetEmail: (email) =>
    window.sessionStorage.setItem(PASSWORD_RESET_EMAIL_KEY, email),
  getPasswordResetEmail: () =>
    window.sessionStorage.getItem(PASSWORD_RESET_EMAIL_KEY) || '',
  clearPasswordResetEmail: () =>
    window.sessionStorage.removeItem(PASSWORD_RESET_EMAIL_KEY),
  setPasswordResetToken: (token) =>
    window.sessionStorage.setItem(PASSWORD_RESET_TOKEN_KEY, token),
  getPasswordResetToken: () =>
    window.sessionStorage.getItem(PASSWORD_RESET_TOKEN_KEY) || '',
  clearPasswordResetToken: () =>
    window.sessionStorage.removeItem(PASSWORD_RESET_TOKEN_KEY),
};

export const maskEmail = (email = '') => {
  const [localPart, domain] = email.split('@');
  if (!localPart || !domain) return 'your email address';

  const [domainName, ...domainSuffix] = domain.split('.');
  const suffix = domainSuffix.length ? `.${domainSuffix.join('.')}` : '';
  return `${localPart[0]}****@${domainName[0]}****${suffix}`;
};
