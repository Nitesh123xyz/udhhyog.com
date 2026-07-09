import Image from "next/image";

export default function SellerBanner() {
  return (
    <section className="mt-12">
      <div 
        className="relative overflow-hidden rounded-3xl shadow-2xl transition-all duration-500 hover:shadow-3xl"
        style={{ border: '1px solid var(--border)' }}
      >
        <div className="absolute inset-0 bg-linear-to-r from-black/50 via-black/30 to-transparent" />
        <Image
          src="/images/seller_banner.png"
          alt="Seller"
          width={1200}
          height={400}
          className="h-auto w-full object-cover transition-transform duration-700 hover:scale-105"
        />
        <div className="absolute inset-0 flex flex-col items-start justify-center px-8 md:px-16">
          <h2 
            className="text-2xl font-bold text-white md:text-4xl"
            style={{ textShadow: "2px 2px 8px rgba(0,0,0,0.5)" }}
          >
            Become a Seller
          </h2>
          <p className="mt-3 text-lg text-gray-100">
            Join thousands of sellers on Udhhyog
          </p>
          <button 
            className="mt-6 rounded-full px-8 py-3 text-sm font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-lg"
            style={{ backgroundColor: 'var(--primary)' }}
          >
            Start Selling
          </button>
        </div>
      </div>
    </section>
  );
}
