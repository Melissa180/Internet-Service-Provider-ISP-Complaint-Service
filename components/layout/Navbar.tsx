"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import LinkButton from "@/components/ui/LinkButton";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/track-status", label: "Track Status" },
  { href: "/contact-support", label: "Contact Support" },
  { href: "/report-history", label: "Report History" },
  { href: "/about", label: "About Us" },
  { href: "/survey", label: "Survey" },
];

const mobileLinks = [{ href: "/file-complaint", label: "File Complaint" }, ...navLinks];

function linkClasses(active: boolean) {
  return `px-3 py-2 rounded-none text-sm font-semibold transition-colors ${
    active ? "bg-orange-500 text-white" : "text-gray-300 hover:bg-white/10 hover:text-white"
  }`;
}

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-4 inset-x-0 z-50 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto rounded-none border border-white/10 bg-transparent backdrop-blur-md ">
        <div className="flex items-center justify-between gap-4 px-3 sm:px-4 h-16">
          <Link href="/" className="flex items-center gap-2 shrink-0" onClick={() => setOpen(false)}>
            <Image src="/logo.png" alt="Orange Liberia" width={36} height={36} className="h-9 w-9 rounded-none" priority />
            <span className="hidden sm:inline text-white font-bold text-lg">Orange Liberia</span>
          </Link>

          <nav className="hidden lg:flex flex-1 items-center justify-center gap-1">
            {navLinks.map(({ href, label }) => (
              <Link key={href} href={href} className={linkClasses(pathname === href)}>
                {label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <LinkButton href="/file-complaint" shape="pill" size="sm" className="hidden sm:inline-flex rounded-none">
              File Complaint
            </LinkButton>

            <button
              type="button"
              className="lg:hidden p-2 rounded-xl text-gray-300 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
              aria-label="Toggle menu"
              aria-expanded={open}
              onClick={() => setOpen((prev) => !prev)}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                {open ? (
                  <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
                ) : (
                  <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {open && (
        <nav className="lg:hidden max-w-6xl mx-auto mt-2 rounded-2xl border border-white/10 bg-gray-900/95 backdrop-blur-md shadow-lg shadow-black/40 px-3 py-3 flex flex-col gap-1">
          {mobileLinks.map(({ href, label }) => (
            <Link key={href} href={href} className={linkClasses(pathname === href)} onClick={() => setOpen(false)}>
              {label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
