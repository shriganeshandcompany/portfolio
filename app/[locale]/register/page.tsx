import { setRequestLocale } from 'next-intl/server';
import { useTranslations } from 'next-intl';
import { ShieldCheck, Banknote, UserCheck, CheckCircle } from 'lucide-react';
import CandidateRegistrationForm from '@/components/forms/CandidateRegistrationForm';

export default async function RegisterPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <RegisterContent />;
}

function RegisterContent() {
  const t = useTranslations('register');

  return (
    <div className="py-12 sm:py-16">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-14 text-center">
        <div className="inline-block w-12 h-1 bg-[#F5A623] rounded-full mb-3" />
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0B2D4F] tracking-tight">
          {t('title')}
        </h1>
        <p className="text-sm sm:text-base text-slate-600 mt-3 max-w-2xl mx-auto leading-relaxed">
          {t('subtitle')}
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Candidate Guarantees & Benefits */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-6">
              <h2 className="text-base font-bold text-[#0B2D4F] pb-3 border-b border-slate-100">
                Why Register With Shri Ganesh and Company?
              </h2>

              <div className="space-y-4 text-xs text-slate-700">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-emerald-50 text-emerald-600 shrink-0">
                    <Banknote className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">Zero Fees For Candidates</h3>
                    <p className="text-slate-500 mt-0.5">We do not charge any registration fees, interview fees, or commission from workers.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-blue-50 text-[#1E5AA8] shrink-0">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">Verified Industrial Workplaces</h3>
                    <p className="text-slate-500 mt-0.5">Placements are strictly in compliant manufacturing facilities with standard work safety policies.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-amber-50 text-[#D98207] shrink-0">
                    <UserCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">On-Time Fair Wages</h3>
                    <p className="text-slate-500 mt-0.5">Regular and transparent wage payments adhering strictly to minimum wage norms.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-purple-50 text-purple-600 shrink-0">
                    <CheckCircle className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">Diverse Sector Opportunities</h3>
                    <p className="text-slate-500 mt-0.5">Specialized vacancies across Glass processing, UPVC / Aluminium doors, and Paper manufacturing.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Helpline box */}
            <div className="p-5 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
              <strong>Need registration assistance?</strong>
              <p className="mt-1 text-slate-700">
                You can also call our candidate support desk at <a href="tel:+919354634515" className="font-bold text-[#0B2D4F] underline">+91 9354634515</a> during office hours.
              </p>
            </div>
          </div>

          {/* Right Column: Registration Form */}
          <div className="lg:col-span-7">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-[#0B2D4F] tracking-tight">{t('formTitle')}</h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">{t('formSubtitle')}</p>
            </div>
            <CandidateRegistrationForm />
          </div>
        </div>
      </div>
    </div>
  );
}
