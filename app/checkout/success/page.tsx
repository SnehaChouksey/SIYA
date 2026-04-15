"use client";

import { useEffect } from "react";
import Link from "next/link";
import Header from "../../components/Header";
import { useCart } from "../../context/CartContext";

export default function CheckoutSuccessPage() {
  const { clearCart } = useCart();

  useEffect(() => {
    clearCart();
  }, [clearCart]);

  return (
    <div className="min-h-screen bg-stone-50 font-[family-name:var(--font-geist-sans)]">
      <Header />
      <main className="max-w-2xl mx-auto px-4 sm:px-6 py-24 text-center">
        <div className="text-6xl mb-6">🎉</div>
        <h1 className="text-3xl font-extrabold text-gray-900 mb-3">Order Confirmed!</h1>
        <p className="text-gray-600 mb-8">
          Thank you for shopping with SIYA. Your order has been placed and you&apos;ll receive a
          confirmation email shortly.
        </p>
        <Link
          href="/products"
          className="inline-block bg-indigo-600 text-white font-semibold px-8 py-3 rounded-full hover:bg-indigo-700 transition-colors shadow-md"
        >
          Continue Shopping
        </Link>
      </main>

      <footer className="bg-gray-900 text-gray-400 text-sm py-10 mt-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-white font-bold text-lg mb-2">SIYA</p>
          <p>© {new Date().getFullYear()} SIYA. An Indian Clothing Brand.</p>
        </div>
      </footer>
    </div>
  );
}
