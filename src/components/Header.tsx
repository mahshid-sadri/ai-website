"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

type NavItem = {
  label: string;
  href: string;
};

const GROUP_ITEMS: NavItem[] = [
  { label: "AI Automation", href: "/ai-automation" },
  { label: "Courses", href: "/courses" },
];

const STATIC_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
];

function CenterLink({ href, label }: NavItem) {
  const pathname = usePathname();
  const isActive = pathname === href;
  return (
    <Link
      href={href}
      className={
        "px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 border border-transparent " +
        (isActive
          ? "text-white bg-blue-600/20 border-blue-500/30 shadow-lg shadow-blue-500/20"
          : "text-slate-200 hover:text-white hover:bg-slate-700/50 hover:border-slate-600/50")
      }
    >
      {label}
    </Link>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    // Close mobile menu on route change
    setIsOpen(false);
  }, [pathname]);

  return (
    <header
      className={
        "sticky top-0 z-50 transition-all duration-500 shadow-[0_8px_32px_-12px_rgba(0,0,0,0.4)] " +
        (isScrolled
          ? "bg-[rgba(15,23,42,0.85)] supports-[backdrop-filter]:bg-[rgba(15,23,42,0.75)] backdrop-blur-xl border-b border-slate-600/30"
          : "bg-gradient-to-r from-slate-900/90 via-slate-800/85 to-slate-900/90 backdrop-blur-lg border-b border-slate-700/40")
      }
      style={{
        background: isScrolled 
          ? "linear-gradient(135deg, rgba(15,23,42,0.85) 0%, rgba(30,41,59,0.8) 50%, rgba(51,65,85,0.85) 100%)"
          : "linear-gradient(135deg, rgba(15,23,42,0.9) 0%, rgba(30,41,59,0.85) 25%, rgba(51,65,85,0.8) 50%, rgba(71,85,105,0.85) 75%, rgba(15,23,42,0.9) 100%)"
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative flex h-16 items-center justify-between">
          {/* Left: Logo + Name */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="h-7 w-7 rounded-md bg-gradient-to-br from-blue-400 via-cyan-400 to-blue-600 shadow-lg shadow-blue-500/25" />
            <span className="text-base sm:text-lg font-semibold tracking-tight text-white transition-all duration-300 group-hover:text-blue-300 group-hover:scale-105">
              AI Studio
            </span>
          </Link>

          {/* Center: Nav (absolute centered) */}
          <nav className="pointer-events-none absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 md:flex items-center gap-1">
            <div className="pointer-events-auto flex items-center gap-1">
              <CenterLink label={STATIC_ITEMS[0].label} href={STATIC_ITEMS[0].href} />

                             {/* Blog with hover dropdown */}
               <div className="relative group">
                 <Link
                   href="/blog"
                   className="px-3 py-2 rounded-md text-sm font-medium text-slate-200 transition-colors duration-200 border border-transparent hover:text-white hover:bg-slate-700/50 hover:border-slate-600/50"
                 >
                   Blog
                 </Link>
                <div className="invisible absolute left-1/2 top-full z-50 mt-2 w-56 -translate-x-1/2 rounded-md border border-slate-600/30 bg-slate-800/95 backdrop-blur-xl p-1 shadow-2xl shadow-black/40 opacity-0 transition-all duration-300 group-hover:visible group-hover:opacity-100">
                                     {GROUP_ITEMS.map((item) => (
                     <Link
                       key={item.href}
                       href={item.href}
                       className="block w-full rounded-md px-3 py-2 text-sm font-medium text-slate-200 hover:text-white hover:bg-slate-700/50 transition-colors duration-200"
                     >
                       {item.label}
                     </Link>
                   ))}
                </div>
              </div>

              <CenterLink label={STATIC_ITEMS[1].label} href={STATIC_ITEMS[1].href} />
              <CenterLink label={STATIC_ITEMS[2].label} href={STATIC_ITEMS[2].href} />
            </div>
          </nav>

          {/* Right: CTA */}
          <div className="hidden md:flex items-center">
            <Link
              href="/contact"
              className="group inline-flex items-center justify-center rounded-full px-6 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-blue-500 via-cyan-500 to-blue-600 shadow-[0_10px_30px_-10px_rgba(59,130,246,0.6)] ring-1 ring-blue-400/30 hover:shadow-[0_20px_40px_-15px_rgba(59,130,246,0.8)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 hover:scale-105"
            >
              <span className="mr-2">Get Started</span>
              <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            type="button"
            className="md:hidden inline-flex items-center justify-center rounded-md p-2 text-slate-200 hover:text-white hover:bg-slate-700/50 transition-all duration-200"
            aria-label="Toggle navigation"
            onClick={() => setIsOpen((v) => !v)}
          >
            <svg
              className="h-6 w-6"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {isOpen ? <path d="M18 6L6 18M6 6l12 12" /> : <path d="M3 6h18M3 12h18M3 18h18" />}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden border-t border-slate-600/30 bg-slate-800/95 backdrop-blur-xl">
          <nav className="px-4 py-3 flex flex-col gap-1">
                         {[STATIC_ITEMS[0], { label: "Blog", href: "/blog" }, ...GROUP_ITEMS, STATIC_ITEMS[1], STATIC_ITEMS[2]].map((item) => (
               <Link
                 key={item.href}
                 href={item.href}
                 className="px-3 py-2 rounded-md text-sm font-medium text-slate-200 hover:text-white hover:bg-slate-700/50 transition-colors duration-200"
                 onClick={() => setIsOpen(false)}
               >
                 {item.label}
               </Link>
             ))}
            <Link
              href="/contact"
              className="mt-2 inline-flex items-center justify-center rounded-full px-5 py-2 text-sm font-semibold text-white bg-gradient-to-r from-blue-500 via-cyan-500 to-blue-600 shadow-lg shadow-blue-500/25 ring-1 ring-blue-400/30"
              onClick={() => setIsOpen(false)}
            >
              Get Started
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}


