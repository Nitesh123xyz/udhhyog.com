"use client";

import Image from "next/image";
import Link from "next/link";
import { CircleDollarSign, Moon, Search, Star, Sun, User } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";

export default function Header() {
  const { theme, toggleTheme } = useTheme();
  return (
    <header
      className="w-full border-b"
      style={{ borderColor: "var(--border)" }}
    >
      {/* Top Bar */}
      <div style={{ backgroundColor: "var(--primary)", color: "#ffffff" }}>
        <div className="mx-auto flex h-12 max-w-7xl items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <Star size={16} className="fill-yellow-400 text-yellow-400" />
            <p className="text-sm font-medium tracking-wide">
              Udhhyog - Steel Khareedna Simplified
            </p>
          </div>
          <button className="flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-sm transition hover:bg-white/20">
            <CircleDollarSign size={14} />
            <span className="font-medium">INR ₹</span>
          </button>
        </div>
      </div>

      {/* Main Header */}
      <div style={{ backgroundColor: "var(--card)" }}>
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-3 transition hover:opacity-80"
          >
            <Image
              src="/images/logo.png"
              alt="Udhhyog"
              width={40}
              height={40}
              priority
            />
            <span className="text-[2.5rem] text-[#7e0107] font-extrabold capitalize">Udhhyog</span>
          </Link>

          {/* Search */}
          <div className="hidden w-full max-w-2xl md:block">
            <div
              className="flex h-12 items-center rounded-full border-2 px-5 transition-all focus-within:ring-2 focus-within:ring-red-500/20"
              style={{
                borderColor: "var(--border)",
                backgroundColor: "var(--surface)",
              }}
            >
              <input
                type="text"
                placeholder="Flanges, Valves, Elbow, Shovel, Mattock, Nut Bolts, Printers"
                className="flex-1 bg-transparent text-sm outline-none placeholder:text-gray-400"
                style={{ color: "var(--text-primary)" }}
              />

              <button className="rounded-full p-1.5 transition hover:bg-gray-200 dark:hover:bg-gray-700">
                <Search size={20} style={{ color: "var(--icon)" }} />
              </button>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            {/* Dark Mode Toggle */}
            <button
              onClick={toggleTheme}
              className="flex items-center justify-center rounded-full p-2.5 transition hover:bg-gray-100 dark:hover:bg-gray-800"
              style={{ color: "var(--text-primary)" }}
            >
              {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
            </button>

            {/* Sign In */}
            <Link
              href="/login"
              className="flex items-center gap-2.5 rounded-full border-2 px-4 py-2 font-semibold transition hover:bg-gray-50 dark:hover:bg-gray-800"
              style={{
                borderColor: "var(--border)",
                color: "var(--text-primary)",
              }}
            >
              <User size={20} strokeWidth={1.5} />
              <span className="hidden sm:inline">Sign In</span>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
