import Image from "next/image";
import Link from "next/link";
import FilterBar from "@/app/components/FilterBar";
import HomePosts from "@/app/components/HomePosts";

export const dynamic = "force-dynamic";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <header className="pt-10 pb-6">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-4">
              <div className="rounded-3xl bg-white/80 backdrop-blur p-4 shadow-sm border border-white/60">
                <Image src="/file.svg" alt="ABC" width={48} height={48} />
              </div>
              <div>
                <p className="text-indigo-700 font-semibold">ABC E-Commerce</p>
                <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-tight">
                  Real-time costomer services
                </h1>
                <p className="text-gray-600 mt-2 max-w-xl">
                  Browse products, filter instantly with query parameters, and open
                  each post via dynamic route `/posts/[id]`.
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-white/80 backdrop-blur px-5 py-4 shadow-sm border border-white/60">
              <p className="text-sm text-gray-600">Now showing</p>
              <p className="text-3xl font-bold text-gray-900">Products</p>
              <p className="text-sm text-gray-600">based on your filters</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <FilterBar />

        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="h-3 w-3 rounded-full bg-indigo-600" />
            <p className="text-gray-700 font-semibold">Store Catalog</p>
          </div>
          <Link
            href="/posts"
            className="text-indigo-700 font-semibold hover:text-indigo-800 transition-colors"
          >
            View all →
          </Link>
        </div>

        <div className="mt-4">
          <HomePosts />
        </div>
      </main>

      <footer className="bg-gray-900 text-white mt-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center">
          <p className="text-gray-300">
            © {new Date().getFullYear()} ABC E-Commerce • Built with Next.js
          </p>
        </div>
      </footer>
    </div>
  );
}

