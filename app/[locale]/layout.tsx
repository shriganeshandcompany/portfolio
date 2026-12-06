import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { routing } from '@/i18n/routing';
import { inter, notoDevanagari } from '@/lib/fonts';
import TopBar from '@/components/layout/TopBar';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import JsonLd from '@/components/seo/JsonLd';
import '../globals.css';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isHi = locale === 'hi';
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://shri-ganesh-company.vercel.app';

  const title = isHi
    ? 'श्री गणेश एंड कंपनी | विनिर्माण उद्योगों के लिए मैनपावर एवं स्टाफिंग समाधान गाज़ियाबाद'
    : 'Shri Ganesh and Company | Manpower & Staffing Solutions for Manufacturing | Ghaziabad';

  const description = isHi
    ? 'ग्लास, यूपीवीसी एवं एल्युमिनियम डोर, और पेपर उद्योगों के लिए कुशल, अर्ध-कुशल एवं ऑफिशियल स्टाफिंग प्रदाता। गोविंदपुरम, गाज़ियाबाद, दिल्ली एनसीआर।'
    : 'Trusted manpower and official staffing partner for manufacturing businesses specializing in Glass, UPVC & Aluminium Door, and Paper industries. Govindpuram, Ghaziabad, Delhi NCR.';

  const keywords = isHi
    ? [
        'मैनपावर सप्लायर गाजियाबाद',
        'औद्योगिक स्टाफिंग उत्तर प्रदेश',
        'ग्लास उद्योग श्रमिक',
        'यूपीवीसी डोर तकनीशियन',
        'कागज़ मिल मैनपावर',
        'फैक्ट्री लेबर कांट्रैक्टर दिल्ली एनसीआर',
        'श्री गणेश एंड कंपनी',
      ]
    : [
        'manpower supply Ghaziabad',
        'manufacturing staffing Uttar Pradesh',
        'glass industry workforce India',
        'UPVC aluminium door fabrication staff',
        'paper mill labor contractors',
        'industrial manpower Delhi NCR Noida',
        'factory staff placement agency',
        'Shri Ganesh and Company',
      ];

  return {
    title,
    description,
    keywords,
    metadataBase: new URL(siteUrl),
    alternates: {
      canonical: `/${locale}`,
      languages: {
        en: '/en',
        hi: '/hi',
      },
    },
    openGraph: {
      title,
      description,
      url: `/${locale}`,
      siteName: isHi ? 'श्री गणेश एंड कंपनी' : 'Shri Ganesh and Company',
      locale: isHi ? 'hi_IN' : 'en_IN',
      type: 'website',
      images: [
        {
          url: '/images/hero-industrial.jpg',
          width: 1200,
          height: 630,
          alt: 'Shri Ganesh and Company Industrial Manpower Staffing',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['/images/hero-industrial.jpg'],
    },
    icons: {
      icon: '/brand/ganesh-circle.jpg',
      apple: '/brand/ganesh-circle.jpg',
    },
    other: {
      'geo.region': 'IN-UP',
      'geo.placename': 'Govindpuram, Ghaziabad, Uttar Pradesh, India',
      'geo.position': '28.6946;77.4878',
      'ICBM': '28.6946, 77.4878',
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as 'en' | 'hi')) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <html
      lang={locale}
      className={`${inter.variable} ${notoDevanagari.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#17212B]">
        <JsonLd locale={locale} />
        <NextIntlClientProvider messages={messages}>
          <TopBar />
          <Header />
          <main className="flex-grow">{children}</main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
