// Universal auth helper. Replace mock login/register with your backend API + JWT token decode.
import { readSetting, saveSetting } from './storage';

const TOKEN_KEY = 'startech-token';
const USER_KEY = 'startech-user';

export const ROLE_HOME = {
  customer: '/',
  seller: '/seller',
  admin: '/admin',
};

// Placeholder until backend returns a signed token containing the user's role.
export function inferRoleFromEmail(email = '') {
  const lower = email.trim().toLowerCase();
  if (lower.startsWith('admin@') || lower.includes('+admin@')) return 'admin';
  if (lower.startsWith('seller@') || lower.includes('+seller@') || lower.startsWith('sales@')) return 'seller';
  return 'customer';
}

export function getSession() {
  try {
    const token = readSetting(TOKEN_KEY);
    if (!token) return null;
    return JSON.parse(readSetting(USER_KEY)) || null;
  } catch {
    return null;
  }
}

export function setSession({ role = 'customer', name = '', email = '' }) {
  const safeRole = ROLE_HOME[role] ? role : 'customer';
  // Mock token payload: swap with the real access token from your backend.
  const mockToken = `mock.${safeRole}.${Date.now()}`;
  const user = { role: safeRole, name, email };
  saveSetting(TOKEN_KEY, mockToken);
  saveSetting(USER_KEY, JSON.stringify(user));
  return user;
}

export function clearSession() {
  saveSetting(TOKEN_KEY, '');
  saveSetting(USER_KEY, '');
}
