import { useTranslations } from 'next-intl';
import { Users, Briefcase, Factory, FileSpreadsheet, ArrowRight } from 'lucide-react';
import { Link } from '@/i18n/routing';

export default function ServicesSection() {
  const t = useTranslations('home.services');

  const services = [
    {
      title: t('manpowerSupply.title'),
      desc: t('manpowerSupply.description'),
      icon: Users,
    },
    {
      title: t('officialPlacement.title'),
      desc: t('officialPlacement.description'),
      icon: Briefcase,
    },
    {
      title: t('industryStaffing.title'),
      desc: t('industryStaffing.description'),
      icon: Factory,
    },
    {
      title: t('projectStaffing.title'),
      desc: t('projectStaffing.description'),
      icon: FileSpreadsheet,
    },
  ];

  return (
    <section className="py-16 sm:py-20 bg-white">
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="group p-6 rounded-2xl bg-slate-50/70 border border-slate-200/80 hover:border-[#1E5AA8]/40 hover:bg-white hover:shadow-lg transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-blue-100/70 text-[#1E5AA8] flex items-center justify-center mb-5 group-hover:bg-[#0B2D4F] group-hover:text-[#F5A623] transition-colors">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-bold text-[#0B2D4F] mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed mb-6">
                    {item.desc}
                  </p>
                </div>

                <Link
                  href="/contact#request-manpower"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E5AA8] group-hover:text-[#0B2D4F] transition-colors"
                >
                  <span>Request Manpower</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

