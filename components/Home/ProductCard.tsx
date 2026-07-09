"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingCart, Heart } from "lucide-react";

interface Props {
  product: {
    id: number;
    name: string;
    image: string;
    price: number;
  };
}

export default function ProductCard({ product }: Props) {
  return (
    <Link href={`/product/${product.id}`}>
      <div 
        className="group overflow-hidden rounded-3xl border p-5 transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 cursor-pointer" 
        style={{ 
          backgroundColor: 'var(--card)', 
          borderColor: 'var(--border)' 
        }}
      >
        <div className="relative overflow-hidden rounded-2xl bg-gray-100">
          <Image
            src={product.image}
            alt={product.name}
            width={250}
            height={180}
            className="h-52 w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          
          {/* Quick Actions Overlay */}
          <div className="absolute inset-0 flex items-center justify-center gap-3 bg-black/40 opacity-0 transition-all duration-300 group-hoveropacity-100 group-hover:opacity-100">
            <button 
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-gray-900 transition-all duration-300 hover:scale-110 hover:bg-red-600 hover:text-white"
              style={{ opacity: 0 }}
              onMouseEnter={(e) => e.currentTarget.style.opacity = '1'}
              onClick={(e) => e.preventDefault()}
            >
              <Heart size={18} />
            </button>
            <button 
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-gray-900 transition-all duration-300 hover:scale-110 hover:bg-red-600 hover:text-white"
              style={{ opacity: 0 }}
              onMouseEnter={(e) => e.currentTarget.style.opacity = '1'}
              onClick={(e) => e.preventDefault()}
            >
              <ShoppingCart size={18} />
            </button>
          </div>
        </div>

        <div className="mt-5">
          <h3 
            className="text-base font-semibold transition-colors duration-300 group-hover:text-red-600" 
            style={{ color: 'var(--text-primary)' }}
          >
            {product.name}
          </h3>

          <div className="mt-4 flex items-center justify-between">
            <p 
              className="text-xl font-bold" 
              style={{ color: 'var(--primary)' }}
            >
              ₹{product.price}
            </p>
            
            <button 
              className="rounded-full px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-lg" 
              style={{ backgroundColor: 'var(--primary)' }}
              onClick={(e) => e.preventDefault()}
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}
