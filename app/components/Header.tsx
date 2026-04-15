"use client";

import Link from "next/link";
import { useCart } from "../context/CartContext";

export default function Header({ activeHref }: { activeHref?: string }) {
  const { count } = useCart();

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        <Link href="/" className="text-2xl font-extrabold tracking-tight text-indigo-700">
          SIYA
        </Link>
        <nav className="flex items-center gap-6 text-sm font-medium text-gray-600">
          <Link
            href="/products"
            className={`hover:text-indigo-600 transition-colors ${
              activeHref === "/products" ? "text-indigo-600 font-semibold" : ""
            }`}
          >
            Shop All
          </Link>
          <Link href="/cart" className="relative hover:text-indigo-600 transition-colors">
            Cart
            {count > 0 && (
              <span className="absolute -top-2 -right-4 bg-indigo-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold leading-none">
                {count > 9 ? "9+" : count}
              </span>
            )}
          </Link>
        </nav>
      </div>
    </header>
  );
}
