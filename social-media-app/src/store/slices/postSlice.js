import { create } from 'zustand';

const usePostStore = create((set, get) => ({
  // State
  posts: [],
  currentPost: null,
  isLoading: false,
  error: null,

  // Actions
  setPosts: (posts) => set({ posts }),

  addPost: (post) => set((state) => ({
    posts: [post, ...state.posts],
  })),

  updatePost: (postId, updates) => set((state) => ({
    posts: state.posts.map((post) =>
      post.id === postId ? { ...post, ...updates } : post
    ),
  })),

  removePost: (postId) => set((state) => ({
    posts: state.posts.filter((post) => post.id !== postId),
  })),

  setCurrentPost: (post) => set({ currentPost: post }),

  likePost: (postId) => set((state) => ({
    posts: state.posts.map((post) =>
      post.id === postId
        ? { ...post, likes: post.likes + 1, isLiked: true }
        : post
    ),
  })),

  unlikePost: (postId) => set((state) => ({
    posts: state.posts.map((post) =>
      post.id === postId
        ? { ...post, likes: post.likes - 1, isLiked: false }
        : post
    ),
  })),

  setLoading: (isLoading) => set({ isLoading }),

  setError: (error) => set({ error }),

  clearError: () => set({ error: null }),
}));

export default usePostStore;
