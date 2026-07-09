import Link from "next/link";
import ProductCard from "./ProductCard";
import { ArrowRight } from "lucide-react";

const products = [
  {
    id: 1,
    name: "DRP GI Elbow",
    price: 450,
    image:
      "https://www.finolexpipes.com/site/assets/files/1854/swr-pipes-with-integrated-rings-finolex-2.jpg",
  },
  {
    id: 2,
    name: "MS Long Bend",
    price: 320,
    image:
      "https://www.finolexpipes.com/site/assets/files/1854/swr-pipes-with-integrated-rings-finolex-2.jpg",
  },
  {
    id: 3,
    name: "GI Reducing Socket",
    price: 220,
    image:
      "https://www.finolexpipes.com/site/assets/files/1854/swr-pipes-with-integrated-rings-finolex-2.jpg",
  },
  {
    id: 4,
    name: "GI Reducing Socket",
    price: 250,
    image:
      "https://www.finolexpipes.com/site/assets/files/1854/swr-pipes-with-integrated-rings-finolex-2.jpg",
  },
];

export default function ProductSection({ title }: { title: string }) {
  return (
    <section className="mt-12">
      <div className="mb-8 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div
            className="h-10 w-1.5 rounded-full"
            style={{ backgroundColor: "var(--primary)" }}
          />
          <h2
            className="text-2xl font-bold"
            style={{ color: "var(--text-primary)" }}
          >
            {title}
          </h2>
        </div>
        <Link
          href="/products"
          className="flex items-center gap-2 text-sm font-medium transition-colors duration-300 hover:text-red-600"
          style={{ color: "var(--primary)" }}
        >
          View All
          <ArrowRight size={16} />
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {products.map((product: any) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
