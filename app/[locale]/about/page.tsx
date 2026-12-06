import { setRequestLocale } from 'next-intl/server';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { Link } from '@/i18n/routing';
import { Target, Compass, ShieldCheck, Cog, Clock, HeartHandshake, ArrowRight } from 'lucide-react';

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <AboutContent />;
}

function AboutContent() {
  const t = useTranslations('about');
  const tHome = useTranslations('home');

  return (
    <div className="py-12 sm:py-16">
      {/* Page Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 text-center">
        <div className="inline-block w-12 h-1 bg-[#F5A623] rounded-full mb-3" />
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0B2D4F] tracking-tight">
          {t('title')}
        </h1>
        <p className="text-sm sm:text-base text-slate-600 mt-3 max-w-2xl mx-auto leading-relaxed">
          {t('subtitle')}
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Mission & Vision Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-xs relative overflow-hidden">
            <div className="w-12 h-12 rounded-xl bg-blue-50 text-[#1E5AA8] flex items-center justify-center mb-6">
              <Target className="w-6 h-6" />
            </div>
            <h2 className="text-xl font-bold text-[#0B2D4F] mb-3">{t('missionTitle')}</h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {t('missionDesc')}
            </p>
            <div className="absolute top-0 right-0 w-24 h-24 bg-blue-50/50 rounded-bl-full pointer-events-none" />
          </div>

          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-xs relative overflow-hidden">
            <div className="w-12 h-12 rounded-xl bg-amber-50 text-[#D98207] flex items-center justify-center mb-6">
              <Compass className="w-6 h-6" />
            </div>
            <h2 className="text-xl font-bold text-[#0B2D4F] mb-3">{t('visionTitle')}</h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {t('visionDesc')}
            </p>
            <div className="absolute top-0 right-0 w-24 h-24 bg-amber-50/50 rounded-bl-full pointer-events-none" />
          </div>
        </div>

        {/* Industrial Team Image Banner */}
        <div className="relative rounded-2xl overflow-hidden h-72 sm:h-96 shadow-lg border border-slate-200">
          <Image
            src="/images/staff-team.jpg"
            alt="Shri Ganesh and Company staffing operations"
            fill
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B2D4F]/90 via-[#0B2D4F]/40 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 text-white max-w-xl">
            <span className="text-xs font-bold text-[#F5A623] uppercase tracking-wider">Industrial Experience</span>
            <h3 className="text-lg sm:text-2xl font-bold mt-1">Dedicated Workforce Coordination & Management</h3>
            <p className="text-xs text-slate-200 mt-1">Operating with integrity and safety on shop floors across North India.</p>
          </div>
        </div>

        {/* Core Values Section */}
        <div>
          <div className="text-center max-w-xl mx-auto mb-10">
            <h2 className="text-2xl font-bold text-[#0B2D4F]">{t('valuesTitle')}</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs">
              <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-[#0B2D4F] mb-2">{t('value1Title')}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{t('value1Desc')}</p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs">
              <div className="w-10 h-10 rounded-lg bg-blue-50 text-[#1E5AA8] flex items-center justify-center mb-4">
                <Cog className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-[#0B2D4F] mb-2">{t('value2Title')}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{t('value2Desc')}</p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs">
              <div className="w-10 h-10 rounded-lg bg-amber-50 text-[#D98207] flex items-center justify-center mb-4">
                <Clock className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-[#0B2D4F] mb-2">{t('value3Title')}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{t('value3Desc')}</p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs">
              <div className="w-10 h-10 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4">
                <HeartHandshake className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-[#0B2D4F] mb-2">{t('value4Title')}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{t('value4Desc')}</p>
            </div>
          </div>
        </div>

        {/* CTA Strip */}
        <div className="bg-[#0B2D4F] rounded-2xl p-8 sm:p-10 text-white flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-bold">Have Specific Workforce Requirements?</h3>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">Connect with our staffing specialists for a customized deployment plan.</p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#F5A623] hover:bg-[#E09312] text-[#071E36] font-bold text-xs uppercase tracking-wider transition-colors shrink-0"
          >
            <span>{tHome('ctaServices')}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
