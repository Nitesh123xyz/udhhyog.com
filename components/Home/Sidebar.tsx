import Image from "next/image";
import { Truck, Clock, CreditCard, HeadphonesIcon, Package, ChevronRight } from "lucide-react";

const products = [
  {
    id: 1,
    name: "DRP GI Elbow",
    price: 450,
    image:
      "https://d91ztqmtx7u1k.cloudfront.net/ClientContent/Images/ExtraLarge/dummy-plug-20260131164112559.webp",
  },
  {
    id: 2,
    name: "MS Long Bend",
    price: 320,
    image:
      "https://d91ztqmtx7u1k.cloudfront.net/ClientContent/Images/ExtraLarge/dummy-plug-20260131164112559.webp",
  },
  {
    id: 3,
    name: "GI Reducing Socket",
    price: 220,
    image:
      "https://d91ztqmtx7u1k.cloudfront.net/ClientContent/Images/ExtraLarge/dummy-plug-20260131164112559.webp",
  },
];

const features = [
  { icon: Package, label: "1500+ Products" },
  { icon: Truck, label: "Fast Delivery" },
  { icon: CreditCard, label: "Transport Credit" },
  { icon: HeadphonesIcon, label: "24x7 Support" },
];

const categories = [
  "Pipe Fittings",
  "Valves",
  "Nut Bolts",
  "Electrical Goods",
  "Power Tools",
  "Welding",
];

export default function Sidebar() {
  return (
    <aside className="space-y-6 sticky top-20">
      {/* Regular Products */}
      <div
        className="rounded-2xl p-5 shadow-lg transition-all duration-300 hover:shadow-xl"
        style={{ 
          backgroundColor: "var(--card)",
          border: "1px solid var(--border)"
        }}
      >
        <h2
          className="mb-5 text-lg font-bold"
          style={{ color: "var(--text-primary)" }}
        >
          Regular Products
        </h2>

        <div className="space-y-4">
          {products.map((product) => (
            <div 
              key={product.id} 
              className="flex gap-4 rounded-xl p-3 transition-all duration-300 hover:bg-gray-50 dark:hover:bg-gray-800/50"
            >
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="flex min-w-0 flex-1 flex-col justify-center">
                <h3
                  className="truncate text-sm font-semibold"
                  style={{ color: "var(--text-primary)" }}
                >
                  {product.name}
                </h3>

                <p
                  className="mt-1 text-sm font-bold"
                  style={{ color: "var(--primary)" }}
                >
                  ₹{product.price}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Testimonial */}
      <div
        className="rounded-2xl p-5 shadow-lg transition-all duration-300 hover:shadow-xl"
        style={{ 
          backgroundColor: "var(--card)",
          border: "1px solid var(--border)"
        }}
      >
        <h2
          className="mb-5 text-lg font-bold"
          style={{ color: "var(--text-primary)" }}
        >
          Customer Testimonial
        </h2>

        <div className="text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full text-2xl font-bold"
            style={{ 
              backgroundColor: "var(--primary)",
              color: "#ffffff"
            }}
          >
            AS
          </div>

          <h3
            className="font-semibold"
            style={{ color: "var(--text-primary)" }}
          >
            Amit Sharma
          </h3>

          <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
            Director
          </p>

          <p
            className="mt-4 text-sm leading-relaxed"
            style={{ color: "var(--text-secondary)" }}
          >
            "Very reliable industrial supplier with excellent service."
          </p>
        </div>
      </div>

      {/* Why Choose */}
      <div
        className="rounded-2xl p-5 shadow-lg transition-all duration-300 hover:shadow-xl"
        style={{ 
          backgroundColor: "var(--card)",
          border: "1px solid var(--border)"
        }}
      >
        <h2
          className="mb-5 text-lg font-bold"
          style={{ color: "var(--text-primary)" }}
        >
          Why Choose Us
        </h2>

        <ul className="space-y-4">
          {features.map((item) => (
            <li
              key={item.label}
              className="flex items-center gap-3 text-sm font-medium transition-all duration-300 hover:translate-x-1"
              style={{ color: "var(--text-primary)" }}
            >
              <div 
                className="flex h-9 w-9 items-center justify-center rounded-lg"
                style={{ backgroundColor: "var(--primary)" }}
              >
                <item.icon size={18} className="text-white" />
              </div>
              {item.label}
            </li>
          ))}
        </ul>
      </div>

      {/* Categories */}
      <div
        className="rounded-2xl p-5 shadow-lg transition-all duration-300 hover:shadow-xl"
        style={{ 
          backgroundColor: "var(--card)",
          border: "1px solid var(--border)"
        }}
      >
        <h2
          className="mb-5 text-lg font-bold"
          style={{ color: "var(--text-primary)" }}
        >
          Product Categories
        </h2>

        <ul className="space-y-2">
          {categories.map((item) => (
            <li
              key={item}
              className="group flex cursor-pointer items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-300 hover:bg-gray-50 dark:hover:bg-gray-800/50"
              style={{ color: "var(--text-secondary)" }}
            >
              <span className="group-hover:transition-all group-hover:translate-x-1">{item}</span>
              <ChevronRight size={16} className="opacity-0 transition-opacity group-hover:opacity-100" style={{ color: "var(--primary)" }} />
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
