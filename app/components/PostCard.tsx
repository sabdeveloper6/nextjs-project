import { Post } from "@/lib/posts";
import PostLink from "@/app/components/PostLink";

interface PostCardProps {
  post: Post;
}

export default function PostCard({ post }: PostCardProps) {
  return (
    <PostLink postId={post.id} className="block">
      <div className="bg-white rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden cursor-pointer transform hover:scale-105">

        <div className="text-center pt-8 pb-4 text-6xl bg-gradient-to-r from-blue-50 to-indigo-50">
          {post.image}
        </div>
        <div className="p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-2 truncate">
            {post.title}
          </h3>
          <p className="text-gray-600 text-sm mb-4 line-clamp-2">
            {post.description}
          </p>

          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center">
              <span className="text-yellow-400">★</span>
              <span className="ml-1 text-sm font-semibold text-gray-700">
                {post.rating}
              </span>
            </div>
            <span className="text-xs font-semibold text-indigo-600 bg-indigo-100 px-3 py-1 rounded-full">
              {post.category}
            </span>
          </div>

          <div className="flex items-center justify-between mb-4">
            <span className="text-2xl font-bold text-indigo-600">
              ${post.price.toFixed(2)}
            </span>
            {post.inStock ? (
              <span className="text-sm font-semibold text-green-600 bg-green-100 px-3 py-1 rounded-full">
                In Stock
              </span>
            ) : (
              <span className="text-sm font-semibold text-red-600 bg-red-100 px-3 py-1 rounded-full">
                Out of Stock
              </span>
            )}
          </div>

          <button className="w-full bg-gradient-to-r from-indigo-600 to-blue-600 text-white font-bold py-2 px-4 rounded-lg hover:from-indigo-700 hover:to-blue-700 transition-all duration-300 transform hover:translate-y-[-2px]">
            View Details
          </button>
        </div>
      </div>
    </PostLink>
  );
}

