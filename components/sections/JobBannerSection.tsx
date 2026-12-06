import { Link } from '@/i18n/routing';
import { useTranslations } from 'next-intl';
import { HardHat, ArrowRight } from 'lucide-react';

export default function JobBannerSection() {
  const t = useTranslations('home.jobBanner');

  return (
    <section className="bg-gradient-to-r from-[#071E36] via-[#0B2D4F] to-[#1E5AA8] text-white py-12 border-t-2 border-[#F5A623]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-xs border border-white/20 items-center justify-center text-[#F5A623] shrink-0">
              <HardHat className="w-7 h-7" />
            </div>
            <div>
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                {t('title')}
              </h3>
              <p className="text-xs sm:text-sm text-slate-200/90 mt-1 max-w-xl">
                {t('subtitle')}
              </p>
            </div>
          </div>

          <Link
            href="/register"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#F5A623] hover:bg-[#E09312] text-[#071E36] font-bold text-sm shadow-lg hover:shadow-xl transition-all shrink-0"
          >
            <span>{t('cta')}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

