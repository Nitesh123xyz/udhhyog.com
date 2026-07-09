import Image from "next/image";

const categories = [
  {
    id: 1,
    title: "Jamco",
    image: "/images/jamco.png",
  },
  {
    id: 2,
    title: "Pipe Fittings",
    image: "/images/category-2.jpg",
  },
  {
    id: 3,
    title: "Power Tools",
    image: "/images/category-3.jpg",
  },
];

export default function CategoryBanner() {
  return (
    <section className="mt-6">
      <div className="grid grid-cols-3 gap-5">
        {categories.map((item) => (
          <div
            key={item.id}
            className="group overflow-hidden rounded shadow hover:shadow-lg transition"
            style={{ backgroundColor: 'var(--card)' }}
          >
            <Image
              src={item.image}
              alt={item.title}
              width={400}
              height={250}
              className="h-56 w-full object-cover transition duration-300 group-hover:scale-105"
            />

            <div className="flex items-center justify-between p-4">
              <h2 className="text-xl font-semibold" style={{ color: 'var(--text-primary)' }}>{item.title}</h2>

              <button
                className="rounded px-4 py-2 text-sm text-white transition hover:opacity-90"
                style={{ backgroundColor: 'var(--primary)' }}
              >
                Shop Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
