import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { Building2, ExternalLink } from 'lucide-react';

export default function PartnersSection() {
  const t = useTranslations('home.partners');

  const partners = [
    {
      key: 'shankar1',
      name: t('items.shankar1.name'),
      tag: t('items.shankar1.tag'),
      logo: '/images/partners/shankar-glass.png',
      url: 'https://www.shankarglass.com/',
    },
    {
      key: 'shankar2',
      name: t('items.shankar2.name'),
      tag: t('items.shankar2.tag'),
      logo: '/images/partners/shankar-glass.png',
      url: 'https://www.shankarglass.com/',
    },
    {
      key: 'sheetal',
      name: t('items.sheetal.name'),
      tag: t('items.sheetal.tag'),
      logo: '/images/partners/sheetal-mercantile.gif',
      url: 'https://sheetalmercantileindia.com/',
    },
    {
      key: 'birkan',
      name: t('items.birkan.name'),
      tag: t('items.birkan.tag'),
      logo: '/images/partners/birkan-engineering.png',
      url: 'https://birkanengg.com/',
    },
    {
      key: 'vdhOrganics',
      name: t('items.vdhOrganics.name'),
      tag: t('items.vdhOrganics.tag'),
      logo: '/images/partners/vdh-organics.png',
      url: 'https://www.vdhthymol.com/',
    },
    {
      key: 'vdhAreochem',
      name: t('items.vdhAreochem.name'),
      tag: t('items.vdhAreochem.tag'),
      logo: '/images/partners/vdh-organics.png',
      url: 'https://www.vdhchemtech.com/',
    },
  ];

  return (
    <section className="py-16 sm:py-20 bg-white border-t border-slate-200">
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {partners.map((partner) => (
            <a
              key={partner.key}
              href={partner.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-slate-50/70 hover:bg-white rounded-2xl border border-slate-200/90 hover:border-[#1E5AA8]/50 p-6 shadow-2xs hover:shadow-md transition-all duration-200 flex flex-col justify-between focus:outline-hidden focus:ring-2 focus:ring-[#1E5AA8]"
            >
              <div className="relative h-28 w-full bg-white rounded-xl border border-slate-100 flex items-center justify-center p-4 mb-4 overflow-hidden">
                <Image
                  src={partner.logo}
                  alt={partner.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  unoptimized={partner.logo.endsWith('.gif')}
                  className="object-contain p-3 transition-transform duration-200 group-hover:scale-105"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-sm font-bold text-[#0B2D4F] leading-snug group-hover:text-[#1E5AA8] transition-colors">
                    {partner.name}
                  </h3>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#1E5AA8] shrink-0 mt-0.5 transition-colors" />
                </div>
                <div className="inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-500">
                  <Building2 className="w-3.5 h-3.5 text-[#F5A623] shrink-0" />
                  <span>{partner.tag}</span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
