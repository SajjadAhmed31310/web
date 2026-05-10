// API Endpoints
export const AUTH_ENDPOINTS = {
  LOGIN: '/auth/login',
  REGISTER: '/auth/register',
  LOGOUT: '/auth/logout',
  REFRESH_TOKEN: '/auth/refresh',
  FORGOT_PASSWORD: '/auth/forgot-password',
  RESET_PASSWORD: '/auth/reset-password',
  VERIFY_EMAIL: '/auth/verify-email',
};

export const USER_ENDPOINTS = {
  PROFILE: '/users/profile',
  UPDATE_PROFILE: '/users/update',
  CHANGE_PASSWORD: '/users/change-password',
  GET_USER: (id) => `/users/${id}`,
  FOLLOW: (id) => `/users/${id}/follow`,
  UNFOLLOW: (id) => `/users/${id}/unfollow`,
  FOLLOWERS: (id) => `/users/${id}/followers`,
  FOLLOWING: (id) => `/users/${id}/following`,
  SEARCH: '/users/search',
  SUGGESTIONS: '/users/suggestions',
};

export const POST_ENDPOINTS = {
  GET_FEED: '/posts/feed',
  GET_POSTS: '/posts',
  GET_POST: (id) => `/posts/${id}`,
  CREATE_POST: '/posts',
  UPDATE_POST: (id) => `/posts/${id}`,
  DELETE_POST: (id) => `/posts/${id}`,
  LIKE: (id) => `/posts/${id}/like`,
  UNLIKE: (id) => `/posts/${id}/unlike`,
  COMMENT: (id) => `/posts/${id}/comments`,
  SHARE: (id) => `/posts/${id}/share`,
  SAVE: (id) => `/posts/${id}/save`,
  UNSAVE: (id) => `/posts/${id}/unsave`,
};

export const MESSAGE_ENDPOINTS = {
  GET_CONVERSATIONS: '/messages/conversations',
  GET_MESSAGES: (conversationId) => `/messages/${conversationId}`,
  SEND_MESSAGE: '/messages/send',
  MARK_AS_READ: (messageId) => `/messages/${messageId}/read`,
  DELETE_MESSAGE: (messageId) => `/messages/${messageId}`,
};

export const NOTIFICATION_ENDPOINTS = {
  GET_NOTIFICATIONS: '/notifications',
  MARK_AS_READ: (id) => `/notifications/${id}/read`,
  MARK_ALL_AS_READ: '/notifications/read-all',
  DELETE: (id) => `/notifications/${id}`,
};

export const UPLOAD_ENDPOINTS = {
  IMAGE: '/upload/image',
  VIDEO: '/upload/video',
  FILE: '/upload/file',
};
