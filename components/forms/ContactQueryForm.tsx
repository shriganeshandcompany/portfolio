'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslations } from 'next-intl';
import { enquirySchema, type EnquiryInput } from '@/lib/validation/enquiry';
import { CheckCircle2, AlertCircle, Loader2, Send } from 'lucide-react';

export default function ContactQueryForm() {
  const t = useTranslations('forms');
  const [serverError, setServerError] = useState<string | null>(null);
  const [successRef, setSuccessRef] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryInput>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      fullName: '',
      companyName: '',
      workEmail: '',
      phone: '',
      industry: undefined,
      serviceCategory: undefined,
      headcount: '',
      urgency: '',
      requirement: '',
      contactPreference: '',
      consent: true,
    },
  });

  const onSubmit = async (data: EnquiryInput) => {
    setServerError(null);
    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const result = await response.json();
      if (!response.ok || !result.success) {
        setServerError(result.message || 'Failed to submit enquiry. Please try again.');
        return;
      }

      setSuccessRef(result.referenceId);
      reset();
    } catch {
      setServerError('A network error occurred. Please try again or reach out to us by phone.');
    }
  };

  if (successRef) {
    return (
      <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-8 text-center space-y-4">
        <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h3 className="text-xl font-bold text-slate-800">{t('successTitle')}</h3>
        <p className="text-sm text-slate-600 max-w-md mx-auto">
          {t('successMessage')} <strong className="font-mono text-[#0B2D4F] bg-white px-2 py-0.5 rounded border border-slate-200">{successRef}</strong>. Our staffing coordinator will get in touch with you shortly.
        </p>
        <button
          type="button"
          onClick={() => setSuccessRef(null)}
          className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0B2D4F] hover:bg-[#1E5AA8] text-white text-xs font-semibold transition-colors"
        >
          {t('submitAnother')}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm">
      {serverError && (
        <div className="p-4 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs flex items-start gap-2.5">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{serverError}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Full Name */}
        <div>
          <label htmlFor="fullName" className="block text-xs font-semibold text-slate-700 mb-1">
            {t('fullName')} <span className="text-red-500">*</span>
          </label>
          <input
            id="fullName"
            type="text"
            placeholder={t('fullNamePlaceholder')}
            {...register('fullName')}
            className={`w-full px-3.5 py-2.5 rounded-lg border text-xs focus:outline-hidden focus:ring-2 focus:ring-[#1E5AA8] transition-colors ${
              errors.fullName ? 'border-red-400 bg-red-50/30' : 'border-slate-300 bg-slate-50/50'
            }`}
          />
          {errors.fullName && (
            <p className="text-[11px] text-red-600 mt-1">{errors.fullName.message}</p>
          )}
        </div>

        {/* Company Name */}
        <div>
          <label htmlFor="companyName" className="block text-xs font-semibold text-slate-700 mb-1">
            {t('companyName')}
          </label>
          <input
            id="companyName"
            type="text"
            placeholder={t('companyNamePlaceholder')}
            {...register('companyName')}
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-slate-50/50 text-xs focus:outline-hidden focus:ring-2 focus:ring-[#1E5AA8] transition-colors"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Work Email */}
        <div>
          <label htmlFor="workEmail" className="block text-xs font-semibold text-slate-700 mb-1">
            {t('workEmail')} <span className="text-red-500">*</span>
          </label>
          <input
            id="workEmail"
            type="email"
            placeholder={t('workEmailPlaceholder')}
            {...register('workEmail')}
            className={`w-full px-3.5 py-2.5 rounded-lg border text-xs focus:outline-hidden focus:ring-2 focus:ring-[#1E5AA8] transition-colors ${
              errors.workEmail ? 'border-red-400 bg-red-50/30' : 'border-slate-300 bg-slate-50/50'
            }`}
          />
          {errors.workEmail && (
            <p className="text-[11px] text-red-600 mt-1">{errors.workEmail.message}</p>
          )}
        </div>

        {/* Phone Number */}
        <div>
          <label htmlFor="phone" className="block text-xs font-semibold text-slate-700 mb-1">
            {t('phone')} <span className="text-red-500">*</span>
          </label>
          <input
            id="phone"
            type="tel"
            placeholder={t('phonePlaceholder')}
            {...register('phone')}
            className={`w-full px-3.5 py-2.5 rounded-lg border text-xs focus:outline-hidden focus:ring-2 focus:ring-[#1E5AA8] transition-colors ${
              errors.phone ? 'border-red-400 bg-red-50/30' : 'border-slate-300 bg-slate-50/50'
            }`}
          />
          {errors.phone && (
            <p className="text-[11px] text-red-600 mt-1">{errors.phone.message}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Industry Sector */}
        <div>
          <label htmlFor="industry" className="block text-xs font-semibold text-slate-700 mb-1">
            {t('industry')} <span className="text-red-500">*</span>
          </label>
          <select
            id="industry"
            {...register('industry')}
            className={`w-full px-3.5 py-2.5 rounded-lg border text-xs focus:outline-hidden focus:ring-2 focus:ring-[#1E5AA8] transition-colors ${
              errors.industry ? 'border-red-400 bg-red-50/30' : 'border-slate-300 bg-slate-50/50'
            }`}
          >
            <option value="">{t('industrySelect')}</option>
            <option value="glass">{t('industryGlass')}</option>
            <option value="upvc_aluminium">{t('industryUpvc')}</option>
            <option value="paper">{t('industryPaper')}</option>
            <option value="other">{t('industryOther')}</option>
          </select>
          {errors.industry && (
            <p className="text-[11px] text-red-600 mt-1">{errors.industry.message}</p>
          )}
        </div>

        {/* Headcount */}
        <div>
          <label htmlFor="headcount" className="block text-xs font-semibold text-slate-700 mb-1">
            {t('headcount')}
          </label>
          <select
            id="headcount"
            {...register('headcount')}
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-slate-50/50 text-xs focus:outline-hidden focus:ring-2 focus:ring-[#1E5AA8] transition-colors"
          >
            <option value="">{t('headcountSelect')}</option>
            <option value="1-10">{t('headcount1')}</option>
            <option value="11-50">{t('headcount2')}</option>
            <option value="50+">{t('headcount3')}</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Manpower Service Needed */}
        <div>
          <label htmlFor="serviceCategory" className="block text-xs font-semibold text-slate-700 mb-1">
            {t('serviceCategory')} <span className="text-red-500">*</span>
          </label>
          <select
            id="serviceCategory"
            {...register('serviceCategory')}
            className={`w-full px-3.5 py-2.5 rounded-lg border text-xs focus:outline-hidden focus:ring-2 focus:ring-[#1E5AA8] transition-colors ${
              errors.serviceCategory ? 'border-red-400 bg-red-50/30' : 'border-slate-300 bg-slate-50/50'
            }`}
          >
            <option value="">{t('serviceCategorySelect')}</option>
            <option value="skilled_manpower">{t('serviceSkilled')}</option>
            <option value="semi_skilled_manpower">{t('serviceSemiSkilled')}</option>
            <option value="unskilled_labour">{t('serviceUnskilled')}</option>
            <option value="official_staff">{t('serviceOfficial')}</option>
            <option value="contract_staffing">{t('serviceContract')}</option>
          </select>
          {errors.serviceCategory && (
            <p className="text-[11px] text-red-600 mt-1">{errors.serviceCategory.message}</p>
          )}
        </div>

        {/* Deployment Timeline */}
        <div>
          <label htmlFor="urgency" className="block text-xs font-semibold text-slate-700 mb-1">
            {t('urgency')}
          </label>
          <select
            id="urgency"
            {...register('urgency')}
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-slate-50/50 text-xs focus:outline-hidden focus:ring-2 focus:ring-[#1E5AA8] transition-colors"
          >
            <option value="">{t('urgencySelect')}</option>
            <option value="immediate">{t('urgencyImmediate')}</option>
            <option value="within_week">{t('urgencyWeek')}</option>
            <option value="planned">{t('urgencyPlanned')}</option>
          </select>
        </div>
      </div>

      {/* Requirement Details */}
      <div>
        <label htmlFor="requirement" className="block text-xs font-semibold text-slate-700 mb-1">
          {t('requirement')} <span className="text-red-500">*</span>
        </label>
        <textarea
          id="requirement"
          rows={4}
          placeholder={t('requirementPlaceholder')}
          {...register('requirement')}
          className={`w-full px-3.5 py-2.5 rounded-lg border text-xs focus:outline-hidden focus:ring-2 focus:ring-[#1E5AA8] transition-colors ${
            errors.requirement ? 'border-red-400 bg-red-50/30' : 'border-slate-300 bg-slate-50/50'
          }`}
        />
        {errors.requirement && (
          <p className="text-[11px] text-red-600 mt-1">{errors.requirement.message}</p>
        )}
      </div>

      {/* Contact Preference */}
      <div>
        <label className="block text-xs font-semibold text-slate-700 mb-1.5">
          {t('contactPreference')}
        </label>
        <div className="flex flex-wrap gap-4 text-xs text-slate-700">
          <label className="flex items-center gap-1.5 cursor-pointer">
            <input type="radio" value="phone" {...register('contactPreference')} className="text-[#0B2D4F]" />
            <span>{t('contactPhone')}</span>
          </label>
          <label className="flex items-center gap-1.5 cursor-pointer">
            <input type="radio" value="email" {...register('contactPreference')} className="text-[#0B2D4F]" />
            <span>{t('contactEmail')}</span>
          </label>
          <label className="flex items-center gap-1.5 cursor-pointer">
            <input type="radio" value="whatsapp" {...register('contactPreference')} className="text-[#0B2D4F]" />
            <span>{t('contactWhatsapp')}</span>
          </label>
        </div>
      </div>

      {/* Consent Checkbox */}
      <div>
        <label className="flex items-start gap-2.5 cursor-pointer">
          <input
            type="checkbox"
            {...register('consent')}
            className="mt-0.5 rounded border-slate-300 text-[#0B2D4F] focus:ring-[#1E5AA8]"
          />
          <span className="text-xs text-slate-600 leading-normal">
            {t('consentBusiness')} <span className="text-red-500">*</span>
          </span>
        </label>
        {errors.consent && (
          <p className="text-[11px] text-red-600 mt-1">{errors.consent.message}</p>
        )}
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#0B2D4F] hover:bg-[#1E5AA8] text-white text-xs font-semibold transition-all shadow-sm hover:shadow-md disabled:opacity-70 disabled:cursor-not-allowed"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>{t('submitting')}</span>
          </>
        ) : (
          <>
            <span>{t('submitEnquiry')}</span>
            <Send className="w-3.5 h-3.5" />
          </>
        )}
      </button>
    </form>
  );
}
