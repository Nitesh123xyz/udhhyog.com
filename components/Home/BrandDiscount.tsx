import Image from "next/image";
import { ArrowRight, Tag } from "lucide-react";

const brands = [
  {
    id: 1,
    name: "VS Valves",
    discount: "62% OFF",
    image: "/images/brand-1.png",
  },
  {
    id: 2,
    name: "JPC",
    discount: "35% OFF",
    image: "/images/brand-2.png",
  },
  {
    id: 3,
    name: "SANT",
    discount: "42% OFF",
    image: "/images/brand-3.png",
  },
  {
    id: 4,
    name: "Zoloto",
    discount: "47% OFF",
    image: "/images/brand-4.png",
  },
  {
    id: 5,
    name: "UNIK",
    discount: "50% OFF",
    image: "/images/brand-5.png",
  },
  {
    id: 6,
    name: "Unbrako",
    discount: "64% OFF",
    image: "/images/brand-6.png",
  },
];

export default function BrandDiscount() {
  return (
    <section 
      className="mt-8 rounded-3xl p-6 shadow-lg transition-all duration-300 hover:shadow-xl" 
      style={{ 
        backgroundColor: 'var(--card)',
        border: '1px solid var(--border)'
      }}
    >
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div 
            className="flex h-10 w-10 items-center justify-center rounded-xl"
            style={{ backgroundColor: 'var(--primary)' }}
          >
            <Tag size={20} className="text-white" />
          </div>
          <h2 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>
            Extraordinary Discounts
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
        {brands.map((brand) => (
          <div
            key={brand.id}
            className="group flex flex-col items-center rounded-2xl border p-4 text-center transition-all duration-300 hover:scale-105 hover:shadow-lg"
            style={{ 
              borderColor: 'var(--border)',
              backgroundColor: 'var(--surface)'
            }}
          >
            <div className="relative h-16 w-16">
              <Image 
                src={brand.image} 
                alt={brand.name} 
                fill
                className="object-contain transition-transform duration-300 group-hover:scale-110"
              />
            </div>

            <div className="mt-3 w-full">
              <h3 
                className="text-lg font-bold transition-colors duration-300 group-hover:text-red-600" 
                style={{ color: 'var(--primary)' }}
              >
                {brand.discount}
              </h3>

              <p 
                className="mt-1 text-sm font-medium" 
                style={{ color: 'var(--text-secondary)' }}
              >
                {brand.name}
              </p>

              <button 
                className="mt-3 flex items-center justify-center gap-1 text-xs font-semibold transition-all duration-300 group-hover:translate-x-1"
                style={{ color: 'var(--primary)' }}
              >
                Shop Now
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
