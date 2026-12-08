'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { ArrowLeft, CalendarClockIcon } from 'lucide-react';
import AppointmentModal from '@/component/model/Appointment';

export interface PricingCell {
  key?: string;
  literal?: string;
  isPrice?: boolean;
}

export interface PricingSection {
  id: string;
  titleKey?: string;
  descKey?: string;
  headers: string[];
  rows: { id: string; cells: PricingCell[] }[];
}

interface PricingPageLayoutProps {
  titleKey: string;
  introKey?: string;
  imageSrc?: string;
  sections: PricingSection[];
  noteKey?: string;
  defaultServiceSlug?: string;
}

const pricingNavLinks = [
  { labelKey: 'dental_exam_pricing', path: '/pages/pricing/dental_exam_pricing' },
  { labelKey: 'veneer_porcelain_pricing', path: '/pages/pricing/veneer_porcelain_pricing' },
  { labelKey: 'minor_surgery_pricing', path: '/pages/pricing/minor_surgery_pricing' },
  { labelKey: 'orthodontic_pricing', path: '/pages/pricing/orthodontic_pricing' },
  { labelKey: 'children_dental_pricing', path: '/pages/pricing/children_dental_pricing' },
  { labelKey: 'implant_surgery_pricing', path: '/pages/pricing/implant_surgery_pricing' },
  { labelKey: 'fixed_removable_prosthetics_pricing', path: '/pages/pricing/fixed_removable_prosthetics_pricing' },
];

const PricingPageLayout: React.FC<PricingPageLayoutProps> = ({
  titleKey,
  introKey,
  imageSrc,
  sections,
  noteKey = 'bottom_title',
  defaultServiceSlug,
}) => {
  const { t } = useTranslation();
  const pathname = usePathname();
  const [openModal, setOpenModal] = useState(false);

  return (
    <div className="w-full bg-white">
      {/* Header / Intro */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 sm:py-16">
        <div className="mb-6">
          <Link
            href="/pages/pricing"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-teal-600 hover:text-teal-700 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t('pricing_back_to_all')}</span>
          </Link>
        </div>

        <div className={`grid grid-cols-1 ${imageSrc ? 'lg:grid-cols-12 gap-8 lg:gap-12 items-center' : ''}`}>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className={`${imageSrc ? 'lg:col-span-7' : 'max-w-3xl'} space-y-5`}
          >
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight bg-gradient-to-r from-sky-700 via-teal-600 to-cyan-500 bg-clip-text text-transparent text-balance">
              {t(titleKey)}
            </h1>
            {introKey && (
              <p className="text-gray-600 text-base sm:text-lg leading-relaxed text-pretty">
                {t(introKey)}
              </p>
            )}
            <button
              type="button"
              onClick={() => setOpenModal(true)}
              className="inline-flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-700 text-white text-sm sm:text-base font-semibold py-3 px-6 rounded-xl shadow-sm transition-colors cursor-pointer"
            >
              <CalendarClockIcon className="w-5 h-5" />
              <span>{t('book_appointment_free')}</span>
            </button>
          </motion.div>

          {imageSrc && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-5 rounded-3xl overflow-hidden border border-teal-100 shadow-lg bg-gray-100 aspect-[16/10]"
            >
              <img src={imageSrc} alt={t(titleKey)} className="w-full h-full object-cover" />
            </motion.div>
          )}
        </div>

        {/* Category switcher pills */}
        <div className="flex flex-wrap gap-2 mt-8 pt-6 border-t border-gray-100">
          {pricingNavLinks.map((item) => {
            const isActive = pathname === item.path;
            return (
              <Link
                key={item.path}
                href={item.path}
                className={`px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium border transition-colors ${
                  isActive
                    ? 'bg-teal-600 text-white border-teal-600 shadow-sm'
                    : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-teal-50 hover:text-teal-700 hover:border-teal-200'
                }`}
              >
                {t(item.labelKey)}
              </Link>
            );
          })}
        </div>
      </section>

      {/* Price Tables */}
      <section className="py-14 sm:py-20 bg-gradient-to-b from-slate-50/80 to-white border-t border-gray-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {sections.map((section, idx) => {
            const colCount = section.headers.length;
            return (
              <motion.div
                key={section.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.45, delay: idx * 0.04 }}
                className="space-y-4"
              >
                {section.titleKey && (
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
                    {t(section.titleKey)}
                  </h2>
                )}

                <div className="rounded-2xl border border-gray-200/80 bg-white shadow-sm overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[480px]">
                    <thead>
                      <tr className="bg-teal-600 text-white text-xs sm:text-sm font-semibold uppercase tracking-wider">
                        {section.headers.map((headerKey, hIdx) => (
                          <th
                            key={`${section.id}-h-${hIdx}`}
                            className={`px-5 py-4 ${
                              hIdx === 0
                                ? colCount === 2
                                  ? 'w-2/3'
                                  : ''
                                : 'text-center border-l border-teal-500/40'
                            }`}
                          >
                            {t(headerKey)}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {section.rows.map((row) => (
                        <tr key={row.id} className="odd:bg-white even:bg-slate-50/60">
                          {row.cells.map((cell, cIdx) => {
                            const content = cell.key ? t(cell.key) : cell.literal ?? '';
                            return (
                              <td
                                key={`${row.id}-c-${cIdx}`}
                                className={`px-5 py-4 text-sm sm:text-base ${
                                  cIdx === 0
                                    ? 'font-medium text-gray-800'
                                    : cell.isPrice
                                      ? 'text-center font-bold text-teal-700 whitespace-nowrap'
                                      : 'text-center text-gray-600'
                                }`}
                              >
                                {content}
                              </td>
                            );
                          })}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {section.descKey && (
                  <p className="text-sm text-gray-600 leading-relaxed text-pretty">
                    {t(section.descKey)}
                  </p>
                )}
              </motion.div>
            );
          })}

          {/* Bottom note & CTA */}
          {noteKey && (
            <div className="pt-8 border-t border-gray-200/80 text-center space-y-6">
              <p className="text-sm sm:text-base text-gray-500 max-w-2xl mx-auto leading-relaxed text-pretty">
                {t(noteKey)}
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
          )}
        </div>
      </section>

      <AppointmentModal
        isOpen={openModal}
        onClose={() => setOpenModal(false)}
        defaultTab="appointment"
        defaultServiceSlug={defaultServiceSlug}
      />
    </div>
  );
};

export default PricingPageLayout;
