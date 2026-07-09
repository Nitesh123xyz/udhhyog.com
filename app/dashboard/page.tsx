import BrandDiscount from "@/components/Home/BrandDiscount";
import HeroSection from "@/components/Home/HeroSection";
import ProductSection from "@/components/Home/ProductSection";
import SellerBanner from "@/components/Home/SellerBanner";
import Sidebar from "@/components/Home/Sidebar";

export default function Dashboard() {
  return (
    <main style={{ backgroundColor: "var(--surface)" }}>
      <div className="mx-auto max-w-7xl py-6">
        <div className="grid grid-cols-12 gap-5">
          <aside className="col-span-3">
            <Sidebar />
          </aside>

          <section className="col-span-9">
            <HeroSection />

            <BrandDiscount />

            <ProductSection title="Featured Products" />

            <ProductSection title="Best Sellers" />

            <ProductSection title="Most Sold Products" />

            <SellerBanner />

            <ProductSection title="Most Inquired Products" />
          </section>
        </div>
      </div>
    </main>
  );
}
