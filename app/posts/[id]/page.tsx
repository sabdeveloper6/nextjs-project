"use client";

import { useRouter, useParams } from "next/navigation";
import { getPostById, posts } from "@/lib/posts";
import Link from "next/link";
import { useState } from "react";

export default function PostDetail() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;
  const post = getPostById(id);
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);

  if (!post) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Product Not Found
          </h1>
          <p className="text-gray-600 mb-8">
            Sorry, the product you&apos;re looking for doesn&apos;t exist.
          </p>
          <button
            onClick={() => router.push("/")}
            className="bg-indigo-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-indigo-700 transition-all duration-300"
          >
            ← Back to Store
          </button>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  // Get related products (same category)
  const relatedProducts = posts.filter(
    (p) => p.category === post.category && p.id !== post.id
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-indigo-600 to-blue-600 text-white py-6 shadow-lg">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <h1 className="text-3xl font-bold">🛍️ Product Details</h1>
          <button
            onClick={() => router.push("/")}
            className="bg-white bg-opacity-20 hover:bg-opacity-30 text-white font-bold py-2 px-6 rounded-lg transition-all duration-300"
          >
            ← Back to Store
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Product Card */}
        <div className="bg-white rounded-lg shadow-2xl overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8">
            {/* Product Image */}
            <div className="flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-12 min-h-96">
              <div className="text-center">
                <div className="text-9xl mb-4">{post.image}</div>
                <p className="text-gray-600 text-lg font-semibold">
                  {post.category}
                </p>
              </div>
            </div>

            {/* Product Info */}
            <div className="flex flex-col justify-between">
              <div>
                {/* Title */}
                <h1 className="text-4xl font-bold text-gray-800 mb-3">
                  {post.title}
                </h1>

                {/* Rating */}
                <div className="flex items-center mb-6">
                  <div className="flex items-center">
                    <span className="text-yellow-400 text-2xl">★</span>
                    <span className="ml-2 text-xl font-bold text-gray-700">
                      {post.rating}
                    </span>
                  </div>
                  <span className="ml-4 text-gray-500">Excellent rating</span>
                </div>

                {/* Price and Stock */}
                <div className="mb-6">
                  <div className="flex items-baseline gap-2 mb-4">
                    <span className="text-5xl font-bold text-indigo-600">
                      ${post.price.toFixed(2)}
                    </span>
                  </div>
                  {post.inStock ? (
                    <span className="inline-block bg-green-100 text-green-800 font-bold py-2 px-4 rounded-lg">
                      ✓ In Stock
                    </span>
                  ) : (
                    <span className="inline-block bg-red-100 text-red-800 font-bold py-2 px-4 rounded-lg">
                      ✗ Out of Stock
                    </span>
                  )}
                </div>

                {/* Description */}
                <div className="mb-8">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">
                    Description
                  </h3>
                  <p className="text-gray-600 leading-relaxed text-lg">
                    {post.longDescription}
                  </p>
                </div>

                {/* Features */}
                <div className="mb-8">
                  <h3 className="text-xl font-bold text-gray-800 mb-3">
                    Features
                  </h3>
                  <ul className="space-y-2">
                    <li className="flex items-center text-gray-700">
                      <span className="mr-3 text-indigo-600">✓</span>
                      Premium quality construction
                    </li>
                    <li className="flex items-center text-gray-700">
                      <span className="mr-3 text-indigo-600">✓</span>
                      Warranty included
                    </li>
                    <li className="flex items-center text-gray-700">
                      <span className="mr-3 text-indigo-600">✓</span>
                      Free shipping on orders over $50
                    </li>
                    <li className="flex items-center text-gray-700">
                      <span className="mr-3 text-indigo-600">✓</span>
                      30-day money-back guarantee
                    </li>
                  </ul>
                </div>
              </div>

              {/* Quantity and Add to Cart */}
              {post.inStock && (
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <label className="font-bold text-gray-700">Quantity:</label>
                    <div className="flex items-center border border-gray-300 rounded-lg">
                      <button
                        onClick={() =>
                          setQuantity(Math.max(1, quantity - 1))
                        }
                        className="px-4 py-2 text-gray-600 hover:bg-gray-100"
                      >
                        −
                      </button>
                      <span className="px-6 py-2 font-bold">{quantity}</span>
                      <button
                        onClick={() => setQuantity(quantity + 1)}
                        className="px-4 py-2 text-gray-600 hover:bg-gray-100"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <button
                    onClick={handleAddToCart}
                    className={`w-full font-bold py-4 px-6 rounded-lg text-lg transition-all duration-300 transform hover:scale-105 ${
                      addedToCart
                        ? "bg-green-600 text-white"
                        : "bg-gradient-to-r from-indigo-600 to-blue-600 text-white hover:from-indigo-700 hover:to-blue-700"
                    }`}
                  >
                    {addedToCart ? (
                      <>✓ Added to Cart ({quantity})</>
                    ) : (
                      <>🛒 Add to Cart</>
                    )}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-16">
            <h2 className="text-3xl font-bold text-gray-800 mb-8">
              Related Products
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProducts.slice(0, 3).map((product) => (
                <Link
                  key={product.id}
                  href={`/posts/${product.id}`}
                  className="bg-white rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden hover:scale-105 cursor-pointer"
                >
                  <div className="text-center pt-6 pb-3 text-5xl bg-gradient-to-r from-blue-50 to-indigo-50">
                    {product.image}
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-gray-800 truncate">
                      {product.title}
                    </h3>
                    <p className="text-indigo-600 font-bold">
                      ${product.price.toFixed(2)}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white mt-16 py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-400">
            © 2024 ABC E-Commerce. All rights reserved. Built with Next.js
          </p>
        </div>
      </footer>
    </div>
  );
}
