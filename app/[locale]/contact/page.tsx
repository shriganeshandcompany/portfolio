import { setRequestLocale } from 'next-intl/server';
import { useTranslations } from 'next-intl';
import { MapPin, Phone, Mail, Clock, Building, ShieldCheck } from 'lucide-react';
import ContactQueryForm from '@/components/forms/ContactQueryForm';

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <ContactContent />;
}

function ContactContent() {
  const t = useTranslations('contact');
  const tBrand = useTranslations('brand');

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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Contact Information Cards */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-6">
              <h2 className="text-lg font-bold text-[#0B2D4F] pb-3 border-b border-slate-100 flex items-center gap-2">
                <Building className="w-5 h-5 text-[#1E5AA8]" />
                <span>{t('getInTouch')}</span>
              </h2>

              {/* Office Location */}
              <div className="flex items-start gap-3.5">
                <div className="p-2.5 rounded-xl bg-blue-50 text-[#1E5AA8] shrink-0 mt-0.5">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    {t('officeLocation')}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-800 font-medium mt-1 leading-relaxed">
                    {tBrand('address')}
                  </p>
                </div>
              </div>

              {/* Phone Numbers */}
              <div className="flex items-start gap-3.5">
                <div className="p-2.5 rounded-xl bg-amber-50 text-[#D98207] shrink-0 mt-0.5">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    {t('directPhones')}
                  </h3>
                  <div className="mt-1 space-y-1 text-xs sm:text-sm font-semibold text-[#0B2D4F]">
                    <a
                      href={`tel:${tBrand('phone1').replace(/\s+/g, '')}`}
                      className="block hover:text-[#1E5AA8] transition-colors"
                    >
                      {tBrand('phone1')}
                    </a>
                    <a
                      href={`tel:${tBrand('phone2').replace(/\s+/g, '')}`}
                      className="block hover:text-[#1E5AA8] transition-colors"
                    >
                      {tBrand('phone2')}
                    </a>
                  </div>
                </div>
              </div>

              {/* Email Address */}
              <div className="flex items-start gap-3.5">
                <div className="p-2.5 rounded-xl bg-indigo-50 text-indigo-600 shrink-0 mt-0.5">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    {t('emailUs')}
                  </h3>
                  <a
                    href={`mailto:${tBrand('email')}`}
                    className="block text-xs sm:text-sm text-[#1E5AA8] hover:underline font-medium mt-1 break-all"
                  >
                    {tBrand('email')}
                  </a>
                </div>
              </div>

              {/* Operating Hours */}
              <div className="flex items-start gap-3.5">
                <div className="p-2.5 rounded-xl bg-slate-100 text-slate-600 shrink-0 mt-0.5">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    {t('workingHours')}
                  </h3>
                  <p className="text-xs text-slate-700 mt-1">
                    {t('workingHoursVal')}
                  </p>
                </div>
              </div>
            </div>

            {/* Quick trust box */}
            <div className="bg-[#0B2D4F] text-white p-6 rounded-2xl flex items-center gap-4">
              <ShieldCheck className="w-8 h-8 text-[#F5A623] shrink-0" />
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#F5A623]">Prompt Response Guaranteed</h4>
                <p className="text-xs text-slate-200 mt-0.5">Our operations team responds to business enquiries within 2-4 business hours.</p>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Query Form */}
          <div id="request-manpower" className="lg:col-span-7 scroll-mt-24">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-[#0B2D4F] tracking-tight">{t('formTitle')}</h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">{t('formSubtitle')}</p>
            </div>
            <ContactQueryForm />
          </div>
        </div>
      </div>
    </div>
  );
}
