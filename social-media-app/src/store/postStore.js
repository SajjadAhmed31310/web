import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';

const usePostStore = create(
  immer((set, get) => ({
    posts: [],
    loading: false,
    error: null,
    currentPage: 1,
    hasMore: true,

    setPosts: (posts) => {
      set((state) => {
        state.posts = posts;
      });
    },

    addPost: (post) => {
      set((state) => {
        state.posts.unshift(post);
      });
    },

    updatePost: (postId, updates) => {
      set((state) => {
        const index = state.posts.findIndex((p) => p.id === postId);
        if (index !== -1) {
          state.posts[index] = { ...state.posts[index], ...updates };
        }
      });
    },

    deletePost: (postId) => {
      set((state) => {
        state.posts = state.posts.filter((p) => p.id !== postId);
      });
    },

    likePost: (postId, userId) => {
      set((state) => {
        const index = state.posts.findIndex((p) => p.id === postId);
        if (index !== -1) {
          const post = state.posts[index];
          if (!post.likes.includes(userId)) {
            post.likes.push(userId);
            post.likeCount += 1;
          }
        }
      });
    },

    unlikePost: (postId, userId) => {
      set((state) => {
        const index = state.posts.findIndex((p) => p.id === postId);
        if (index !== -1) {
          const post = state.posts[index];
          if (post.likes.includes(userId)) {
            post.likes = post.likes.filter((id) => id !== userId);
            post.likeCount -= 1;
          }
        }
      });
    },

    addComment: (postId, comment) => {
      set((state) => {
        const index = state.posts.findIndex((p) => p.id === postId);
        if (index !== -1) {
          state.posts[index].comments.push(comment);
          state.posts[index].commentCount += 1;
        }
      });
    },

    setLoading: (loading) => {
      set((state) => {
        state.loading = loading;
      });
    },

    setError: (error) => {
      set((state) => {
        state.error = error;
      });
    },

    setCurrentPage: (page) => {
      set((state) => {
        state.currentPage = page;
      });
    },

    setHasMore: (hasMore) => {
      set((state) => {
        state.hasMore = hasMore;
      });
    },

    clearPosts: () => {
      set((state) => {
        state.posts = [];
        state.currentPage = 1;
        state.hasMore = true;
      });
    },
  }))
);

export default usePostStore;
