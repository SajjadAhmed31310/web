import { useState, useEffect } from 'react';
import { useInView } from 'framer-motion';
import PostCard from './PostCard';
import CreatePost from './CreatePost';
import { postAPI } from '../services/api';
import usePostStore from '../store/postStore';
import { Loader2 } from 'lucide-react';
import { toast } from 'react-toastify';

const Feed = () => {
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const { posts, setPosts, addPost, currentPage, hasMore, setCurrentPage, setHasMore } = usePostStore();
  
  const loadMoreRef = useState(null);
  const isInView = useInView(loadMoreRef, { margin: '100px' });

  useEffect(() => {
    loadFeed();
  }, []);

  useEffect(() => {
    if (isInView && hasMore && !loadingMore) {
      loadMorePosts();
    }
  }, [isInView]);

  const loadFeed = async () => {
    try {
      setLoading(true);
      const response = await postAPI.getFeed(1, 10);
      setPosts(response.data.posts);
      setCurrentPage(1);
      setHasMore(response.data.hasMore);
    } catch (error) {
      console.error('Failed to load feed:', error);
      toast.error('حدث خطأ أثناء تحميل المنشورات');
    } finally {
      setLoading(false);
    }
  };

  const loadMorePosts = async () => {
    if (!hasMore || loadingMore) return;

    try {
      setLoadingMore(true);
      const nextPage = currentPage + 1;
      const response = await postAPI.getFeed(nextPage, 10);
      
      if (response.data.posts.length > 0) {
        setPosts([...posts, ...response.data.posts]);
        setCurrentPage(nextPage);
        setHasMore(response.data.hasMore);
      } else {
        setHasMore(false);
      }
    } catch (error) {
      console.error('Failed to load more posts:', error);
    } finally {
      setLoadingMore(false);
    }
  };

  const handlePostCreated = (newPost) => {
    // Post is already added by CreatePost component via store
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <Loader2 className="w-10 h-10 animate-spin text-blue-500" />
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <CreatePost onPostCreated={handlePostCreated} />
      
      <div className="space-y-4">
        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>

      {/* Load More Trigger */}
      <div ref={loadMoreRef} className="py-8 flex justify-center">
        {loadingMore && (
          <Loader2 className="w-8 h-8 animate-spin text-blue-500" />
        )}
        {!hasMore && posts.length > 0 && (
          <p className="text-gray-500 text-center">لا توجد المزيد من المنشورات</p>
        )}
      </div>

      {/* Empty State */}
      {!loading && posts.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">لا توجد منشورات بعد</p>
          <p className="text-gray-400 text-sm mt-2">كن أول من ينشر شيئاً!</p>
        </div>
      )}
    </div>
  );
};

export default Feed;
