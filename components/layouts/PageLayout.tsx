import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Navbar from "@/components/Home/Navbar";
import Sidebar from "@/components/Home/Sidebar";

interface PageLayoutProps {
  children: React.ReactNode;
  showSidebar?: boolean;
}

export default function PageLayout({ children, showSidebar = true }: PageLayoutProps) {
  return (
    <>
      <Header />
      <Navbar />
      <main style={{ backgroundColor: "var(--surface)" }}>
        <div className="mx-auto max-w-7xl py-6">
          {showSidebar ? (
            <div className="grid grid-cols-12 gap-5">
              <aside className="col-span-3">
                <Sidebar />
              </aside>
              <section className="col-span-9">{children}</section>
            </div>
          ) : (
            <div className="px-4">{children}</div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
