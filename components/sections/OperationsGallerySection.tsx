import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { Camera } from 'lucide-react';

export default function OperationsGallerySection() {
  const t = useTranslations('home.gallery');

  const galleryItems = [
    {
      key: 'op1',
      src: '/images/operations/op-1-cnc-glass-cutting.jpg',
      title: t('items.op1'),
      category: t('categories.glass'),
    },
    {
      key: 'op2',
      src: '/images/operations/op-2-glass-warehouse.jpg',
      title: t('items.op2'),
      category: t('categories.glass'),
    },
    {
      key: 'op3',
      src: '/images/operations/op-3-glass-plant-floor.jpg',
      title: t('items.op3'),
      category: t('categories.glass'),
    },
    {
      key: 'op4',
      src: '/images/operations/op-4-glass-dispatch.jpg',
      title: t('items.op4'),
      category: t('categories.logistics'),
    },
    {
      key: 'op5',
      src: '/images/operations/op-5-upvc-plant.jpg',
      title: t('items.op5'),
      category: t('categories.upvc'),
    },
    {
      key: 'op6',
      src: '/images/operations/op-6-upvc-assembly.jpg',
      title: t('items.op6'),
      category: t('categories.upvc'),
    },
    {
      key: 'op7',
      src: '/images/operations/op-7-upvc-windows.jpg',
      title: t('items.op7'),
      category: t('categories.upvc'),
    },
    {
      key: 'op8',
      src: '/images/operations/op-8-aluminium-doors.jpg',
      title: t('items.op8'),
      category: t('categories.upvc'),
    },
    {
      key: 'op9',
      src: '/images/operations/op-9-packaging-line.jpg',
      title: t('items.op9'),
      category: t('categories.packaging'),
    },
  ];

  return (
    <section className="py-16 sm:py-20 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#1E5AA8] uppercase tracking-wider bg-blue-50 px-3 py-1 rounded-full mb-3">
            <Camera className="w-3.5 h-3.5" />
            <span>{t('badge')}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B2D4F] tracking-tight">
            {t('title')}
          </h2>
          <p className="text-sm text-slate-600 mt-2">
            {t('subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryItems.map((item) => (
            <div
              key={item.key}
              className="group relative bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-2xs hover:shadow-md transition-all duration-200"
            >
              <div className="relative h-60 w-full overflow-hidden bg-slate-100">
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071E36]/80 via-transparent to-transparent" />
                <div className="absolute top-3 left-3 bg-[#0B2D4F]/90 backdrop-blur-xs text-[#F5A623] text-[10px] font-bold px-2.5 py-1 rounded-full border border-white/20">
                  {item.category}
                </div>
                <div className="absolute bottom-3 left-4 right-4">
                  <p className="text-xs sm:text-sm font-semibold text-white leading-snug">
                    {item.title}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
