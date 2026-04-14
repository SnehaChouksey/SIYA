import Image from "next/image";
import Link from "next/link";

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  sizes: string[];
  imageUrl: string;
}

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/products/${product.id}`} className="group block bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
      <div className="relative w-full aspect-[4/5] bg-gray-100">
        <Image
          src={product.imageUrl}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-gray-900 group-hover:text-indigo-600 transition-colors text-sm sm:text-base line-clamp-1">
          {product.name}
        </h3>
        <p className="text-xs text-gray-500 mt-1 line-clamp-2">{product.description}</p>
        <p className="mt-2 font-bold text-indigo-700 text-sm sm:text-base">${product.price.toFixed(2)}</p>
      </div>
    </Link>
  );
}
