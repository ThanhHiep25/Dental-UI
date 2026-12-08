'use client';

import React, { useState } from 'react';
import { CircleCheck, CalendarClockIcon } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import AppointmentModal from '@/component/model/Appointment';

const PorcelainVeneer: React.FC = () => {
  const [open, setOpen] = useState(false);
  const { t } = useTranslation();

  const handleBookAppointment = () => {
    setOpen(true);
  };

  const fitItems = ['veneer_fit_1', 'veneer_fit_2', 'veneer_fit_3', 'veneer_fit_4'];

  const advantages = [
    { id: 1, labelKey: 'veneer_adv_1_label', descKey: 'veneer_adv_1_desc' },
    { id: 2, labelKey: 'veneer_adv_2_label', descKey: 'veneer_adv_2_desc' },
    { id: 3, labelKey: 'veneer_adv_3_label', descKey: 'veneer_adv_3_desc' },
    { id: 4, labelKey: 'veneer_adv_4_label', descKey: 'veneer_adv_4_desc' },
    { id: 5, labelKey: 'veneer_adv_5_label', descKey: 'veneer_adv_5_desc' },
    { id: 6, labelKey: 'veneer_adv_6_label', descKey: 'veneer_adv_6_desc' },
    { id: 7, labelKey: 'veneer_adv_7_label', descKey: 'veneer_adv_7_desc' },
  ];

  return (
    <div className="w-full bg-white">
      {/* Section 1: Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-6 space-y-5"
        >
          <span className="inline-block px-3.5 py-1 rounded-full bg-teal-50 border border-teal-100 text-teal-700 text-xs sm:text-sm font-semibold">
            {t('porcelain_veneer')}
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight bg-gradient-to-r from-sky-700 via-teal-600 to-cyan-500 bg-clip-text text-transparent text-balance">
            {t('veneer_hero_title')}
          </h1>
          <p className="text-gray-600 text-base sm:text-lg leading-relaxed text-pretty max-w-prose">
            {t('veneer_hero_desc')}
          </p>
          <button
            type="button"
            onClick={handleBookAppointment}
            className="inline-flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-700 text-white text-sm sm:text-base font-semibold py-3.5 px-6 rounded-xl shadow-sm transition-colors cursor-pointer"
          >
            <CalendarClockIcon className="w-5 h-5" />
            <span>{t('book_appointment_free')}</span>
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-6 rounded-3xl overflow-hidden border border-teal-100 shadow-xl bg-gray-100 aspect-[4/3]"
        >
          <img
            className="w-full h-full object-cover"
            src="/IMGServices/Veneers-compressed.jpg.webp"
            alt={t('porcelain_veneer')}
          />
        </motion.div>
      </section>

      {/* Section 2: Are you a candidate? */}
      <section className="py-16 sm:py-24 bg-gradient-to-b from-slate-50/80 to-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 text-balance">
              {t('veneer_fit_title')}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4"
            >
              <div className="overflow-hidden rounded-2xl border border-teal-100 shadow-md bg-gray-100 aspect-[16/10]">
                <img
                  src="/IMGServices/porcelain_veneer/whitening-choosing-compressed.jpg"
                  alt={t('porcelain_veneer')}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="overflow-hidden rounded-2xl border border-teal-100 shadow-md bg-gray-100 aspect-[16/10]">
                <img
                  src="/IMGServices/porcelain_veneer/whitening-mirror2-compressed.jpg"
                  alt={t('porcelain_veneer')}
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:col-span-7 space-y-6"
            >
              <p className="text-gray-600 text-base sm:text-lg leading-relaxed text-pretty">
                {t('veneer_fit_desc')}
              </p>

              <div className="space-y-3">
                <p className="font-bold text-gray-900 text-base sm:text-lg">
                  {t('veneer_fit_list_title')}
                </p>
                <ul className="space-y-2.5">
                  {fitItems.map((key) => (
                    <li key={key} className="flex items-center gap-3 text-gray-700 text-sm sm:text-base font-medium">
                      <CircleCheck className="w-5 h-5 text-teal-600 shrink-0" />
                      <span>{t(key)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleBookAppointment}
                  className="inline-flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-700 text-white text-sm sm:text-base font-semibold py-3.5 px-6 rounded-xl shadow-sm transition-colors cursor-pointer"
                >
                  <CalendarClockIcon className="w-5 h-5" />
                  <span>{t('book_appointment_free')}</span>
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section 3: Key Advantages */}
      <section className="py-16 sm:py-24 bg-gradient-to-b from-sky-50/60 to-white border-t border-teal-100/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-sky-700 via-teal-600 to-cyan-500 bg-clip-text text-transparent text-balance mb-3">
              {t('veneer_adv_title')}
            </h2>
            <p className="text-gray-600 text-sm sm:text-base text-pretty">
              {t('veneer_adv_subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {advantages.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
                className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm hover:shadow-md hover:border-teal-200 transition-all duration-200 flex items-start gap-3.5"
              >
                <CircleCheck className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-gray-900 mb-1">
                    {t(item.labelKey)}
                  </h3>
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
        defaultServiceSlug="Dán sứ Veneer"
      />
    </div>
  );
};

export default PorcelainVeneer;
