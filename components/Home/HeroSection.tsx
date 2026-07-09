import Image from "next/image";
import { ArrowRight } from "lucide-react";

const categories = [
  {
    id: 1,
    title: "Jamco",
    description: "Premium industrial tools",
    image: "/images/jamco.png",
  },
  {
    id: 2,
    title: "Pipe Fittings",
    description: "Quality pipe solutions",
    image: "/images/pipe_fittings.png",
  },
  {
    id: 3,
    title: "Power Tools",
    description: "High-performance tools",
    image: "/images/power_tools.png",
  },
];

export default function HeroSection() {
  return (
    <section className="space-y-8">
      <div
        className="relative overflow-hidden rounded-3xl shadow-2xl"
        style={{ backgroundColor: "var(--card)" }}
      >
        <div className="absolute inset-0 bg-linear-to-r from-black/40 via-black/20 to-transparent" />
        <Image
          src="/images/hero-banner.png"
          alt="Banner"
          width={1200}
          height={450}
          className="h-auto w-full object-cover"
          priority
        />
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {categories.map((item) => (
          <div
            key={item.id}
            className="group overflow-hidden rounded-3xl shadow-lg transition-all duration-500 hover:shadow-2xl hover:-translate-y-2"
            style={{
              backgroundColor: "var(--card)",
              border: "1px solid var(--border)",
            }}
          >
            <div className="relative flex flex-col items-center justify-center p-8">
              <div className="relative h-40 w-full">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-contain transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              <div className="mt-6 text-center">
                <h3
                  className="text-xl font-bold transition-colors duration-300 group-hover:text-red-600"
                  style={{ color: "var(--text-primary)" }}
                >
                  {item.title}
                </h3>
                <p
                  className="mt-2 text-sm"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {item.description}
                </p>
              </div>
            </div>

            <div className="p-5 pt-0">
              <button
                className="group flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-lg"
                style={{ backgroundColor: "var(--primary)" }}
              >
                Shop Now
                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
