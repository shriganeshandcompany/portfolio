import { useTranslations } from 'next-intl';
import { Users, Award, Building2, Layers } from 'lucide-react';

export default function StatsSection() {
  const t = useTranslations('home.stats');

  const stats = [
    {
      value: t('manpowerDeployed'),
      label: t('manpowerDeployedLabel'),
      icon: Users,
    },
    {
      value: t('experience'),
      label: t('experienceLabel'),
      icon: Award,
    },
    {
      value: t('clients'),
      label: t('clientsLabel'),
      icon: Building2,
    },
    {
      value: t('sectors'),
      label: t('sectorsLabel'),
      icon: Layers,
    },
  ];

  return (
    <section className="bg-white border-y border-slate-200 py-10 shadow-xs relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="flex items-center gap-4 p-4 rounded-xl bg-slate-50/70 border border-slate-100"
              >
                <div className="p-3 rounded-xl bg-blue-50 text-[#1E5AA8] shrink-0">
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-[#0B2D4F] tracking-tight">
                    {stat.value}
                  </div>
                  <div className="text-xs font-medium text-slate-600 mt-0.5">
                    {stat.label}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <p className="text-[11px] text-slate-400 text-center mt-6">
          * {t('metricNotice')}
        </p>
      </div>
    </section>
  );
}

