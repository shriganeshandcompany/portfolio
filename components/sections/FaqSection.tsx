import { useLocale } from 'next-intl';
import { HelpCircle, ChevronDown } from 'lucide-react';

export default function FaqSection() {
  const locale = useLocale();
  const isHi = locale === 'hi';

  const faqs = isHi
    ? [
        {
          q: 'श्री गणेश एंड कंपनी किस प्रकार की मैनपावर सेवाएं प्रदान करती है?',
          a: 'श्री गणेश एंड कंपनी ग्लास सेक्टर, यूपीवीसी एवं एल्युमिनियम डोर, और पेपर उद्योगों के लिए कुशल (CNC ऑपरेटर, वेल्डर, फैब्रिकेटर), अर्ध-कुशल (मशीन हेल्पर, पैकेजिंग), अकुशल श्रमिक और आधिकारिक प्रशासनिक स्टाफ (स्टोर कीपर, डिस्पैच क्लर्क, अकाउंट्स असिस्टेंट) उपलब्ध कराती है।',
        },
        {
          q: 'क्या नौकरी के लिए उम्मीदवारों से कोई शुल्क लिया जाता है?',
          a: 'कदापि नहीं। श्री गणेश एंड कंपनी उम्मीदवारों से किसी भी प्रकार का रजिस्ट्रेशन, इंटरव्यू या कमीशन शुल्क नहीं लेती है। उम्मीदवारों के लिए रजिस्ट्रेशन पूरी तरह से निःशुल्क है।',
        },
        {
          q: 'श्री गणेश एंड कंपनी का कार्यालय कहां स्थित है और किन क्षेत्रों में सेवाएं दी जाती हैं?',
          a: 'हमारा मुख्य कार्यालय प्लॉट नं. 12 एवं 12A, केशवकुंज, गोविंदपुरम, गाज़ियाबाद (पिन 201013), उत्तर प्रदेश में स्थित है। हम गाज़ियाबाद, नोएडा, ग्रेटर नोएडा, दिल्ली एनसीआर और पूरे उत्तर भारत के प्रमुख औद्योगिक क्लस्टरों में सेवाएं प्रदान करते हैं।',
        },
        {
          q: 'क्या आपकी कंपनी वैधानिक नियमों और सुरक्षा मानकों का पालन करती है?',
          a: 'हाँ, हम सभी लागू श्रम विनियमों, न्यूनतम वेतन मानकों, ईपीएफ/ईएसआईसी अनुपालन और प्लांट सुरक्षा नियमों (अनिवार्य पीपीई किट और सुरक्षा ब्रीफिंग) का 100% अनुपालन सुनिश्चित करते हैं।',
        },
      ]
    : [
        {
          q: 'What manpower staffing services does Shri Ganesh and Company provide?',
          a: 'We provide skilled personnel (CNC/VMC machine operators, certified welders, glass cutting specialists), semi-skilled helpers, unskilled labor, and official administrative staff (store keepers, dispatch coordinators, site supervisors) with focus on Glass, UPVC & Aluminium Door, and Paper industries.',
        },
        {
          q: 'Do job seekers have to pay any registration fees for placements?',
          a: 'Absolutely not. Shri Ganesh and Company never charges job seekers any registration fee, interview fee, or placement commission. Job registration is 100% free.',
        },
        {
          q: 'Where is your office located and what geographic areas are served?',
          a: 'Our registered office is at Plot No. 12 & 12A, Keshavkunj, Govindpuram, Ghaziabad, PIN 201013, Uttar Pradesh, India. We actively serve manufacturing zones across Ghaziabad, Noida, Greater Noida, Delhi NCR, and Northern India industrial corridors.',
        },
        {
          q: 'Does the company guarantee statutory labor and factory safety compliance?',
          a: 'Yes. All workforce deployments adhere strictly to factory safety protocols, mandatory PPE gear, statutory labor regulations, and transparent wage distribution.',
        },
      ];

  return (
    <section className="py-16 sm:py-20 bg-slate-50 border-t border-slate-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#1E5AA8] uppercase tracking-wider bg-blue-50 px-3 py-1 rounded-full mb-3">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>{isHi ? 'प्रायः पूछे जाने वाले प्रश्न' : 'Frequently Asked Questions'}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B2D4F] tracking-tight">
            {isHi ? 'अक्सर पूछे जाने वाले सवाल (FAQ)' : 'Direct Answers & Essential Information'}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-2">
            {isHi
              ? 'श्री गणेश एंड कंपनी की कार्यप्रणाली, स्थान और सेवाओं से संबंधित महत्वपूर्ण जानकारी।'
              : 'Key insights into our industrial staffing operations, compliance, and location.'}
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq) => (
            <details
              key={faq.q}
              className="group bg-white rounded-xl border border-slate-200/90 p-5 shadow-2xs open:ring-1 open:ring-[#1E5AA8] transition-all"
            >
              <summary className="flex items-center justify-between cursor-pointer list-none text-sm font-bold text-[#0B2D4F]">
                <span>{faq.q}</span>
                <ChevronDown className="w-4 h-4 text-slate-400 group-open:rotate-180 transition-transform shrink-0 ml-3" />
              </summary>
              <p className="text-xs text-slate-600 mt-3 pt-3 border-t border-slate-100 leading-relaxed">
                {faq.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

