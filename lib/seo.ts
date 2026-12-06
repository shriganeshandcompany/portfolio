export function getLocalBusinessSchema(locale: string) {
  const isHi = locale === 'hi';
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.shriganeshandcompany.in';

  return {
    '@context': 'https://schema.org',
    '@type': ['EmploymentAgency', 'LocalBusiness'],
    '@id': `${baseUrl}/#organization`,
    name: isHi ? 'श्री गणेश एंड कंपनी' : 'Shri Ganesh and Company',
    alternateName: isHi ? 'Shri Ganesh and Company' : 'श्री गणेश एंड कंपनी',
    description: isHi
      ? 'ग्लास, यूपीवीसी एवं एल्युमिनियम डोर, और पेपर उद्योगों के लिए विश्वसनीय मैनपावर एवं ऑफिशियल स्टाफिंग पार्टनर।'
      : 'Trusted manpower and official staffing partner for manufacturing businesses specializing in Glass, UPVC & Aluminium Door, and Paper industries.',
    url: `${baseUrl}/${locale}`,
    logo: `${baseUrl}/brand/logo.svg`,
    image: `${baseUrl}/images/hero-industrial.jpg`,
    telephone: ['+91-9354634515', '+91-9450011337'],
    email: 'shriganeshandcompany.337@gmail.com',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Plot No. 12 & 12A, Keshavkunj, Govindpuram',
      addressLocality: 'Ghaziabad',
      addressRegion: 'Uttar Pradesh',
      postalCode: '201013',
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 28.6946,
      longitude: 77.4878,
    },
    areaServed: [
      { '@type': 'AdministrativeArea', name: 'Ghaziabad' },
      { '@type': 'AdministrativeArea', name: 'Noida' },
      { '@type': 'AdministrativeArea', name: 'Greater Noida' },
      { '@type': 'AdministrativeArea', name: 'Delhi NCR' },
      { '@type': 'AdministrativeArea', name: 'Uttar Pradesh' },
      { '@type': 'Country', name: 'India' },
    ],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
        ],
        opens: '09:00',
        closes: '19:00',
      },
    ],
    priceRange: '₹₹',
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: isHi ? 'स्टाफिंग सेवाएं' : 'Staffing & Manpower Services',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: isHi ? 'कुशल मैनपावर आपूर्ति' : 'Skilled Industrial Manpower Supply',
            description: 'CNC operators, welders, fabricators, and glass processing specialists.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: isHi ? 'ऑफिशियल स्टाफ प्लेसमेंट' : 'Official & Administrative Staff Placement',
            description: 'Store keepers, inventory supervisors, dispatch clerks, and accounts staff.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: isHi ? 'यूपीवीसी एवं एल्युमिनियम डोर वर्कफ़ोर्स' : 'UPVC & Aluminium Door Workforce',
            description: 'Fabrication, assembly line, and installation technicians.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: isHi ? 'पेपर उद्योग मैनपावर' : 'Paper Industries Manpower',
            description: 'Paper mill processing, pulp handling, and packaging labour.',
          },
        },
      ],
    },
  };
}

export function getFaqSchema(locale: string) {
  const isHi = locale === 'hi';

  const faqs = isHi
    ? [
        {
          q: 'श्री गणेश एंड कंपनी किस प्रकार की मैनपावर सेवाएं प्रदान करती है?',
          a: 'श्री गणेश एंड कंपनी ग्लास सेक्टर, यूपीवीसी एवं एल्युमिनियम डोर, और पेपर उद्योगों के लिए कुशल, अर्ध-कुशल, अकुशल श्रमिक और कार्यालय/प्रशासनिक कर्मचारी (जैसे स्टोर कीपर, डिस्पैच क्लर्क, अकाउंट्स असिस्टेंट) उपलब्ध कराती है।',
        },
        {
          q: 'क्या जॉब सीकर रजिस्ट्रेशन के लिए कोई शुल्क लिया जाता है?',
          a: 'नहीं, श्री गणेश एंड कंपनी उम्मीदवारों से किसी भी प्रकार का रजिस्ट्रेशन या इंटरव्यू शुल्क नहीं लेती है। उम्मीदवारों के लिए रजिस्ट्रेशन 100% निःशुल्क है।',
        },
        {
          q: 'श्री गणेश एंड कंपनी का कार्यालय कहां स्थित है?',
          a: 'कार्यालय प्लॉट नं. 12 एवं 12A, केशवकुंज, गोविंदपुरम, गाज़ियाबाद, पिन 201013, उत्तर प्रदेश में स्थित है। संपर्क सूत्र: +91 9354634515, +91 9450011337।',
        },
        {
          q: 'क्या कंपनी वैधानिक श्रम नियमों और सुरक्षा मानकों का पालन करती है?',
          a: 'हाँ, हम सभी लागू श्रम कानूनों, न्यूनतम वेतन दिशानिर्देशों और संयंत्र सुरक्षा मानकों (पीपीई किट, सुरक्षा ब्रीफिंग) का कड़ाई से पालन करते हैं।',
        },
      ]
    : [
        {
          q: 'What manpower staffing services does Shri Ganesh and Company provide?',
          a: 'Shri Ganesh and Company provides skilled, semi-skilled, and unskilled industrial manpower along with official/administrative staffing (store keepers, dispatch coordinators, accounts assistants) specializing in the Glass, UPVC & Aluminium Door, and Paper industries.',
        },
        {
          q: 'Do candidates have to pay any registration fees for job placement?',
          a: 'No. Shri Ganesh and Company never charges candidates any registration, interview, or placement fee. Registration is completely free.',
        },
        {
          q: 'Where is Shri Ganesh and Company located and which regions are served?',
          a: 'The office is located at Plot No. 12 & 12A, Keshavkunj, Govindpuram, Ghaziabad, PIN 201013, Uttar Pradesh, India. We serve manufacturing clusters across Ghaziabad, Noida, Greater Noida, Delhi NCR, and Northern India.',
        },
        {
          q: 'Does the company adhere to statutory labor regulations and factory safety?',
          a: 'Yes. All deployments strictly comply with statutory labor laws, transparent wage practices, and industrial shop-floor safety regulations including mandatory personal protective equipment (PPE).',
        },
      ];

  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
  };
}

