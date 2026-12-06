import { setRequestLocale } from 'next-intl/server';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { Link } from '@/i18n/routing';
import { Wrench, Users, PackageCheck, UserCheck, ShieldCheck, Check, ArrowRight } from 'lucide-react';

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <ServicesContent />;
}

function ServicesContent() {
  const t = useTranslations('services');

  const categories = [
    {
      title: t('skilled.title'),
      desc: t('skilled.desc'),
      icon: Wrench,
      points: [
        'CNC & VMC Machine Operators',
        'Certified Industrial Welders & Fabricators',
        'Glass Cutting & Edge Polishing Specialists',
        'Industrial Electricians & Fitters',
      ],
      badge: 'High Precision',
    },
    {
      title: t('semiSkilled.title'),
      desc: t('semiSkilled.desc'),
      icon: Users,
      points: [
        'Production Line Assistants',
        'Material Feeding & Handling Helpers',
        'Packaging & Shrink Wrap Operators',
        'Visual Inspection Support Staff',
      ],
      badge: 'Operational Support',
    },
    {
      title: t('unskilled.title'),
      desc: t('unskilled.desc'),
      icon: PackageCheck,
      points: [
        'Raw Material & Finished Goods Loading',
        'Warehouse Movement & Stacking',
        'Shop-floor Housekeeping & Sanitization',
        'General Physical Labour Squads',
      ],
      badge: 'Factory Floor',
    },
    {
      title: t('admin.title'),
      desc: t('admin.desc'),
      icon: UserCheck,
      points: [
        'Inventory & Store Keepers',
        'Dispatch & Logistics Coordinators',
        'Accounts & Billing Assistants',
        'On-site Shift Supervisors',
      ],
      badge: 'Office & Management',
    },
  ];

  return (
    <div className="py-12 sm:py-16">
      {/* Header */}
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
        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <div
                key={cat.title}
                className="bg-white rounded-2xl p-8 border border-slate-200 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-xl bg-blue-50 text-[#1E5AA8] flex items-center justify-center">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
                      {cat.badge}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-[#0B2D4F] mb-3">
                    {cat.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
                    {cat.desc}
                  </p>

                  <div className="space-y-2.5 pt-4 border-t border-slate-100">
                    {cat.points.map((pt) => (
                      <div key={pt} className="flex items-start gap-2 text-xs text-slate-700">
                        <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-100">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 text-xs font-semibold text-[#1E5AA8] hover:text-[#0B2D4F] transition-colors"
                  >
                    <span>Request personnel for this category</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Industrial Visual Banner */}
        <div className="relative rounded-2xl overflow-hidden shadow-lg border border-slate-200 bg-[#0B2D4F] text-white p-8 sm:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 text-[#F5A623] text-xs font-semibold">
                <ShieldCheck className="w-4 h-4" />
                <span>Statutory Compliance & Standards</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold leading-tight">
                Safety First, Zero Production Downtime
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {t('complianceNote')} We equip all personnel with required personal safety gear (PPE), conduct mandatory plant safety briefings, and ensure full compliance with regional labour statutes.
              </p>
              <div className="pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#F5A623] hover:bg-[#E09312] text-[#071E36] font-bold text-xs uppercase tracking-wider transition-colors"
                >
                  <span>Submit Staffing Query</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 relative h-64 sm:h-72 rounded-xl overflow-hidden border border-white/20">
              <Image
                src="/images/factory-workforce.jpg"
                alt="Factory production line workforce"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
