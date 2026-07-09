"use client";

import Link from "next/link";
import { ChevronDown, ChevronRight, House } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";

const menu = [
  {
    title: "PIPE",
    href: "/pipe",
  },
  {
    title: "PIPE FITTINGS",
    href: "/pipe-fittings",
    children: [
      {
        title: "Flanges",
        children: [
          "MS Flange",
          "GI Flange",
          "SS 304 Flange",
          "SS 316 Flange",
          "MS Blind Flange",
          "GI Blind Flange",
          "SS Blind Flange",
        ],
      },
      {
        title: "Bends",
      },
      {
        title: "Reducers",
      },
      {
        title: "Socket",
      },
      {
        title: "Nipple",
      },
      {
        title: "Union",
      },
      {
        title: "Tee",
      },
      {
        title: "Cross",
      },
      {
        title: "Expansion Joint",
      },
      {
        title: "Puddle Flange",
      },
    ],
  },
  {
    title: "VALVES",
    href: "/valves",
  },
  {
    title: "NUT BOLTS & FASTENERS",
    href: "/fasteners",
  },
  {
    title: "ELECTRICALS GOODS",
    href: "/electricals",
  },
  {
    title: "NEW INQUIRY",
    href: "/inquiry",
  },
  {
    title: "TRACK YOUR ORDER",
    href: "/track-order",
  },
];

export default function Navbar() {
  const { theme } = useTheme();

  return (
    <nav className="border-y sticky top-0 z-50" style={{ backgroundColor: theme === "dark" ? "var(--card)" : "white", borderColor: "var(--border)" }}>
      <div className="mx-auto flex h-14 max-w-7xl justify-center items-center">
        {/* <Link
          href="/"
          className="mr-3 flex h-10 w-10 items-center justify-center rounded-full text-white"
          style={{ backgroundColor: "var(--primary)" }}
        >
          <House size={18} />
        </Link> */}

        <ul className="flex h-full items-center">
          {menu.map((item) => (
            <li key={item.title} className="group relative h-full">
              <Link
                href={item.href}
                className="flex h-full items-center gap-1 px-5 text-sm font-semibold"
                style={{ color: "var(--text-primary)" }}
                onMouseEnter={(e) => e.currentTarget.style.color = "var(--primary)"}
                onMouseLeave={(e) => e.currentTarget.style.color = "var(--text-primary)"}
              >
                {item.title}

                {item.children && <ChevronDown size={15} />}
              </Link>

              {item.children && (
                <div className="invisible absolute left-0 top-full z-50 flex opacity-0 transition-all group-hover:visible group-hover:opacity-100">
                  <div className="w-64 px-3 rounded-lg shadow-xl" style={{ backgroundColor: theme === "dark" ? "var(--card)" : "white" }}>
                    {item.children.map((child) => (
                      <div
                        key={child.title}
                        className="group/item relative border-b last:border-b-0"
                        style={{ borderColor: "var(--border)" }}
                      >
                        <button className="flex w-full items-center justify-between px-5 py-4 text-left hover:bg-gray-50" style={{ color: "var(--text-primary)" }}>
                          {child.title}

                          {child.children && <ChevronRight size={15} />}
                        </button>

                        {child.children && (
                          <div className="invisible px-3 absolute left-full top-0 w-64 rounded-lg opacity-0 shadow-xl transition-all group-hover/item:visible group-hover/item:opacity-100" style={{ backgroundColor: theme === "dark" ? "var(--card)" : "white" }}>
                            {child.children.map((sub) => (
                              <Link
                                key={sub}
                                href="/"
                                className="block border-b px-5 py-4 hover:bg-gray-50 last:border-b-0"
                                style={{ borderColor: "var(--border)", color: "var(--text-primary)" }}
                              >
                                {sub}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
