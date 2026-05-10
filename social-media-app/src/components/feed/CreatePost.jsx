import { useState } from 'react';
import { Image, Smile, MapPin, X } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { postAPI } from '../../services/api';
import { uploadAPI } from '../../services/api';
import usePostStore from '../../store/postStore';
import { toast } from 'react-toastify';

const CreatePost = ({ onPostCreated }) => {
  const [content, setContent] = useState('');
  const [images, setImages] = useState([]);
  const [location, setLocation] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { user } = useAuth();
  const addPost = usePostStore((state) => state.addPost);

  const handleImageSelect = (e) => {
    const files = Array.from(e.target.files);
    if (files.length + images.length > 4) {
      toast.error('يمكنك إضافة 4 صور كحد أقصى');
      return;
    }

    const newImages = files.map((file) => ({
      file,
      preview: URL.createObjectURL(file),
    }));

    setImages([...images, ...newImages]);
  };

  const removeImage = (index) => {
    URL.revokeObjectURL(images[index].preview);
    setImages(images.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!content.trim() && images.length === 0) {
      toast.error('الرجاء كتابة محتوى أو إضافة صور');
      return;
    }

    setIsSubmitting(true);

    try {
      let imageUrls = [];

      // Upload images if any
      if (images.length > 0) {
        const uploadPromises = images.map((img) =>
          uploadAPI.uploadImage(img.file)
        );
        const uploadResults = await Promise.all(uploadPromises);
        imageUrls = uploadResults.map((result) => result.data.url);
      }

      // Create post
      const postData = {
        content,
        images: imageUrls,
        location,
      };

      const response = await postAPI.createPost(postData);
      const newPost = response.data;

      // Add to store
      addPost(newPost);

      // Reset form
      setContent('');
      setImages([]);
      setLocation('');

      // Notify parent
      if (onPostCreated) {
        onPostCreated(newPost);
      }

      toast.success('تم نشر المنشور بنجاح');
    } catch (error) {
      console.error('Failed to create post:', error);
      toast.error(error.response?.data?.message || 'حدث خطأ أثناء النشر');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4 mb-4">
      <form onSubmit={handleSubmit}>
        <div className="flex space-x-3 rtl:space-x-reverse">
          <img
            src={user?.avatar || '/default-avatar.png'}
            alt={user?.name}
            className="w-10 h-10 rounded-full object-cover"
          />
          <div className="flex-1">
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="بم تفكر؟"
              className="w-full border-none focus:ring-0 resize-none text-lg"
              rows="3"
            />
          </div>
        </div>

        {/* Image Previews */}
        {images.length > 0 && (
          <div className="grid grid-cols-2 gap-2 mt-4">
            {images.map((image, index) => (
              <div key={index} className="relative group">
                <img
                  src={image.preview}
                  alt={`Preview ${index}`}
                  className="w-full h-32 object-cover rounded-lg"
                />
                <button
                  type="button"
                  onClick={() => removeImage(index)}
                  className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Location Input */}
        {location && (
          <div className="mt-3 flex items-center text-gray-600">
            <MapPin className="w-4 h-4 ml-1" />
            <span className="text-sm">{location}</span>
            <button
              type="button"
              onClick={() => setLocation('')}
              className="mr-2 text-red-500 hover:text-red-700"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-200">
          <div className="flex space-x-2 rtl:space-x-reverse">
            <label className="flex items-center space-x-2 rtl:space-x-reverse cursor-pointer text-blue-500 hover:bg-blue-50 px-3 py-2 rounded-full transition-colors">
              <Image className="w-5 h-5" />
              <span className="text-sm">صورة/فيديو</span>
              <input
                type="file"
                accept="image/*,video/*"
                multiple
                onChange={handleImageSelect}
                className="hidden"
              />
            </label>
            <label className="flex items-center space-x-2 rtl:space-x-reverse cursor-pointer text-green-500 hover:bg-green-50 px-3 py-2 rounded-full transition-colors">
              <MapPin className="w-5 h-5" />
              <span className="text-sm">موقع</span>
              <input
                type="text"
                placeholder="أدخل الموقع"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="hidden"
                onClick={(e) => e.target.showPicker?.()}
              />
            </label>
            <button
              type="button"
              className="flex items-center space-x-2 rtl:space-x-reverse text-yellow-500 hover:bg-yellow-50 px-3 py-2 rounded-full transition-colors"
            >
              <Smile className="w-5 h-5" />
              <span className="text-sm">مشاعر</span>
            </button>
          </div>
          <button
            type="submit"
            disabled={isSubmitting || (!content.trim() && images.length === 0)}
            className="px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full font-medium hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? 'جاري النشر...' : 'نشر'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreatePost;
