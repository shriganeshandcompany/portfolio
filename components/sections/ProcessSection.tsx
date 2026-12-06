import { useTranslations } from 'next-intl';
import { MessageSquareCheck, SearchCheck, UserCheck2, Headset } from 'lucide-react';

export default function ProcessSection() {
  const t = useTranslations('home.process');

  const steps = [
    {
      num: '01',
      title: t('step1Title'),
      desc: t('step1Desc'),
      icon: MessageSquareCheck,
    },
    {
      num: '02',
      title: t('step2Title'),
      desc: t('step2Desc'),
      icon: SearchCheck,
    },
    {
      num: '03',
      title: t('step3Title'),
      desc: t('step3Desc'),
      icon: UserCheck2,
    },
    {
      num: '04',
      title: t('step4Title'),
      desc: t('step4Desc'),
      icon: Headset,
    },
  ];

  return (
    <section className="py-16 sm:py-20 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-block w-12 h-1 bg-[#F5A623] rounded-full mb-3" />
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B2D4F] tracking-tight">
            {t('title')}
          </h2>
          <p className="text-sm text-slate-600 mt-2">
            {t('subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.num}
                className="relative bg-white p-6 rounded-2xl border border-slate-200/90 shadow-2xs flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-amber-50 text-[#D98207] border border-amber-200">
                      Step {step.num}
                    </span>
                    <div className="w-9 h-9 rounded-lg bg-slate-100 text-[#1E5AA8] flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>
                  <h3 className="text-sm font-bold text-[#0B2D4F] mb-2">
                    {step.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

