import { useState } from 'react';
import { Heart, MessageCircle, Share2, MoreHorizontal, Bookmark } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatRelativeTime } from '../../utils/formatters';
import { formatCompactNumber } from '../../utils/formatters';
import { useAuth } from '../../context/AuthContext';
import { postAPI } from '../../services/api';
import usePostStore from '../../store/postStore';
import { toast } from 'react-toastify';

const PostCard = ({ post }) => {
  const [isLiked, setIsLiked] = useState(post.isLiked);
  const [likeCount, setLikeCount] = useState(post.likeCount);
  const [isBookmarked, setIsBookmarked] = useState(post.isBookmarked);
  const [showComments, setShowComments] = useState(false);
  const [comment, setComment] = useState('');
  
  const { user } = useAuth();
  const { likePost, unlikePost, addComment } = usePostStore();

  const handleLike = async () => {
    if (!user) {
      toast.error('يجب تسجيل الدخول أولاً');
      return;
    }

    try {
      if (isLiked) {
        await postAPI.unlikePost(post.id);
        unlikePost(post.id, user.id);
        setLikeCount(likeCount - 1);
      } else {
        await postAPI.likePost(post.id);
        likePost(post.id, user.id);
        setLikeCount(likeCount + 1);
      }
      setIsLiked(!isLiked);
    } catch (error) {
      console.error('Failed to toggle like:', error);
      toast.error('حدث خطأ أثناء التفاعل');
    }
  };

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!comment.trim()) return;

    try {
      const response = await postAPI.addComment(post.id, { content: comment });
      const newComment = response.data;
      addComment(post.id, newComment);
      setComment('');
      toast.success('تمت إضافة التعليق');
    } catch (error) {
      console.error('Failed to add comment:', error);
      toast.error('حدث خطأ أثناء إضافة التعليق');
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'منشور',
        text: post.content,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success('تم نسخ الرابط');
    }
  };

  return (
    <article className="bg-white rounded-lg shadow-md p-4 mb-4">
      {/* Post Header */}
      <div className="flex items-center justify-between mb-4">
        <Link
          to={`/profile/${post.author?.username}`}
          className="flex items-center space-x-3 rtl:space-x-reverse"
        >
          <img
            src={post.author?.avatar || '/default-avatar.png'}
            alt={post.author?.name}
            className="w-10 h-10 rounded-full object-cover"
          />
          <div>
            <h3 className="font-semibold hover:text-blue-500 transition-colors">
              {post.author?.name}
            </h3>
            <p className="text-sm text-gray-500">
              {formatRelativeTime(post.createdAt)}
            </p>
          </div>
        </Link>
        <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
          <MoreHorizontal className="w-5 h-5 text-gray-600" />
        </button>
      </div>

      {/* Post Content */}
      <div className="mb-4">
        <p className="text-gray-800 whitespace-pre-wrap">{post.content}</p>
      </div>

      {/* Post Images */}
      {post.images && post.images.length > 0 && (
        <div className={`grid gap-2 mb-4 ${
          post.images.length === 1 ? 'grid-cols-1' :
          post.images.length === 2 ? 'grid-cols-2' :
          post.images.length === 3 ? 'grid-cols-2' :
          'grid-cols-2'
        }`}>
          {post.images.map((image, index) => (
            <img
              key={index}
              src={image}
              alt={`Post image ${index + 1}`}
              className={`w-full object-cover rounded-lg ${
                post.images.length === 1 ? 'max-h-96' : 'max-h-48'
              }`}
            />
          ))}
        </div>
      )}

      {/* Post Location */}
      {post.location && (
        <div className="flex items-center text-gray-600 text-sm mb-3">
          <span className="ml-2">📍</span>
          <span>{post.location}</span>
        </div>
      )}

      {/* Post Stats */}
      <div className="flex items-center justify-between text-sm text-gray-500 mb-3 pb-3 border-b border-gray-200">
        <div className="flex items-center space-x-2 rtl:space-x-reverse">
          {likeCount > 0 && (
            <>
              <div className="flex -space-x-1 rtl:space-x-reverse">
                <div className="w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
                  <Heart className="w-3 h-3 text-white fill-current" />
                </div>
              </div>
              <span>{formatCompactNumber(likeCount)}</span>
            </>
          )}
        </div>
        <div className="flex space-x-3 rtl:space-x-reverse">
          <button
            onClick={() => setShowComments(!showComments)}
            className="hover:text-blue-500 transition-colors"
          >
            {post.commentCount || 0} تعليق
          </button>
          <span>{post.shareCount || 0} مشاركة</span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center justify-between">
        <button
          onClick={handleLike}
          className={`flex items-center space-x-2 rtl:space-x-reverse px-4 py-2 rounded-full transition-colors ${
            isLiked
              ? 'text-red-500 bg-red-50'
              : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          <Heart className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />
          <span>أعجبني</span>
        </button>
        <button
          onClick={() => setShowComments(!showComments)}
          className="flex items-center space-x-2 rtl:space-x-reverse px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
        >
          <MessageCircle className="w-5 h-5" />
          <span>تعليق</span>
        </button>
        <button
          onClick={handleShare}
          className="flex items-center space-x-2 rtl:space-x-reverse px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
        >
          <Share2 className="w-5 h-5" />
          <span>مشاركة</span>
        </button>
        <button
          onClick={() => setIsBookmarked(!isBookmarked)}
          className={`flex items-center space-x-2 rtl:space-x-reverse px-4 py-2 rounded-full transition-colors ${
            isBookmarked
              ? 'text-blue-500 bg-blue-50'
              : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          <Bookmark className={`w-5 h-5 ${isBookmarked ? 'fill-current' : ''}`} />
        </button>
      </div>

      {/* Comments Section */}
      {showComments && (
        <div className="mt-4 pt-4 border-t border-gray-200">
          {/* Add Comment */}
          <form onSubmit={handleAddComment} className="flex space-x-3 rtl:space-x-reverse mb-4">
            <img
              src={user?.avatar || '/default-avatar.png'}
              alt={user?.name}
              className="w-8 h-8 rounded-full object-cover"
            />
            <div className="flex-1 relative">
              <input
                type="text"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="اكتب تعليقاً..."
                className="w-full px-4 py-2 bg-gray-100 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                type="submit"
                disabled={!comment.trim()}
                className="absolute left-2 top-1/2 transform -translate-y-1/2 text-blue-500 disabled:text-gray-400"
              >
                نشر
              </button>
            </div>
          </form>

          {/* Comments List */}
          <div className="space-y-3">
            {post.comments?.map((commentItem) => (
              <div key={commentItem.id} className="flex space-x-3 rtl:space-x-reverse">
                <img
                  src={commentItem.author?.avatar || '/default-avatar.png'}
                  alt={commentItem.author?.name}
                  className="w-8 h-8 rounded-full object-cover"
                />
                <div className="flex-1 bg-gray-100 rounded-lg px-4 py-2">
                  <div className="flex items-center justify-between">
                    <Link
                      to={`/profile/${commentItem.author?.username}`}
                      className="font-semibold text-sm hover:text-blue-500"
                    >
                      {commentItem.author?.name}
                    </Link>
                    <span className="text-xs text-gray-500">
                      {formatRelativeTime(commentItem.createdAt)}
                    </span>
                  </div>
                  <p className="text-sm">{commentItem.content}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </article>
  );
};

export default PostCard;
