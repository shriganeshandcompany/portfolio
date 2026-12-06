import Image from 'next/image';
import { Link } from '@/i18n/routing';
import { useTranslations } from 'next-intl';
import { ArrowRight, UserCheck, Briefcase, Factory, Zap } from 'lucide-react';

export default function HeroSection() {
  const t = useTranslations('home');

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#071E36] via-[#0B2D4F] to-[#0D3861] text-white pt-12 pb-20 lg:pt-16 lg:pb-24">
      {/* Background industrial pattern overlay */}
      <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#F5A623_1px,transparent_1px)] [background-size:24px_24px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Heading and CTAs */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[#F5A623] text-xs font-semibold tracking-wide shadow-xs">
              <span className="w-2 h-2 rounded-full bg-[#F5A623] animate-pulse" />
              <span>{t('heroBadge')}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-white">
              {t('heroTitle')}
            </h1>

            <p className="text-sm sm:text-base text-slate-200/90 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              {t('heroSubtitle')}
            </p>

            <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-3.5">
              <Link
                href="/contact#request-manpower"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#F5A623] hover:bg-[#E09312] text-[#071E36] font-bold text-sm shadow-md hover:shadow-lg transition-all"
              >
                <span>{t('ctaRequestManpower')}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/services"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-white/15 hover:bg-white/25 text-white border border-white/30 font-semibold text-sm backdrop-blur-xs transition-all"
              >
                <span>{t('ctaServices')}</span>
              </Link>

              <Link
                href="/register"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-transparent hover:bg-white/10 text-slate-200 hover:text-white border border-white/25 font-semibold text-sm backdrop-blur-xs transition-all"
              >
                <span>{t('ctaRegister')}</span>
              </Link>
            </div>
          </div>

          {/* Right Column: Hero Visual & Floating Feature Badges */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none rounded-2xl overflow-hidden shadow-2xl border border-white/20 bg-slate-800">
              <div className="relative h-80 sm:h-96 w-full">
                <Image
                  src="/images/hero-industrial.jpg"
                  alt="Industrial manufacturing operations worker"
                  fill
                  priority
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B2D4F]/80 via-transparent to-transparent" />
              </div>
            </div>

            {/* Floating Pills Grid overlay */}
            <div className="mt-4 sm:absolute sm:-bottom-6 sm:left-4 sm:right-4 grid grid-cols-2 gap-2.5 z-20">
              <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-white/95 backdrop-blur-md shadow-lg border border-slate-100 text-[#0B2D4F]">
                <div className="p-1.5 rounded-lg bg-blue-50 text-[#1E5AA8]">
                  <UserCheck className="w-4 h-4" />
                </div>
                <span className="text-xs font-bold leading-tight">{t('features.skilledManpower')}</span>
              </div>

              <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-white/95 backdrop-blur-md shadow-lg border border-slate-100 text-[#0B2D4F]">
                <div className="p-1.5 rounded-lg bg-blue-50 text-[#1E5AA8]">
                  <Briefcase className="w-4 h-4" />
                </div>
                <span className="text-xs font-bold leading-tight">{t('features.officialStaff')}</span>
              </div>

              <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-white/95 backdrop-blur-md shadow-lg border border-slate-100 text-[#0B2D4F]">
                <div className="p-1.5 rounded-lg bg-amber-50 text-[#F5A623]">
                  <Factory className="w-4 h-4" />
                </div>
                <span className="text-xs font-bold leading-tight">{t('features.industryExpertise')}</span>
              </div>

              <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-white/95 backdrop-blur-md shadow-lg border border-slate-100 text-[#0B2D4F]">
                <div className="p-1.5 rounded-lg bg-amber-50 text-[#F5A623]">
                  <Zap className="w-4 h-4" />
                </div>
                <span className="text-xs font-bold leading-tight">{t('features.quickDeployment')}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

