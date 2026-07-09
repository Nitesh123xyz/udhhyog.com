"use client";

import {
  ShoppingCart,
  Heart,
  Share2,
  Truck,
  Shield,
  RotateCcw,
} from "lucide-react";
import { useState } from "react";
import ImageMagnify from "../ImageMagnify";

interface ProductDetailProps {
  productId: string;
}

export default function ProductDetail({ productId }: ProductDetailProps) {
  const [quantity, setQuantity] = useState(1);

  // Mock product data - in real app, fetch by productId
  const product = {
    id: productId,
    name: "DRP GI Elbow",
    price: 450,
    description:
      "High-quality GI elbow for industrial applications. Made from premium galvanized iron, this elbow fitting ensures durability and corrosion resistance. Perfect for plumbing and industrial piping systems.",
    images: [
      "https://www.finolexpipes.com/site/assets/files/1854/swr-pipes-with-integrated-rings-finolex-2.jpg",
      "https://www.finolexpipes.com/site/assets/files/1854/swr-pipes-with-integrated-rings-finolex-2.jpg",
      "https://www.finolexpipes.com/site/assets/files/1854/swr-pipes-with-integrated-rings-finolex-2.jpg",
    ],
    specifications: [
      { label: "Material", value: "Galvanized Iron" },
      { label: "Size", value: "1 inch" },
      { label: "Type", value: "Elbow" },
      { label: "Finish", value: "Galvanized" },
    ],
    features: [
      {
        icon: Truck,
        label: "Fast Delivery",
        description: "Get it delivered in 2-3 business days",
      },
      {
        icon: Shield,
        label: "Quality Assured",
        description: "100% genuine products",
      },
      {
        icon: RotateCcw,
        label: "Easy Returns",
        description: "7-day return policy",
      },
    ],
  };

  return (
    <div className="space-y-4">
      {/* Breadcrumb */}
      <div
        className="flex items-center gap-2 text-sm"
        style={{ color: "var(--text-secondary)" }}
      >
        <span className="cursor-pointer hover:underline">Home</span>
        <span>/</span>
        <span className="cursor-pointer hover:underline">Products</span>
        <span>/</span>
        <span style={{ color: "var(--text-primary)" }}>{product.name}</span>
      </div>

      {/* Product Details */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <ImageMagnify images={product.images} alt={product.name} />
        {/* Images */}

        <div className="space-y-6">
          <div>
            <h1
              className="text-3xl font-bold"
              style={{ color: "var(--text-primary)" }}
            >
              {product.name}
            </h1>
            <p
              className="mt-2 text-lg"
              style={{ color: "var(--text-secondary)" }}
            >
              {product.description}
            </p>
          </div>

          <div className="flex items-baseline gap-3">
            <span
              className="text-4xl font-bold"
              style={{ color: "var(--primary)" }}
            >
              ₹{product.price}
            </span>
            <span
              className="text-lg line-through"
              style={{ color: "var(--text-secondary)" }}
            >
              ₹{Math.round(product.price * 1.2)}
            </span>
            <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-700">
              20% OFF
            </span>
          </div>

          {/* Quantity */}
          <div className="flex items-center gap-4">
            <span
              className="font-semibold"
              style={{ color: "var(--text-primary)" }}
            >
              Quantity:
            </span>
            <div
              className="flex items-center rounded-lg border"
              style={{ borderColor: "var(--border)" }}
            >
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-4 py-2 text-xl font-semibold transition hover:bg-gray-100 dark:hover:bg-gray-800"
                style={{ color: "var(--text-primary)" }}
              >
                -
              </button>
              <span
                className="px-4 py-2 font-semibold"
                style={{ color: "var(--text-primary)" }}
              >
                {quantity}
              </span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="px-4 py-2 text-xl font-semibold transition hover:bg-gray-100 dark:hover:bg-gray-800"
                style={{ color: "var(--text-primary)" }}
              >
                +
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4">
            <button
              className="flex flex-1 items-center justify-center gap-2 rounded-full px-8 py-4 text-lg font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-lg"
              style={{ backgroundColor: "var(--primary)" }}
            >
              <ShoppingCart size={22} />
              Add to Cart
            </button>
            <button
              className="flex h-14 w-14 items-center justify-center rounded-full border-2 transition-all duration-300 hover:scale-110 hover:bg-red-50"
              style={{ borderColor: "var(--border)" }}
            >
              <Heart size={24} style={{ color: "var(--text-primary)" }} />
            </button>
            <button
              className="flex h-14 w-14 items-center justify-center rounded-full border-2 transition-all duration-300 hover:scale-110"
              style={{ borderColor: "var(--border)" }}
            >
              <Share2 size={24} style={{ color: "var(--text-primary)" }} />
            </button>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {product.features.map((feature, index) => (
              <div
                key={index}
                className="flex flex-col items-center rounded-xl border p-4 text-center"
                style={{ borderColor: "var(--border)" }}
              >
                <feature.icon size={28} style={{ color: "var(--primary)" }} />
                <span
                  className="mt-2 font-semibold"
                  style={{ color: "var(--text-primary)" }}
                >
                  {feature.label}
                </span>
                <span
                  className="mt-1 text-sm"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {feature.description}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Specifications */}
      <div
        className="rounded-2xl border p-6"
        style={{ borderColor: "var(--border)", backgroundColor: "var(--card)" }}
      >
        <h2
          className="mb-4 text-xl font-bold"
          style={{ color: "var(--text-primary)" }}
        >
          Specifications
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {product.specifications.map((spec, index) => (
            <div
              key={index}
              className="flex justify-between rounded-lg border p-4"
              style={{ borderColor: "var(--border)" }}
            >
              <span
                className="font-medium"
                style={{ color: "var(--text-secondary)" }}
              >
                {spec.label}
              </span>
              <span
                className="font-semibold"
                style={{ color: "var(--text-primary)" }}
              >
                {spec.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
