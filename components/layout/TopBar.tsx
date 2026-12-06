import { useTranslations } from 'next-intl';
import { MapPin, Mail, Phone } from 'lucide-react';
import LanguageSwitcher from './LanguageSwitcher';

export default function TopBar() {
  const t = useTranslations('brand');

  return (
    <div className="bg-[#071E36] text-slate-300 text-xs border-b border-slate-700/60 hidden sm:block">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-4 sm:gap-6">
          <div className="flex items-center gap-1.5 text-slate-300">
            <MapPin className="w-3.5 h-3.5 text-[#F5A623] shrink-0" />
            <span className="truncate">{t('addressShort')}</span>
          </div>
          <a
            href={`mailto:${t('email')}`}
            className="flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors"
          >
            <Mail className="w-3.5 h-3.5 text-[#F5A623] shrink-0" />
            <span className="truncate">{t('email')}</span>
          </a>
          <a
            href={`tel:${t('phone1').replace(/\s+/g, '')}`}
            className="hidden md:flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-[#F5A623] shrink-0" />
            <span>{t('phone1')}</span>
          </a>
        </div>
        <div className="flex items-center gap-3">
          <LanguageSwitcher />
        </div>
      </div>
    </div>
  );
}

