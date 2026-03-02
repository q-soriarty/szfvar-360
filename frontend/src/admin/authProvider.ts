import type { AuthProvider } from 'react-admin';
import { ENDPOINTS, apiPost } from '@/lib/api';

/** React Admin auth provider - Bearer token alapu auth */
export const authProvider: AuthProvider = {
  login: async ({ username, password }) => {
    const response = await apiPost<{ token: string }>(ENDPOINTS.auth, {
      username,
      password,
    });
    localStorage.setItem('admin_token', response.token);
  },

  logout: async () => {
    localStorage.removeItem('admin_token');
  },

  checkAuth: async () => {
    if (!localStorage.getItem('admin_token')) {
      throw new Error('Not authenticated');
    }
  },

  checkError: async (error: { status: number }) => {
    if (error.status === 401 || error.status === 403) {
      localStorage.removeItem('admin_token');
      throw new Error('Session expired');
    }
  },

  getPermissions: async () => {
    return localStorage.getItem('admin_token') ? 'admin' : '';
  },
};
