'use client';

import { useTransition } from 'react';
import { usePathname, useRouter } from '@/i18n/routing';
import { useLocale, useTranslations } from 'next-intl';
import { Globe } from 'lucide-react';

export default function LanguageSwitcher() {
  const t = useTranslations('nav');
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  const handleLanguageChange = (nextLocale: 'en' | 'hi') => {
    if (nextLocale === locale) return;
    startTransition(() => {
      router.replace(pathname, { locale: nextLocale });
    });
  };

  return (
    <div className="flex items-center gap-1.5 text-xs font-medium text-slate-700 bg-white/80 border border-slate-200 rounded-lg px-2.5 py-1.5 shadow-sm">
      <Globe className="w-3.5 h-3.5 text-[#1E5AA8]" />
      <span className="sr-only">{t('language')}</span>
      <button
        type="button"
        disabled={isPending}
        onClick={() => handleLanguageChange('en')}
        className={`px-1.5 py-0.5 rounded transition-colors ${
          locale === 'en'
            ? 'bg-[#0B2D4F] text-white font-semibold'
            : 'text-slate-600 hover:text-[#0B2D4F]'
        }`}
      >
        EN
      </button>
      <span className="text-slate-300">|</span>
      <button
        type="button"
        disabled={isPending}
        onClick={() => handleLanguageChange('hi')}
        className={`px-1.5 py-0.5 rounded transition-colors ${
          locale === 'hi'
            ? 'bg-[#0B2D4F] text-white font-semibold'
            : 'text-slate-600 hover:text-[#0B2D4F]'
        }`}
      >
        हिन्दी
      </button>
    </div>
  );
}

