import Link from "next/link";
import products from "../products.json";
import ProductCard from "./components/ProductCard";

const featured = products.slice(0, 4);

export default function Home() {
  return (
    <div className="min-h-screen bg-stone-50 font-[family-name:var(--font-geist-sans)]">
      {/* Nav */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
          <Link href="/" className="text-2xl font-extrabold tracking-tight text-indigo-700">SIYA</Link>
          <nav className="flex gap-6 text-sm font-medium text-gray-600">
            <Link href="/products" className="hover:text-indigo-600 transition-colors">Shop All</Link>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="relative bg-gradient-to-br from-indigo-600 to-purple-700 text-white py-20 sm:py-32 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <p className="uppercase tracking-widest text-indigo-200 text-xs sm:text-sm mb-4 font-semibold">An Indian Clothing Brand</p>
          <h1 className="text-4xl sm:text-6xl font-extrabold leading-tight mb-6">
            Style That Speaks <br className="hidden sm:block" />Your Culture
          </h1>
          <p className="text-indigo-100 text-base sm:text-lg max-w-2xl mx-auto mb-8">
            Discover premium Indian-inspired clothing for men and women. Crafted with care, worn with pride.
          </p>
          <Link
            href="/products"
            className="inline-block bg-white text-indigo-700 font-semibold px-8 py-3 rounded-full hover:bg-indigo-50 transition-colors text-sm sm:text-base shadow-lg"
          >
            Shop Now
          </Link>
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">Featured Products</h2>
          <Link href="/products" className="text-sm font-medium text-indigo-600 hover:text-indigo-800 transition-colors">
            View All →
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 text-sm py-10 mt-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-white font-bold text-lg mb-2">SIYA</p>
          <p>© {new Date().getFullYear()} SIYA. An Indian Clothing Brand.</p>
        </div>
      </footer>
    </div>
  );
}
