'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Link, usePathname } from '@/i18n/routing';
import { useTranslations } from 'next-intl';
import { Menu, X, ArrowRight, Briefcase } from 'lucide-react';
import LanguageSwitcher from './LanguageSwitcher';

export default function Header() {
  const tNav = useTranslations('nav');
  const tBrand = useTranslations('brand');
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: '/', label: tNav('home') },
    { href: '/about', label: tNav('about') },
    { href: '/services', label: tNav('services') },
    { href: '/contact', label: tNav('contact') },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative h-12 w-12 sm:h-13 sm:w-13 rounded-full overflow-hidden border-2 border-[#F5A623] bg-[#0B2D4F] shadow-xs shrink-0">
              <Image
                src="/brand/ganesh-circle.jpg"
                alt={tBrand('name')}
                fill
                priority
                sizes="52px"
                className="object-cover scale-110"
              />
            </div>
            <div className="leading-tight">
              <span className="block text-base sm:text-lg font-extrabold text-[#0B2D4F] tracking-tight group-hover:text-[#1E5AA8] transition-colors">
                {tBrand('name')}
              </span>
              <span className="block text-[10px] sm:text-[11px] font-semibold tracking-wider text-[#1E5AA8] uppercase">
                {tBrand('shortTagline')}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-medium transition-colors hover:text-[#1E5AA8] ${
                    isActive
                      ? 'text-[#0B2D4F] font-semibold border-b-2 border-[#F5A623] pb-1'
                      : 'text-slate-700'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* CTA Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            <Link
              href="/register"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-slate-300 text-xs font-semibold text-slate-800 hover:border-[#F5A623] hover:text-[#0B2D4F] transition-all bg-slate-50/80 shadow-2xs"
            >
              <Briefcase className="w-3.5 h-3.5 text-[#1E5AA8]" />
              <span>{tNav('jobRegistration')}</span>
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0B2D4F] hover:bg-[#1E5AA8] text-white text-xs font-semibold shadow-sm transition-all"
            >
              <span>{tNav('getQuote')}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <div className="sm:hidden">
              <LanguageSwitcher />
            </div>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-md text-slate-700 hover:text-[#0B2D4F] hover:bg-slate-100 transition-colors"
              aria-label={tNav('menu')}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-slate-200 bg-white px-4 pt-3 pb-6 space-y-3 animate-in fade-in slide-in-from-top-2 duration-150">
          <nav className="flex flex-col space-y-2">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-3 py-2.5 rounded-md text-sm font-medium ${
                    isActive
                      ? 'bg-slate-100 text-[#0B2D4F] font-semibold'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
            <Link
              href="/register"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg border border-slate-300 text-sm font-semibold text-slate-800 bg-slate-50"
            >
              <Briefcase className="w-4 h-4 text-[#1E5AA8]" />
              <span>{tNav('jobRegistration')}</span>
            </Link>
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg bg-[#0B2D4F] text-white text-sm font-semibold"
            >
              <span>{tNav('getQuote')}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

