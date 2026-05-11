"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { getCategories } from "@/lib/posts";

export default function FilterBar() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const categories = getCategories();
  const currentCategory = searchParams.get("category") || "";
  const currentSearch = searchParams.get("search") || "";
  const inStockOnly = searchParams.get("inStock") === "true";

  const handleCategoryChange = (category: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (category) {
      params.set("category", category);
    } else {
      params.delete("category");
    }
    params.delete("page");
    router.push(`?${params.toString()}`);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const search = e.target.value;
    const params = new URLSearchParams(searchParams.toString());
    if (search) {
      params.set("search", search);
    } else {
      params.delete("search");
    }
    params.delete("page");
    router.push(`?${params.toString()}`);
  };

  const handleInStockChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const params = new URLSearchParams(searchParams.toString());
    if (e.target.checked) {
      params.set("inStock", "true");
    } else {
      params.delete("inStock");
    }
    params.delete("page");
    router.push(`?${params.toString()}`);
  };

  const handleReset = () => {
    router.push("/");
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 mb-8 sticky top-4 z-10">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Filters</h2>

      <div className="space-y-6">
        {/* Search */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Search Products
          </label>
          <input
            type="text"
            placeholder="Search by name or description..."
            value={currentSearch}
            onChange={handleSearchChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent"
          />
        </div>

        {/* Category Filter */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            Category
          </label>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => handleCategoryChange("")}
              className={`px-4 py-2 rounded-lg font-semibold transition-all duration-200 ${
                currentCategory === ""
                  ? "bg-indigo-600 text-white"
                  : "bg-gray-200 text-gray-800 hover:bg-gray-300"
              }`}
            >
              All
            </button>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => handleCategoryChange(category)}
                className={`px-4 py-2 rounded-lg font-semibold transition-all duration-200 ${
                  currentCategory === category
                    ? "bg-indigo-600 text-white"
                    : "bg-gray-200 text-gray-800 hover:bg-gray-300"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* In Stock Filter */}
        <div>
          <label className="flex items-center space-x-3 cursor-pointer">
            <input
              type="checkbox"
              checked={inStockOnly}
              onChange={handleInStockChange}
              className="w-5 h-5 text-indigo-600 rounded focus:ring-2 focus:ring-indigo-500"
            />
            <span className="text-sm font-semibold text-gray-700">
              Show only in-stock items
            </span>
          </label>
        </div>

        {/* Reset Button */}
        <button
          onClick={handleReset}
          className="w-full bg-gradient-to-r from-red-500 to-pink-500 text-white font-bold py-2 px-4 rounded-lg hover:from-red-600 hover:to-pink-600 transition-all duration-300 transform hover:translate-y-[-2px]"
        >
          Reset Filters
        </button>
      </div>
    </div>
  );
}
