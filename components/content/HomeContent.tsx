import BrandDiscount from "@/components/Home/BrandDiscount";
import HeroSection from "@/components/Home/HeroSection";
import ProductSection from "@/components/Home/ProductSection";
import SellerBanner from "@/components/Home/SellerBanner";

export default function HomeContent() {
  return (
    <div className="space-y-8">
      <HeroSection />
      <BrandDiscount />
      <ProductSection title="Featured Products" />
      <ProductSection title="Best Sellers" />
      <ProductSection title="Most Sold Products" />
      <SellerBanner />
      <ProductSection title="Most Inquired Products" />
    </div>
  );
}
