'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { NAV_DIVISIONS, SITE_CONFIG, getWhatsAppLink } from '@/lib/site';

export function Footer() {
  const pathname = usePathname();
  if (pathname.startsWith('/admin')) return null;

  return (
    <footer className="bg-[#050507] border-t border-white/10 mt-auto">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-5">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="w-10 h-10 rounded-xl bg-gradient-to-tr from-rose-600 via-violet-600 to-cyan-500 flex items-center justify-center font-black text-white text-sm">
                AT
              </span>
              <span className="font-display text-2xl font-black tracking-tight text-white">
                AHT <span className="text-cyan-400">VISION</span>
              </span>
            </Link>
            <p className="text-zinc-400 text-sm leading-relaxed max-w-sm">
              Full-stack AI cinema, video editing, motion graphics, Next.js web engineering,
              technical SEO, and high-ROAS paid growth agency elevating global brands since{' '}
              {SITE_CONFIG.founded}.
            </p>
            <div className="space-y-2 text-sm text-zinc-300">
              <a
                href={getWhatsAppLink('Hi AHT VISION, I would like to discuss a project.')}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-emerald-400 transition-colors w-fit"
              >
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
                <span>{SITE_CONFIG.phone} (WhatsApp)</span>
              </a>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="flex items-center gap-2.5 hover:text-cyan-400 transition-colors w-fit"
              >
                <Mail className="w-4 h-4 text-cyan-400 shrink-0" aria-hidden="true" />
                <span>{SITE_CONFIG.email}</span>
              </a>
              <div className="flex items-center gap-2.5 text-zinc-400">
                <MapPin className="w-4 h-4 text-rose-400 shrink-0" aria-hidden="true" />
                <span>{SITE_CONFIG.location}</span>
              </div>
            </div>
          </div>

          {/* Service Division Columns */}
          {NAV_DIVISIONS.map((div) => (
            <div key={div.id} className="space-y-4">
              <h3 className={`text-xs font-bold uppercase tracking-widest ${div.accentClass}`}>
                {div.label}
              </h3>
              <ul className="space-y-2.5 text-sm text-zinc-400">
                {div.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="hover:text-white transition-colors"
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
              {div.id === 'web-tech' && (
                <div className="pt-4 space-y-2.5">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-200">
                    Agency
                  </h3>
                  <ul className="space-y-2 text-sm text-zinc-400">
                    <li><Link href="/portfolio" className="hover:text-white transition-colors">Portfolio</Link></li>
                    <li><Link href="/blog" className="hover:text-white transition-colors">Blog & Insights</Link></li>
                    <li><Link href="/about" className="hover:text-white transition-colors">About Team</Link></li>
                    <li><Link href="/contact" className="hover:text-white transition-colors">Get a Quote</Link></li>
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-400">
          <p>© {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link href="/sitemap.xml" className="hover:text-white transition-colors">
              Sitemap
            </Link>
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 hover:text-cyan-400 transition-colors"
            >
              <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
              Admin Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
