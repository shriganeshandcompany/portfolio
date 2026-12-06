import { getLocalBusinessSchema, getFaqSchema } from '@/lib/seo';

export default function JsonLd({ locale }: { locale: string }) {
  const businessSchema = getLocalBusinessSchema(locale);
  const faqSchema = getFaqSchema(locale);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(businessSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema),
        }}
      />
    </>
  );
}

