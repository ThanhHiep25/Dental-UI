'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { CalendarClockIcon, ArrowUpRight } from 'lucide-react';
import AppointmentModal from '@/component/model/Appointment';

interface PriceRow {
  serviceKey: string;
  priceKey: string;
}

interface PriceSection {
  id: string;
  titleKey?: string;
  descKey?: string;
  rows: PriceRow[];
}

const Pricing: React.FC = () => {
  const { t } = useTranslation();
  const [openModal, setOpenModal] = useState(false);

  const pricingCategories = [
    { labelKey: 'dental_exam_pricing', path: '/pages/pricing/dental_exam_pricing' },
    { labelKey: 'veneer_porcelain_pricing', path: '/pages/pricing/veneer_porcelain_pricing' },
    { labelKey: 'minor_surgery_pricing', path: '/pages/pricing/minor_surgery_pricing' },
    { labelKey: 'orthodontic_pricing', path: '/pages/pricing/orthodontic_pricing' },
    { labelKey: 'children_dental_pricing', path: '/pages/pricing/children_dental_pricing' },
    { labelKey: 'implant_surgery_pricing', path: '/pages/pricing/implant_surgery_pricing' },
    { labelKey: 'fixed_removable_prosthetics_pricing', path: '/pages/pricing/fixed_removable_prosthetics_pricing' },
  ];

  const sections: PriceSection[] = [
    {
      id: 'exam',
      descKey: 'des_dental_exam1',
      rows: [{ serviceKey: 'dental_exam', priceKey: 'free' }],
    },
    {
      id: 'cleaning',
      titleKey: 'title_teeth_cleaning',
      descKey: 'des_teeth_cleaning1',
      rows: [
        { serviceKey: 'teeth_cleaning', priceKey: 'teeth_cleaning_price' },
        { serviceKey: 'teeth_cleaning_premium', priceKey: 'teeth_cleaning_premium_price' },
        { serviceKey: 'teeth_cleaning_under', priceKey: 'teeth_cleaning_under_price' },
      ],
    },
    {
      id: 'filling',
      titleKey: 'title_filling',
      descKey: 'des_filling',
      rows: [
        { serviceKey: 'filling_simple', priceKey: 'filling_simple_price' },
        { serviceKey: 'filling_complex', priceKey: 'filling_complex_price' },
      ],
    },
    {
      id: 'endodontic',
      titleKey: 'title_endodontic',
      descKey: 'des_endodontic',
      rows: [
        { serviceKey: 'endodontic_1', priceKey: 'endodontic_1_price' },
        { serviceKey: 'endodontic_2', priceKey: 'endodontic_2_price' },
        { serviceKey: 'endodontic_complex', priceKey: 'endodontic_complex_price' },
      ],
    },
    {
      id: 'extraction',
      titleKey: 'title_extraction',
      descKey: 'des_extraction',
      rows: [
        { serviceKey: 'extraction_multi_root', priceKey: 'extraction_multi_root_price' },
        { serviceKey: 'extraction_loose', priceKey: 'extraction_loose_price' },
      ],
    },
  ];

  return (
    <div className="w-full bg-white">
      {/* Hero / Intro */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-5 rounded-3xl overflow-hidden border border-teal-100 shadow-xl bg-gray-100 aspect-[4/3]"
        >
          <img
            src="/IMGPrice/img_title_kh.jpg"
            alt={t('Title_Price')}
            className="w-full h-full object-cover"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-7 space-y-5"
        >
          <span className="inline-block px-3.5 py-1 rounded-full bg-teal-50 border border-teal-100 text-teal-700 text-xs sm:text-sm font-semibold">
            {t('Pricing')}
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight bg-gradient-to-r from-sky-700 via-teal-600 to-cyan-500 bg-clip-text text-transparent text-balance">
            {t('Title_Price')}
          </h1>
          <p className="text-gray-600 text-base sm:text-lg leading-relaxed text-pretty">
            {t('Title_Content_Price')}
          </p>

          {/* Quick links to detailed pricing subpages */}
          <div className="flex flex-wrap gap-2 pt-2">
            {pricingCategories.map((cat) => (
              <Link
                key={cat.path}
                href={cat.path}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-gray-50 hover:bg-teal-50 border border-gray-200 hover:border-teal-200 text-xs sm:text-sm font-medium text-gray-700 hover:text-teal-700 transition-colors"
              >
                <span>{t(cat.labelKey)}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Price Tables */}
      <section className="py-16 sm:py-24 bg-gradient-to-b from-slate-50/80 to-white border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 text-balance">
              {t('table_price')}
            </h2>
          </div>

          <div className="space-y-12">
            {sections.map((section, idx) => (
              <motion.div
                key={section.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.04 }}
                className="space-y-4"
              >
                {section.titleKey && (
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-900">
                    {t(section.titleKey)}
                  </h3>
                )}

                <div className="rounded-2xl border border-gray-200/80 bg-white shadow-sm overflow-hidden">
                  <div className="grid grid-cols-12 bg-teal-600 text-white text-xs sm:text-sm font-semibold uppercase tracking-wider">
                    <div className="col-span-7 sm:col-span-8 px-5 sm:px-6 py-4">
                      {t('type_of_service')}
                    </div>
                    <div className="col-span-5 sm:col-span-4 px-4 sm:px-6 py-4 text-right border-l border-teal-500/40">
                      {t('price_of_service')}
                    </div>
                  </div>

                  <div className="divide-y divide-gray-100">
                    {section.rows.map((row) => (
                      <div
                        key={row.serviceKey}
                        className="grid grid-cols-12 items-center odd:bg-white even:bg-slate-50/60"
                      >
                        <div className="col-span-7 sm:col-span-8 px-5 sm:px-6 py-4 text-sm sm:text-base font-medium text-gray-800">
                          {t(row.serviceKey)}
                        </div>
                        <div className="col-span-5 sm:col-span-4 px-4 sm:px-6 py-4 text-right text-sm sm:text-base font-bold text-teal-700">
                          {t(row.priceKey)}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {section.descKey && (
                  <p className="text-sm text-gray-600 leading-relaxed text-pretty">
                    {t(section.descKey)}
                  </p>
                )}
              </motion.div>
            ))}
          </div>

          {/* Bottom note & CTA */}
          <div className="mt-14 pt-8 border-t border-gray-200/80 text-center space-y-6">
            <p className="text-sm sm:text-base text-gray-500 max-w-2xl mx-auto leading-relaxed text-pretty">
              {t('bottom_title')}
            </p>
            <button
              type="button"
              onClick={() => setOpenModal(true)}
              className="inline-flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-700 text-white text-sm sm:text-base font-semibold py-3.5 px-7 rounded-xl shadow-sm transition-colors cursor-pointer"
            >
              <CalendarClockIcon className="w-5 h-5" />
              <span>{t('book_appointment_free')}</span>
            </button>
          </div>
        </div>
      </section>

      <AppointmentModal
        isOpen={openModal}
        onClose={() => setOpenModal(false)}
        defaultTab="appointment"
      />
    </div>
  );
};

export default Pricing;
