"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import PostCard from "@/app/components/PostCard";
import { filterPosts } from "@/lib/posts";

function FilteredPostsList() {
  const searchParams = useSearchParams();

  const category = searchParams.get("category") || undefined;
  const search = searchParams.get("search") || undefined;
  const inStockOnly = searchParams.get("inStock") === "true";

  const filtered = filterPosts(category, search, inStockOnly);

  if (filtered.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow-lg p-10 text-center border border-gray-100">
        <h2 className="text-2xl font-bold text-gray-900">No products match</h2>
        <p className="text-gray-600 mt-2">
          Try removing filters or changing your search term.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {filtered.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
}

export default function FilteredPostsClient() {
  return (
    <Suspense fallback={<div className="text-center py-10">Loading…</div>}>
      <FilteredPostsList />
    </Suspense>
  );
}

