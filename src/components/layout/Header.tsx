'use client';
import Link from 'next/link';
import { Sprout, Menu } from 'lucide-react';
import { useAppStore } from '@/lib/store';
import { localeNames, translations } from '@/lib/i18n';
import type { Locale } from '@/lib/i18n';
import { useState } from 'react';

export function Header() {
  const { locale, setLocale } = useAppStore();
  const t = translations[locale];
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { href: '/crops', label: t.nav.crops },
    { href: '/doctor', label: t.nav.doctor },
    { href: '/schemes', label: 'Schemes' },
            { href: '/forum', label: 'Forum' },
    { href: '/academy', label: t.nav.academy },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-leaf-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-leaf-500 to-leaf-700 flex items-center justify-center shadow-soft group-hover:scale-105 transition-transform">
              <Sprout className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="font-display font-bold text-leaf-800 text-lg leading-none">{t.appName}</div>
              <div className="text-xs text-leaf-600 hidden sm:block">{t.tagline}</div>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="px-4 py-2 rounded-lg text-sm font-medium text-leaf-700 hover:bg-leaf-50 transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <select
              value={locale}
              onChange={(e) => setLocale(e.target.value as Locale)}
              className="px-3 py-2 rounded-lg border border-leaf-200 bg-white text-sm font-medium text-leaf-700 min-h-[44px]"
              aria-label="Select language"
            >
              {(Object.keys(localeNames) as Locale[]).map((l) => (
                <option key={l} value={l}>{localeNames[l]}</option>
              ))}
            </select>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-leaf-50 min-h-[44px] min-w-[44px] flex items-center justify-center"
              aria-label="Toggle menu"
            >
              <Menu className="w-6 h-6 text-leaf-700" />
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav className="md:hidden py-3 border-t border-leaf-100 flex flex-col gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="px-4 py-3 rounded-lg text-base font-medium text-leaf-700 hover:bg-leaf-50"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}