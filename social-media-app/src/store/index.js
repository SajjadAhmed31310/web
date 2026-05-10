// Export all store slices
export { default as useAuthStore } from './slices/authSlice';
export { default as usePostStore } from './slices/postSlice';

// Main store export
import useAuthStore from './slices/authSlice';
import usePostStore from './slices/postSlice';

export { useAuthStore, usePostStore };
