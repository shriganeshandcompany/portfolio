import Image from 'next/image';
import { Link } from '@/i18n/routing';
import { useTranslations } from 'next-intl';
import { MapPin, Phone, Mail, ShieldCheck, ArrowUpRight } from 'lucide-react';

export default function Footer() {
  const tBrand = useTranslations('brand');
  const tNav = useTranslations('nav');
  const tHome = useTranslations('home');
  const tFooter = useTranslations('footer');

  return (
    <footer className="bg-[#0B2D4F] text-slate-300 pt-16 pb-12 border-t-4 border-[#F5A623]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-700/80">
          {/* Col 1: Brand & Overview */}
          <div className="space-y-4">
            <div className="flex items-center gap-3 bg-white p-2.5 rounded-xl inline-flex">
              <div className="relative h-11 w-11 rounded-full overflow-hidden border-2 border-[#F5A623] bg-[#0B2D4F] shrink-0">
                <Image
                  src="/brand/ganesh-circle.jpg"
                  alt={tBrand('name')}
                  fill
                  sizes="44px"
                  className="object-cover scale-110"
                />
              </div>
              <div className="pr-1 leading-tight">
                <span className="block text-sm font-extrabold text-[#0B2D4F]">
                  {tBrand('name')}
                </span>
                <span className="block text-[10px] font-semibold text-[#1E5AA8] uppercase tracking-wide">
                  {tBrand('shortTagline')}
                </span>
              </div>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              {tFooter('desc')}
            </p>
            <div className="flex items-center gap-2 text-xs text-[#F5A623] font-medium pt-1">
              <ShieldCheck className="w-4 h-4 text-[#F5A623]" />
              <span>Compliant & Verified Staffing</span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h3 className="text-white text-sm font-semibold tracking-wide uppercase mb-4">
              {tFooter('quickLinks')}
            </h3>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link href="/" className="hover:text-[#F5A623] transition-colors flex items-center gap-1">
                  <span>{tNav('home')}</span>
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#F5A623] transition-colors flex items-center gap-1">
                  <span>{tNav('about')}</span>
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-[#F5A623] transition-colors flex items-center gap-1">
                  <span>{tNav('services')}</span>
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#F5A623] transition-colors flex items-center gap-1">
                  <span>{tNav('contact')}</span>
                </Link>
              </li>
              <li>
                <Link href="/register" className="text-[#F5A623] hover:underline flex items-center gap-1 font-semibold">
                  <span>{tNav('jobRegistration')}</span>
                  <ArrowUpRight className="w-3 h-3" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Sectors */}
          <div>
            <h3 className="text-white text-sm font-semibold tracking-wide uppercase mb-4">
              {tFooter('sectors')}
            </h3>
            <ul className="space-y-2.5 text-xs">
              <li className="text-slate-300 hover:text-white transition-colors">
                {tHome('expertise.glass.title')}
              </li>
              <li className="text-slate-300 hover:text-white transition-colors">
                {tHome('expertise.upvc.title')}
              </li>
              <li className="text-slate-300 hover:text-white transition-colors">
                {tHome('expertise.paper.title')}
              </li>
              <li className="text-slate-400 text-[11px] pt-1">
                Continuous manufacturing & industrial packaging units
              </li>
            </ul>
          </div>

          {/* Col 4: Contact & Office */}
          <div>
            <h3 className="text-white text-sm font-semibold tracking-wide uppercase mb-4">
              {tFooter('contactInfo')}
            </h3>
            <div className="space-y-3 text-xs">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#F5A623] shrink-0 mt-0.5" />
                <span className="leading-relaxed">{tBrand('address')}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#F5A623] shrink-0" />
                <div className="space-y-0.5">
                  <a href={`tel:${tBrand('phone1').replace(/\s+/g, '')}`} className="block hover:text-white">
                    {tBrand('phone1')}
                  </a>
                  <a href={`tel:${tBrand('phone2').replace(/\s+/g, '')}`} className="block hover:text-white">
                    {tBrand('phone2')}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#F5A623] shrink-0" />
                <a href={`mailto:${tBrand('email')}`} className="hover:text-white break-all">
                  {tBrand('email')}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Disclaimer & Copyright */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3 text-center md:text-left">
            <p>
              &copy; {new Date().getFullYear()} {tBrand('name')}. {tFooter('rights')}
            </p>
            <span className="hidden sm:inline text-slate-600">|</span>
            <p>
              {tFooter('developedBy')}{' '}
              <a
                href="https://navaroha.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#F5A623] hover:underline font-semibold"
              >
                Navaroha.com
              </a>
            </p>
          </div>
          <p className="text-center md:text-right max-w-xl text-[11px] text-slate-400">
            {tFooter('disclaimer')}
          </p>
        </div>
      </div>
    </footer>
  );
}

