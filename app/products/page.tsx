"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import products from "../../products.json";
import ProductCard from "../components/ProductCard";

const CATEGORIES = [
  { value: "", label: "All Categories" },
  { value: "mens-tops", label: "Men's Tops" },
  { value: "mens-bottoms", label: "Men's Bottoms" },
  { value: "womens-tops", label: "Women's Tops" },
  { value: "womens-bottoms", label: "Women's Bottoms" },
];

const ALL_SIZES = ["XS", "S", "M", "L", "XL", "XXL", "24", "26", "28", "30", "32", "34", "36", "38"];

const PRICE_RANGES = [
  { value: "", label: "Any Price" },
  { value: "0-30", label: "Under $30" },
  { value: "30-50", label: "$30 – $50" },
  { value: "50-70", label: "$50 – $70" },
  { value: "70+", label: "$70+" },
];

export default function ProductsPage() {
  const [category, setCategory] = useState("");
  const [size, setSize] = useState("");
  const [priceRange, setPriceRange] = useState("");

  const filtered = useMemo(() => {
    return products.filter((p) => {
      if (category && p.category !== category) return false;
      if (size && !p.sizes.includes(size)) return false;
      if (priceRange) {
        if (priceRange === "0-30" && p.price >= 30) return false;
        if (priceRange === "30-50" && (p.price < 30 || p.price >= 50)) return false;
        if (priceRange === "50-70" && (p.price < 50 || p.price >= 70)) return false;
        if (priceRange === "70+" && p.price < 70) return false;
      }
      return true;
    });
  }, [category, size, priceRange]);

  return (
    <div className="min-h-screen bg-stone-50 font-[family-name:var(--font-geist-sans)]">
      {/* Nav */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
          <Link href="/" className="text-2xl font-extrabold tracking-tight text-indigo-700">SIYA</Link>
          <nav className="flex gap-6 text-sm font-medium text-gray-600">
            <Link href="/products" className="text-indigo-600 font-semibold">Shop All</Link>
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-2">All Products</h1>
        <p className="text-gray-500 mb-8">{filtered.length} item{filtered.length !== 1 ? "s" : ""} found</p>

        {/* Filters */}
        <div className="flex flex-wrap gap-3 mb-8">
          {/* Category */}
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          >
            {CATEGORIES.map((c) => (
              <option key={c.value} value={c.value}>{c.label}</option>
            ))}
          </select>

          {/* Size */}
          <select
            value={size}
            onChange={(e) => setSize(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          >
            <option value="">All Sizes</option>
            {ALL_SIZES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>

          {/* Price */}
          <select
            value={priceRange}
            onChange={(e) => setPriceRange(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          >
            {PRICE_RANGES.map((r) => (
              <option key={r.value} value={r.value}>{r.label}</option>
            ))}
          </select>

          {(category || size || priceRange) && (
            <button
              onClick={() => { setCategory(""); setSize(""); setPriceRange(""); }}
              className="text-sm text-red-500 hover:text-red-700 underline ml-2"
            >
              Clear filters
            </button>
          )}
        </div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-24 text-gray-400">
            <p className="text-lg font-medium">No products match your filters.</p>
            <button
              onClick={() => { setCategory(""); setSize(""); setPriceRange(""); }}
              className="mt-4 text-indigo-600 hover:underline text-sm"
            >
              Clear all filters
            </button>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 text-sm py-10 mt-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-white font-bold text-lg mb-2">SIYA</p>
          <p>© {new Date().getFullYear()} SIYA. An Indian Clothing Brand.</p>
        </div>
      </footer>
    </div>
  );
}
