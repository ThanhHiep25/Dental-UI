'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, CalendarClockIcon, CircleCheck } from 'lucide-react';
import AppointmentModal from '@/component/model/Appointment';

interface ServiceHighlight {
  titleKey: string;
  descKey: string;
}

interface ServiceSimpleLayoutProps {
  badgeKey: string;
  titleKey: string;
  descKey: string;
  imageSrc: string;
  highlights: ServiceHighlight[];
  defaultServiceSlug: string;
}

const ServiceSimpleLayout: React.FC<ServiceSimpleLayoutProps> = ({
  badgeKey,
  titleKey,
  descKey,
  imageSrc,
  highlights,
  defaultServiceSlug,
}) => {
  const [open, setOpen] = useState(false);
  const { t } = useTranslation();

  return (
    <div className="w-full bg-white">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 sm:py-16">
        <div className="mb-6">
          <Link
            href="/pages/services"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-teal-600 hover:text-teal-700 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t('svc_back_to_all')}</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 space-y-5"
          >
            <span className="inline-block px-3.5 py-1 rounded-full bg-teal-50 border border-teal-100 text-teal-700 text-xs sm:text-sm font-semibold">
              {t(badgeKey)}
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight bg-gradient-to-r from-sky-700 via-teal-600 to-cyan-500 bg-clip-text text-transparent text-balance">
              {t(titleKey)}
            </h1>
            <p className="text-gray-600 text-base sm:text-lg leading-relaxed text-pretty max-w-prose">
              {t(descKey)}
            </p>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="inline-flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-700 text-white text-sm sm:text-base font-semibold py-3.5 px-6 rounded-xl shadow-sm transition-colors cursor-pointer"
            >
              <CalendarClockIcon className="w-5 h-5" />
              <span>{t('book_appointment_free')}</span>
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 rounded-3xl overflow-hidden border border-teal-100 shadow-xl bg-gray-100 aspect-[4/3]"
          >
            <img
              src={imageSrc}
              alt={t(badgeKey)}
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* Key Highlights */}
      <section className="py-14 sm:py-20 bg-gradient-to-b from-slate-50/80 to-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {highlights.map((item, idx) => (
              <motion.div
                key={item.titleKey}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm hover:shadow-md hover:border-teal-200 transition-all duration-200 flex items-start gap-3.5"
              >
                <CircleCheck className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-gray-900 mb-1.5">
                    {t(item.titleKey)}
                  </h2>
                  <p className="text-sm text-gray-600 leading-relaxed text-pretty">
                    {t(item.descKey)}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <AppointmentModal
        isOpen={open}
        onClose={() => setOpen(false)}
        defaultTab="appointment"
        defaultServiceSlug={defaultServiceSlug}
      />
    </div>
  );
};

export default ServiceSimpleLayout;
