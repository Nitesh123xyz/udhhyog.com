import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin } from "lucide-react";

const categoryLinks = [
  { label: "Pipe fittings", href: "/category/pipe-fittings" },
  { label: "Valves", href: "/category/valves" },
  { label: "Nut, bolts & fasteners", href: "/category/nut-bolts-fasteners" },
  { label: "Pipe", href: "/category/pipe" },
  { label: "Electrical goods", href: "/category/electrical-goods" },
];

const companyLinks = [
  { label: "About Us", href: "/about-us" },
  { label: "Contact Us", href: "/contact-us" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
];

const accountLinks = [
  { label: "Orders", href: "/account/orders" },
  { label: "Addresses", href: "/account/addresses" },
  { label: "Personal Info", href: "/account/personal-info" },
];

export default function Footer() {
  return (
    <footer className="border-t" style={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)' }}>
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 py-12 md:grid-cols-4">
        {/* Logo */}
        <div>
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/images/logo.png"
              alt="Udhhyog"
              width={45}
              height={45}
              priority
            />
            <h2 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>Udhhyog</h2>
          </Link>

          <p className="mt-4 text-sm" style={{ color: 'var(--text-secondary)' }}>
            One stop solution for all industrial products.
          </p>

          <div className="mt-6 space-y-3 text-sm" style={{ color: 'var(--text-secondary)' }}>
            <div className="flex gap-2">
              <MapPin size={18} style={{ color: 'var(--primary)' }} />
              <span>
                Hauz Qazi, New Delhi,
                <br />
                Delhi 110006
              </span>
            </div>

            <div className="flex gap-2">
              <Mail size={18} style={{ color: 'var(--primary)' }} />
              <span>support@udhhyog.com</span>
            </div>
          </div>
        </div>

        {/* Category */}
        <div>
          <h3 className="mb-4 font-semibold" style={{ color: 'var(--text-primary)' }}>Category</h3>

          <ul className="space-y-2">
            {categoryLinks.map((item) => (
              <li key={item.href}>
                <Link 
                  href={item.href} 
                  style={{ color: 'var(--text-secondary)' }}
                  className="hover:underline"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Company */}
        <div>
          <h3 className="mb-4 font-semibold" style={{ color: 'var(--text-primary)' }}>Company</h3>

          <ul className="space-y-2">
            {companyLinks.map((item) => (
              <li key={item.href}>
                <Link 
                  href={item.href} 
                  style={{ color: 'var(--text-secondary)' }}
                  className="hover:underline"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Account */}
        <div>
          <h3 className="mb-4 font-semibold" style={{ color: 'var(--text-primary)' }}>My Account</h3>

          <ul className="space-y-2">
            {accountLinks.map((item) => (
              <li key={item.href}>
                <Link 
                  href={item.href} 
                  style={{ color: 'var(--text-secondary)' }}
                  className="hover:underline"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="py-4 text-center text-sm" style={{ backgroundColor: 'var(--primary)', color: '#ffffff' }}>
        © {new Date().getFullYear()} Udhhyog. All Rights Reserved.
      </div>
    </footer>
  );
}
