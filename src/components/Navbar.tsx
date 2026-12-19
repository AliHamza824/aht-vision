'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useRef, useEffect } from 'react';
import { ChevronDown, Menu, X, ArrowUpRight, Film, Code2, TrendingUp } from 'lucide-react';
import { NAV_DIVISIONS } from '@/lib/site';

const DIVISION_ICONS = {
  'ai-cinema': Film,
  'web-tech': Code2,
  'growth-ads': TrendingUp,
} as const;

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  if (pathname.startsWith('/admin')) return null;

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#050507]/90 backdrop-blur-xl border-b border-white/10 shadow-[0_10px_40px_rgba(0,0,0,0.45)]'
          : 'bg-[#050507]/70 backdrop-blur-md border-b border-white/5'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="max-w-7xl mx-auto px-5 sm:px-6 h-18 flex items-center justify-between gap-4"
      >
        {/* Brand */}
        <Link href="/" className="flex items-center gap-2.5 group shrink-0">
          <span className="w-10 h-10 rounded-xl bg-gradient-to-tr from-rose-600 via-violet-600 to-cyan-500 flex items-center justify-center font-black text-white text-sm tracking-tight shadow-lg shadow-rose-900/30 group-hover:scale-105 transition-transform">
            AT
          </span>
          <span className="font-display text-lg sm:text-xl font-black tracking-tight text-white">
            AHT <span className="text-cyan-400">VISION</span>
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-7 text-xs font-semibold uppercase tracking-widest">
          <Link
            href="/"
            className={`transition-colors ${
              pathname === '/' ? 'text-white' : 'text-zinc-300 hover:text-cyan-400'
            }`}
          >
            Home
          </Link>

          {/* Services Mega Dropdown */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              aria-expanded={servicesOpen}
              aria-haspopup="menu"
              onClick={() => setServicesOpen((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 uppercase tracking-widest transition-colors py-2 ${
                isActive('/services') ? 'text-white' : 'text-zinc-300 hover:text-cyan-400'
              }`}
            >
              Services
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  servicesOpen ? 'rotate-180 text-cyan-400' : ''
                }`}
              />
            </button>

            {servicesOpen && (
              <div
                role="menu"
                className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[720px] max-w-[92vw]"
              >
                <div className="rounded-2xl bg-[#0c0c12]/98 backdrop-blur-2xl border border-white/10 shadow-2xl p-6 grid grid-cols-3 gap-6">
                  {NAV_DIVISIONS.map((div) => {
                    const Icon = DIVISION_ICONS[div.id as keyof typeof DIVISION_ICONS];
                    return (
                      <div key={div.id} className="space-y-3">
                        <div className="flex items-center gap-2 pb-2 border-b border-white/10">
                          <Icon className={`w-4 h-4 ${div.accentClass}`} aria-hidden="true" />
                          <span className="text-[11px] font-bold tracking-wider uppercase text-white">
                            {div.label}
                          </span>
                        </div>
                        <ul className="space-y-1.5">
                          {div.items.map((item) => (
                            <li key={item.href}>
                              <Link
                                href={item.href}
                                role="menuitem"
                                className="block rounded-lg p-2 -mx-2 hover:bg-white/5 transition-colors group"
                              >
                                <div className="text-xs font-bold text-zinc-100 normal-case tracking-normal group-hover:text-cyan-300 transition-colors">
                                  {item.title}
                                </div>
                                <div className="text-[11px] font-normal text-zinc-400 normal-case tracking-normal leading-snug mt-0.5">
                                  {item.desc}
                                </div>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    );
                  })}
                  <div className="col-span-3 pt-3 border-t border-white/10 flex items-center justify-between">
                    <span className="text-xs font-normal text-zinc-400 normal-case tracking-normal">
                      Full-stack creative, engineering & paid growth under one roof.
                    </span>
                    <Link
                      href="/services"
                      className="inline-flex items-center gap-1 text-xs font-bold text-cyan-400 hover:text-white normal-case tracking-normal transition-colors"
                    >
                      View all 8 services
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>

          <Link
            href="/portfolio"
            className={`transition-colors ${
              isActive('/portfolio') ? 'text-white' : 'text-zinc-300 hover:text-cyan-400'
            }`}
          >
            Portfolio
          </Link>
          <Link
            href="/blog"
            className={`transition-colors ${
              isActive('/blog') ? 'text-white' : 'text-zinc-300 hover:text-cyan-400'
            }`}
          >
            Blog
          </Link>
          <Link
            href="/about"
            className={`transition-colors ${
              isActive('/about') ? 'text-white' : 'text-zinc-300 hover:text-cyan-400'
            }`}
          >
            About
          </Link>
          <Link
            href="/contact"
            className={`transition-colors ${
              isActive('/contact') ? 'text-white' : 'text-zinc-300 hover:text-cyan-400'
            }`}
          >
            Contact
          </Link>
        </div>

        {/* Right CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-rose-600 via-violet-600 to-cyan-600 px-5 py-2.5 text-[11px] font-bold uppercase tracking-widest text-white shadow-lg shadow-rose-900/25 hover:brightness-110 transition"
          >
            Get a Quote
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-white/10 bg-white/5 text-white hover:bg-white/10 transition"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#0a0a0f]/98 backdrop-blur-2xl border-b border-white/10 max-h-[82vh] overflow-y-auto px-5 py-6 space-y-6">
          <div className="flex flex-col gap-3 text-sm font-bold">
            <Link href="/" className="text-white py-1">Home</Link>
            <Link href="/portfolio" className="text-zinc-200 hover:text-cyan-400 py-1">Portfolio</Link>
            <Link href="/blog" className="text-zinc-200 hover:text-cyan-400 py-1">Blog</Link>
            <Link href="/about" className="text-zinc-200 hover:text-cyan-400 py-1">About</Link>
            <Link href="/contact" className="text-zinc-200 hover:text-cyan-400 py-1">Contact</Link>
          </div>

          <div className="space-y-4 border-t border-white/10 pt-5">
            {NAV_DIVISIONS.map((div) => (
              <div key={div.id}>
                <div className={`text-[11px] font-bold uppercase tracking-widest mb-2 ${div.accentClass}`}>
                  {div.label}
                </div>
                <div className="grid grid-cols-1 gap-1.5 pl-2 border-l border-white/10">
                  {div.items.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="text-sm text-zinc-300 hover:text-white py-1"
                    >
                      {item.title}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <Link
            href="/contact"
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-rose-600 to-cyan-600 px-6 py-3.5 text-sm font-bold text-white"
          >
            Get a Free Project Quote
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      )}
    </header>
  );
}
