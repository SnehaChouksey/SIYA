"use client";

import { useState } from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import Link from "next/link";
import Header from "../../components/Header";
import { useCart } from "../../context/CartContext";
import products from "../../../products.json";

type Product = (typeof products)[number];

function ProductDetail({ product }: { product: Product }) {
  const [selectedSize, setSelectedSize] = useState("");
  const [added, setAdded] = useState(false);
  const { addItem } = useCart();

  function handleAddToCart() {
    if (!selectedSize) return;
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      imageUrl: product.imageUrl,
      size: selectedSize,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  return (
    <div className="min-h-screen bg-stone-50 font-[family-name:var(--font-geist-sans)]">
      <Header activeHref="/products" />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Breadcrumb */}
        <nav className="text-sm text-gray-500 mb-6">
          <Link href="/products" className="hover:text-indigo-600 transition-colors">
            Shop All
          </Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Image */}
          <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden bg-gray-100 shadow-sm">
            <Image
              src={product.imageUrl}
              alt={product.name}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
          </div>

          {/* Details */}
          <div className="flex flex-col justify-center">
            <p className="text-xs uppercase tracking-widest text-indigo-500 font-semibold mb-2">
              {product.category.replace("-", " ")}
            </p>
            <h1 className="text-3xl font-extrabold text-gray-900 mb-3">{product.name}</h1>
            <p className="text-2xl font-bold text-indigo-700 mb-5">${product.price.toFixed(2)}</p>
            <p className="text-gray-600 text-sm leading-relaxed mb-8">{product.description}</p>

            {/* Size selector */}
            <div className="mb-6">
              <p className="text-sm font-semibold text-gray-700 mb-3">
                Select Size{" "}
                {!selectedSize && (
                  <span className="text-red-400 font-normal text-xs">(required)</span>
                )}
              </p>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium border transition-colors ${
                      selectedSize === size
                        ? "bg-indigo-600 text-white border-indigo-600"
                        : "bg-white text-gray-700 border-gray-300 hover:border-indigo-400"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Add to Cart */}
            <button
              onClick={handleAddToCart}
              disabled={!selectedSize}
              className={`w-full py-3 rounded-full font-semibold text-sm transition-all ${
                added
                  ? "bg-green-500 text-white"
                  : selectedSize
                  ? "bg-indigo-600 text-white hover:bg-indigo-700 shadow-md"
                  : "bg-gray-200 text-gray-400 cursor-not-allowed"
              }`}
            >
              {added ? "Added to Cart!" : "Add to Cart"}
            </button>

            <Link
              href="/cart"
              className="mt-3 text-center text-sm text-indigo-600 hover:text-indigo-800 hover:underline transition-colors"
            >
              View Cart
            </Link>
          </div>
        </div>
      </main>

      <footer className="bg-gray-900 text-gray-400 text-sm py-10 mt-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-white font-bold text-lg mb-2">SIYA</p>
          <p>© {new Date().getFullYear()} SIYA. An Indian Clothing Brand.</p>
        </div>
      </footer>
    </div>
  );
}

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const product = products.find((p) => p.id === params.id);
  if (!product) notFound();
  return <ProductDetail product={product} />;
}
