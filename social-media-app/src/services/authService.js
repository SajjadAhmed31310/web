import apiClient from './api';
import { AUTH_ENDPOINTS, USER_ENDPOINTS } from '../constants/apiEndpoints';

export const authService = {
  // Login
  login: async (credentials) => {
    const response = await apiClient.post(AUTH_ENDPOINTS.LOGIN, credentials);
    if (response.data.token) {
      localStorage.setItem('token', response.data.token);
    }
    return response.data;
  },

  // Register
  register: async (userData) => {
    const response = await apiClient.post(AUTH_ENDPOINTS.REGISTER, userData);
    return response.data;
  },

  // Logout
  logout: async () => {
    try {
      await apiClient.post(AUTH_ENDPOINTS.LOGOUT);
    } finally {
      localStorage.removeItem('token');
    }
  },

  // Refresh token
  refreshToken: async () => {
    const response = await apiClient.post(AUTH_ENDPOINTS.REFRESH_TOKEN);
    if (response.data.token) {
      localStorage.setItem('token', response.data.token);
    }
    return response.data;
  },

  // Forgot password
  forgotPassword: async (email) => {
    const response = await apiClient.post(AUTH_ENDPOINTS.FORGOT_PASSWORD, { email });
    return response.data;
  },

  // Reset password
  resetPassword: async (token, newPassword) => {
    const response = await apiClient.post(AUTH_ENDPOINTS.RESET_PASSWORD, {
      token,
      password: newPassword,
    });
    return response.data;
  },

  // Verify email
  verifyEmail: async (token) => {
    const response = await apiClient.post(AUTH_ENDPOINTS.VERIFY_EMAIL, { token });
    return response.data;
  },

  // Get current user profile
  getCurrentUser: async () => {
    const response = await apiClient.get(USER_ENDPOINTS.PROFILE);
    return response.data;
  },
};
