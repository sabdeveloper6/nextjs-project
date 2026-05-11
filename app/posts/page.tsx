import FilterBar from "@/app/components/FilterBar";
import FilteredPostsClient from "@/app/components/FilteredPostsClient";

export const dynamic = "force-dynamic";

export default function PostsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <header className="py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-indigo-700 font-semibold">ABC • Kimihurura, Kigali City</p>
              <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900">
                Store Products
              </h1>
              <p className="text-gray-600 mt-2">
                Use filters to search by category, keywords, and availability.
              </p>
            </div>
            <div className="rounded-2xl bg-white/80 backdrop-blur px-5 py-3 shadow-sm border border-white/60">
              <p className="text-sm text-gray-600">Showing</p>
              <p className="text-2xl font-bold text-gray-900">—</p>
              <p className="text-sm text-gray-600">items</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <FilterBar />

        <section>
          <FilteredPostsClient />
        </section>
      </main>

      <footer className="bg-gray-900 text-white mt-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center">
          <p className="text-gray-300">© {new Date().getFullYear()} ABC E-Commerce • Built with Next.js</p>
        </div>
      </footer>
    </div>
  );
}

