'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslations } from 'next-intl';
import { candidateSchema, type CandidateInput } from '@/lib/validation/candidate';
import { CheckCircle2, AlertCircle, Loader2, UploadCloud, FileText, X } from 'lucide-react';

export default function CandidateRegistrationForm() {
  const t = useTranslations('forms');
  const tReg = useTranslations('register');
  const [serverError, setServerError] = useState<string | null>(null);
  const [successRef, setSuccessRef] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [fileInputKey, setFileInputKey] = useState(0);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CandidateInput>({
    resolver: zodResolver(candidateSchema),
    defaultValues: {
      fullName: '',
      phone: '',
      email: '',
      city: '',
      preferredIndustry: undefined,
      roleCategory: undefined,
      experience: undefined,
      qualification: '',
      preferredLocation: '',
      consent: true,
    },
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFileError(null);
    const file = e.target.files?.[0];
    if (!file) {
      setSelectedFile(null);
      return;
    }

    if (!file.name.toLowerCase().endsWith('.pdf') && file.type !== 'application/pdf') {
      setFileError('Only PDF files are supported.');
      setSelectedFile(null);
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setFileError('File size exceeds the 5 MB maximum limit.');
      setSelectedFile(null);
      return;
    }

    setSelectedFile(file);
  };

  const removeFile = () => {
    setSelectedFile(null);
    setFileError(null);
    setFileInputKey((prev) => prev + 1);
  };

  const onSubmit = async (data: CandidateInput) => {
    setServerError(null);
    try {
      const formData = new FormData();
      Object.entries(data).forEach(([key, val]) => {
        if (val !== undefined && val !== null) {
          formData.append(key, String(val));
        }
      });

      if (selectedFile) {
        formData.append('resume', selectedFile);
      }

      const response = await fetch('/api/registrations', {
        method: 'POST',
        body: formData,
      });

      const result = await response.json();
      if (!response.ok || !result.success) {
        setServerError(result.message || 'Registration failed. Please check the form.');
        return;
      }

      setSuccessRef(result.referenceId);
      reset();
      removeFile();
    } catch {
      setServerError('A connection error occurred. Please try again.');
    }
  };

  if (successRef) {
    return (
      <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-8 text-center space-y-4">
        <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h3 className="text-xl font-bold text-slate-800">{t('successTitle')}</h3>
        <p className="text-sm text-slate-700 max-w-lg mx-auto">
          {t('successCandidateMessage')}
        </p>
        <div className="inline-block bg-white px-4 py-2 rounded-lg border border-slate-200 text-xs font-semibold text-[#0B2D4F]">
          Application Reference: <span className="font-mono text-[#1E5AA8]">{successRef}</span>
        </div>
        <div className="pt-2">
          <button
            type="button"
            onClick={() => setSuccessRef(null)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0B2D4F] hover:bg-[#1E5AA8] text-white text-xs font-semibold transition-colors"
          >
            {t('submitAnother')}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 bg-white p-6 sm:p-10 rounded-2xl border border-slate-200 shadow-sm">
      <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-200/80 text-xs text-[#0B2D4F] leading-relaxed">
        <strong>Important:</strong> {tReg('privacyNotice')}
      </div>

      {serverError && (
        <div className="p-4 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs flex items-start gap-2.5">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{serverError}</span>
        </div>
      )}

      {/* Row 1: Name & Mobile */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="cand-fullName" className="block text-xs font-semibold text-slate-700 mb-1">
            {t('fullName')} <span className="text-red-500">*</span>
          </label>
          <input
            id="cand-fullName"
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

        <div>
          <label htmlFor="cand-phone" className="block text-xs font-semibold text-slate-700 mb-1">
            {t('phone')} <span className="text-red-500">*</span>
          </label>
          <input
            id="cand-phone"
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

      {/* Row 2: Email & City */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="cand-email" className="block text-xs font-semibold text-slate-700 mb-1">
            {t('workEmail')} <span className="text-slate-400 font-normal">(Optional)</span>
          </label>
          <input
            id="cand-email"
            type="email"
            placeholder={t('workEmailPlaceholder')}
            {...register('email')}
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-slate-50/50 text-xs focus:outline-hidden focus:ring-2 focus:ring-[#1E5AA8] transition-colors"
          />
          {errors.email && (
            <p className="text-[11px] text-red-600 mt-1">{errors.email.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="cand-city" className="block text-xs font-semibold text-slate-700 mb-1">
            {t('city')} <span className="text-red-500">*</span>
          </label>
          <input
            id="cand-city"
            type="text"
            placeholder={t('cityPlaceholder')}
            {...register('city')}
            className={`w-full px-3.5 py-2.5 rounded-lg border text-xs focus:outline-hidden focus:ring-2 focus:ring-[#1E5AA8] transition-colors ${
              errors.city ? 'border-red-400 bg-red-50/30' : 'border-slate-300 bg-slate-50/50'
            }`}
          />
          {errors.city && (
            <p className="text-[11px] text-red-600 mt-1">{errors.city.message}</p>
          )}
        </div>
      </div>

      {/* Row 3: Preferred Industry & Role Category */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="cand-preferredIndustry" className="block text-xs font-semibold text-slate-700 mb-1">
            {t('industry')} <span className="text-red-500">*</span>
          </label>
          <select
            id="cand-preferredIndustry"
            {...register('preferredIndustry')}
            className={`w-full px-3.5 py-2.5 rounded-lg border text-xs focus:outline-hidden focus:ring-2 focus:ring-[#1E5AA8] transition-colors ${
              errors.preferredIndustry ? 'border-red-400 bg-red-50/30' : 'border-slate-300 bg-slate-50/50'
            }`}
          >
            <option value="">{t('industrySelect')}</option>
            <option value="glass">{t('industryGlass')}</option>
            <option value="upvc_aluminium">{t('industryUpvc')}</option>
            <option value="paper">{t('industryPaper')}</option>
            <option value="other">{t('industryOther')}</option>
          </select>
          {errors.preferredIndustry && (
            <p className="text-[11px] text-red-600 mt-1">{errors.preferredIndustry.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="cand-roleCategory" className="block text-xs font-semibold text-slate-700 mb-1">
            {t('roleCategory')} <span className="text-red-500">*</span>
          </label>
          <select
            id="cand-roleCategory"
            {...register('roleCategory')}
            className={`w-full px-3.5 py-2.5 rounded-lg border text-xs focus:outline-hidden focus:ring-2 focus:ring-[#1E5AA8] transition-colors ${
              errors.roleCategory ? 'border-red-400 bg-red-50/30' : 'border-slate-300 bg-slate-50/50'
            }`}
          >
            <option value="">{t('roleCategorySelect')}</option>
            <option value="skilled">{t('roleSkilled')}</option>
            <option value="semi_skilled">{t('roleSemiSkilled')}</option>
            <option value="unskilled">{t('roleUnskilled')}</option>
            <option value="office">{t('roleOffice')}</option>
          </select>
          {errors.roleCategory && (
            <p className="text-[11px] text-red-600 mt-1">{errors.roleCategory.message}</p>
          )}
        </div>
      </div>

      {/* Row 4: Experience & Qualification */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="cand-experience" className="block text-xs font-semibold text-slate-700 mb-1">
            {t('experience')} <span className="text-red-500">*</span>
          </label>
          <select
            id="cand-experience"
            {...register('experience')}
            className={`w-full px-3.5 py-2.5 rounded-lg border text-xs focus:outline-hidden focus:ring-2 focus:ring-[#1E5AA8] transition-colors ${
              errors.experience ? 'border-red-400 bg-red-50/30' : 'border-slate-300 bg-slate-50/50'
            }`}
          >
            <option value="">{t('experienceSelect')}</option>
            <option value="fresher">{t('expFresher')}</option>
            <option value="1-2">{t('exp1')}</option>
            <option value="3-5">{t('exp2')}</option>
            <option value="5+">{t('exp3')}</option>
          </select>
          {errors.experience && (
            <p className="text-[11px] text-red-600 mt-1">{errors.experience.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="cand-qualification" className="block text-xs font-semibold text-slate-700 mb-1">
            {t('qualification')}
          </label>
          <select
            id="cand-qualification"
            {...register('qualification')}
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-slate-50/50 text-xs focus:outline-hidden focus:ring-2 focus:ring-[#1E5AA8] transition-colors"
          >
            <option value="">{t('qualificationSelect')}</option>
            <option value="school">{t('qualSchool')}</option>
            <option value="12th">{t('qual12th')}</option>
            <option value="iti_diploma">{t('qualIti')}</option>
            <option value="graduate_above">{t('qualGrad')}</option>
          </select>
        </div>
      </div>

      {/* Resume File Upload (Optional) */}
      <div>
        <label className="block text-xs font-semibold text-slate-700 mb-1">
          {t('resume')}
        </label>
        <div className="border-2 border-dashed border-slate-300 rounded-xl p-5 text-center bg-slate-50/40 hover:bg-slate-50 transition-colors">
          <input
            key={fileInputKey}
            type="file"
            accept=".pdf,application/pdf"
            onChange={handleFileChange}
            className="hidden"
            id="cand-resume-file"
          />
          {!selectedFile ? (
            <label htmlFor="cand-resume-file" className="cursor-pointer block">
              <UploadCloud className="w-8 h-8 text-slate-400 mx-auto mb-2" />
              <p className="text-xs font-medium text-slate-700">Click to upload your resume</p>
              <p className="text-[11px] text-slate-500 mt-0.5">{t('resumeHint')}</p>
            </label>
          ) : (
            <div className="flex items-center justify-between bg-white p-3 rounded-lg border border-slate-200 max-w-md mx-auto">
              <div className="flex items-center gap-2.5 truncate">
                <FileText className="w-5 h-5 text-[#1E5AA8] shrink-0" />
                <span className="text-xs font-medium text-slate-800 truncate">{selectedFile.name}</span>
                <span className="text-[10px] text-slate-400">({(selectedFile.size / 1024 / 1024).toFixed(2)} MB)</span>
              </div>
              <button
                type="button"
                onClick={removeFile}
                className="text-slate-400 hover:text-red-600 transition-colors p-1"
                aria-label="Remove file"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
        {fileError && <p className="text-[11px] text-red-600 mt-1">{fileError}</p>}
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
            {t('consentCandidate')} <span className="text-red-500">*</span>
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
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3 rounded-lg bg-[#0B2D4F] hover:bg-[#1E5AA8] text-white text-xs font-semibold transition-all shadow-sm hover:shadow-md disabled:opacity-70 disabled:cursor-not-allowed"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>{t('submitting')}</span>
          </>
        ) : (
          <span>{t('submitApplication')}</span>
        )}
      </button>
    </form>
  );
}
