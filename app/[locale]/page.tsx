import { setRequestLocale } from 'next-intl/server';
import HeroSection from '@/components/sections/HeroSection';
import StatsSection from '@/components/sections/StatsSection';
import ExpertiseSection from '@/components/sections/ExpertiseSection';
import ServicesSection from '@/components/sections/ServicesSection';
import ProcessSection from '@/components/sections/ProcessSection';
import PartnersSection from '@/components/sections/PartnersSection';
import OperationsGallerySection from '@/components/sections/OperationsGallerySection';
import FaqSection from '@/components/sections/FaqSection';
import JobBannerSection from '@/components/sections/JobBannerSection';

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <HeroSection />
      <StatsSection />
      <ExpertiseSection />
      <ServicesSection />
      <ProcessSection />
      <PartnersSection />
      <OperationsGallerySection />
      <FaqSection />
      <JobBannerSection />
    </>
  );
}
