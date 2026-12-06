import Image from 'next/image';
import { Link } from '@/i18n/routing';
import { useTranslations } from 'next-intl';
import { ArrowRight, ShieldCheck } from 'lucide-react';

export default function ExpertiseSection() {
  const t = useTranslations('home.expertise');

  const sectors = [
    {
      title: t('glass.title'),
      desc: t('glass.description'),
      image: '/images/glass-industry.jpg',
      badge: 'Glass Processing',
    },
    {
      title: t('upvc.title'),
      desc: t('upvc.description'),
      image: '/images/upvc-aluminium.jpg',
      badge: 'Doors & Windows',
    },
    {
      title: t('paper.title'),
      desc: t('paper.description'),
      image: '/images/paper-industry.jpg',
      badge: 'Paper & Packaging',
    },
  ];

  return (
    <section className="py-16 sm:py-20 bg-slate-50/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-block w-12 h-1 bg-[#F5A623] rounded-full mb-3" />
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B2D4F] tracking-tight">
            {t('title')}
          </h2>
          <p className="text-sm text-slate-600 mt-2">
            {t('subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {sectors.map((sector) => (
            <div
              key={sector.title}
              className="group bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col"
            >
              <div className="relative h-52 w-full overflow-hidden bg-slate-100">
                <Image
                  src={sector.image}
                  alt={sector.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-3 left-3 bg-[#0B2D4F]/90 backdrop-blur-xs text-[#F5A623] text-[11px] font-bold px-2.5 py-1 rounded-full border border-white/20">
                  {sector.badge}
                </div>
              </div>

              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-lg font-bold text-[#0B2D4F] mb-2 group-hover:text-[#1E5AA8] transition-colors">
                  {sector.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed mb-6 flex-grow">
                  {sector.desc}
                </p>
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-[#1E5AA8]">
                  <span className="flex items-center gap-1.5 text-slate-700">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                    Verified Workforce
                  </span>
                  <Link href="/services" className="hover:text-[#0B2D4F] flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    <span>Explore</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

