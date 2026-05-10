import axios from 'axios';
import { API_BASE_URL } from '../constants/config';

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: API_BASE_URL || '/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor - Add auth token to requests
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor - Handle errors globally
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth APIs
export const authAPI = {
  login: (credentials) => apiClient.post('/auth/login', credentials),
  register: (userData) => apiClient.post('/auth/register', userData),
  logout: () => apiClient.post('/auth/logout'),
  getMe: () => apiClient.get('/auth/me'),
  updateProfile: (data) => apiClient.put('/auth/profile', data),
  changePassword: (data) => apiClient.put('/auth/change-password', data),
  forgotPassword: (email) => apiClient.post('/auth/forgot-password', { email }),
  resetPassword: (token, password) =>
    apiClient.post('/auth/reset-password', { token, password }),
};

// Post APIs
export const postAPI = {
  getFeed: (page = 1, limit = 10) =>
    apiClient.get('/posts/feed', { params: { page, limit } }),
  getPosts: (userId, page = 1, limit = 10) =>
    apiClient.get(`/posts/user/${userId}`, { params: { page, limit } }),
  getPost: (id) => apiClient.get(`/posts/${id}`),
  createPost: (data) => apiClient.post('/posts', data),
  updatePost: (id, data) => apiClient.put(`/posts/${id}`, data),
  deletePost: (id) => apiClient.delete(`/posts/${id}`),
  likePost: (id) => apiClient.post(`/posts/${id}/like`),
  unlikePost: (id) => apiClient.post(`/posts/${id}/unlike`),
  addComment: (postId, data) => apiClient.post(`/posts/${postId}/comments`, data),
  getComments: (postId, page = 1, limit = 20) =>
    apiClient.get(`/posts/${postId}/comments`, { params: { page, limit } }),
};

// User APIs
export const userAPI = {
  search: (query, page = 1, limit = 20) =>
    apiClient.get('/users/search', { params: { query, page, limit } }),
  getUser: (username) => apiClient.get(`/users/${username}`),
  follow: (userId) => apiClient.post(`/users/${userId}/follow`),
  unfollow: (userId) => apiClient.post(`/users/${userId}/unfollow`),
  getFollowers: (userId, page = 1, limit = 20) =>
    apiClient.get(`/users/${userId}/followers`, { params: { page, limit } }),
  getFollowing: (userId, page = 1, limit = 20) =>
    apiClient.get(`/users/${userId}/following`, { params: { page, limit } }),
  getSuggestions: () => apiClient.get('/users/suggestions'),
};

// Notification APIs
export const notificationAPI = {
  getNotifications: (page = 1, limit = 20) =>
    apiClient.get('/notifications', { params: { page, limit } }),
  markAsRead: (id) => apiClient.put(`/notifications/${id}/read`),
  markAllAsRead: () => apiClient.put('/notifications/read-all'),
  getUnreadCount: () => apiClient.get('/notifications/unread-count'),
};

// Message APIs
export const messageAPI = {
  getConversations: (page = 1, limit = 20) =>
    apiClient.get('/messages/conversations', { params: { page, limit } }),
  getMessages: (conversationId, page = 1, limit = 50) =>
    apiClient.get(`/messages/${conversationId}`, { params: { page, limit } }),
  sendMessage: (data) => apiClient.post('/messages', data),
  markAsRead: (conversationId) =>
    apiClient.put(`/messages/${conversationId}/read`),
};

// Upload APIs
export const uploadAPI = {
  uploadImage: (file) => {
    const formData = new FormData();
    formData.append('image', file);
    return apiClient.post('/upload/image', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
  uploadVideo: (file) => {
    const formData = new FormData();
    formData.append('video', file);
    return apiClient.post('/upload/video', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
  uploadMultiple: (files) => {
    const formData = new FormData();
    files.forEach((file) => formData.append('files', file));
    return apiClient.post('/upload/multiple', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
};

// Search APIs
export const searchAPI = {
  global: (query, type = 'all', page = 1, limit = 20) =>
    apiClient.get('/search', { params: { query, type, page, limit } }),
  posts: (query, page = 1, limit = 20) =>
    apiClient.get('/search/posts', { params: { query, page, limit } }),
  users: (query, page = 1, limit = 20) =>
    apiClient.get('/search/users', { params: { query, page, limit } }),
  hashtags: (query, page = 1, limit = 20) =>
    apiClient.get('/search/hashtags', { params: { query, page, limit } }),
};

export default apiClient;
