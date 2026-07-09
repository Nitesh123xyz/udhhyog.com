import Image from "next/image";
import Link from "next/link";
import { Star, SlidersHorizontal } from "lucide-react";

const products = Array.from({ length: 12 }, (_, i) => ({
  id: i + 1,
  name: "MS Blind Flange 150 NB",
  image: "/images/product.png", // public/images/product.png
  price: 520 + i * 20,
  oldPrice: 650 + i * 20,
  rating: 4,
  discount: "20% OFF",
}));

export default function ProductList() {
  return (
    <main className="min-h-screen bg-gray-100">
      <div className="mx-auto max-w-7xl px-4">
        {/* Breadcrumb */}
        <div className="mb-4 text-sm text-gray-500">
          Home / Products / Pipe Fittings
        </div>

        {/* Heading */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Pipe Fittings</h1>

            <p className="mt-1 text-gray-500">Showing 1-12 of 256 Products</p>
          </div>

          <div className="flex items-center gap-3">
            <SlidersHorizontal size={18} />

            <select className="rounded-md border bg-white px-4 py-2 text-sm outline-none">
              <option>Popularity</option>
              <option>Newest</option>
              <option>Price Low → High</option>
              <option>Price High → Low</option>
              <option>Best Rating</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-6">
          {/* Sidebar */}
          <aside className="col-span-3 space-y-6 rounded-lg bg-white p-5 shadow-sm">
            <div>
              <h3 className="mb-3 font-semibold">Category</h3>

              {[
                "Pipe",
                "Pipe Fittings",
                "Valves",
                "Fasteners",
                "Electrical Goods",
              ].map((item) => (
                <label
                  key={item}
                  className="mb-2 flex cursor-pointer items-center gap-2"
                >
                  <input type="checkbox" />
                  <span>{item}</span>
                </label>
              ))}
            </div>

            <hr />

            <div>
              <h3 className="mb-3 font-semibold">Brand</h3>

              {["Unik", "VS", "JPC", "Sant", "Zoloto"].map((item) => (
                <label key={item} className="mb-2 flex items-center gap-2">
                  <input type="checkbox" />
                  <span>{item}</span>
                </label>
              ))}
            </div>

            <hr />

            <div>
              <h3 className="mb-3 font-semibold">Price</h3>

              <input type="range" className="w-full" />

              <div className="mt-2 flex justify-between text-sm">
                <span>₹0</span>
                <span>₹5000</span>
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <section className="col-span-9">
            <div className="grid grid-cols-2 gap-5 lg:grid-cols-3">
              {products.map((product) => (
                <article
                  key={product.id}
                  className="overflow-hidden rounded-lg border bg-white transition hover:shadow-lg"
                >
                  <div className="relative">
                    <span className="absolute right-3 top-3 rounded bg-red-600 px-2 py-1 text-xs text-white">
                      {product.discount}
                    </span>

                    <Link href={`/products/${product.id}`}>
                      <div className="flex h-52 items-center justify-center p-5">
                        <Image
                          src={product.image}
                          alt={product.name}
                          width={180}
                          height={180}
                          className="object-contain"
                        />
                      </div>
                    </Link>
                  </div>

                  <div className="border-t p-4">
                    <h2 className="line-clamp-2 text-sm font-medium">
                      {product.name}
                    </h2>

                    <div className="mt-2 flex">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          size={14}
                          className={
                            star <= product.rating
                              ? "fill-yellow-400 text-yellow-400"
                              : "text-gray-300"
                          }
                        />
                      ))}
                    </div>

                    <div className="mt-3 flex items-center gap-2">
                      <span className="text-lg font-bold text-[#9d1418]">
                        ₹{product.price}
                      </span>

                      <span className="text-sm text-gray-400 line-through">
                        ₹{product.oldPrice}
                      </span>
                    </div>

                    <button className="mt-4 w-full rounded bg-[#9d1418] py-2 text-white transition hover:bg-red-800">
                      Add to Quote
                    </button>
                  </div>
                </article>
              ))}
            </div>

            {/* Pagination */}

            <div className="mt-10 flex justify-center gap-2">
              {[1, 2, 3, 4, 5].map((page) => (
                <button
                  key={page}
                  className={`h-10 w-10 rounded border ${
                    page === 1 ? "bg-[#9d1418] text-white" : "bg-white"
                  }`}
                >
                  {page}
                </button>
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
