'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { CalendarClockIcon } from 'lucide-react';
import AppointmentModal from '@/component/model/Appointment';

const InvisalignOrthodontics: React.FC = () => {
  const [open, setOpen] = useState(false);
  const { t } = useTranslation();

  const handleBookAppointment = () => {
    setOpen(true);
  };

  const cases = [
    {
      id: 1,
      image: '/IMGServices/invisalign_orthodontics/khopcanho_s1.png',
      labelKey: 'invis_case_1',
    },
    {
      id: 2,
      image: '/IMGServices/invisalign_orthodontics/rang-thua_s.png',
      labelKey: 'invis_case_2',
    },
    {
      id: 3,
      image: '/IMGServices/invisalign_orthodontics/khopcanchenchuc_s.png',
      labelKey: 'invis_case_3',
    },
    {
      id: 4,
      image: '/IMGServices/invisalign_orthodontics/khopcheo_s.png',
      labelKey: 'invis_case_4',
    },
    {
      id: 5,
      image: '/IMGServices/invisalign_orthodontics/khopcanho_s.png',
      labelKey: 'invis_case_5',
    },
    {
      id: 6,
      image: '/IMGServices/invisalign_orthodontics/khopbimom-cannguoc.png',
      labelKey: 'invis_case_6',
    },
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
            {t('invisalign_orthodontics')}
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight bg-gradient-to-r from-sky-700 via-teal-600 to-cyan-500 bg-clip-text text-transparent text-balance">
            {t('invis_hero_title')}
          </h1>
          <p className="text-gray-600 text-base sm:text-lg leading-relaxed text-pretty max-w-prose">
            {t('invis_hero_desc')}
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
          className="lg:col-span-6 rounded-3xl overflow-hidden border border-teal-100 shadow-xl bg-slate-950 aspect-[16/10]"
        >
          <video
            src="/IMGServices/invisalign_orthodontics/Camtu-Invisalign-compressed.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          />
        </motion.div>
      </section>

      {/* Section 2: Orthodontic Cases */}
      <section className="py-16 sm:py-24 bg-gradient-to-b from-slate-50/80 to-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 text-balance">
              {t('invis_need_title')}
            </h2>
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed text-pretty">
              {t('invis_need_desc')}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {cases.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="group bg-white rounded-2xl border border-gray-100 p-4 shadow-sm hover:shadow-lg hover:border-teal-200 transition-all duration-300 flex flex-col items-center"
              >
                <div className="w-full overflow-hidden rounded-xl aspect-[3/2] bg-gray-50 flex items-center justify-center mb-3">
                  <img
                    src={item.image}
                    alt={t(item.labelKey)}
                    className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <p className="text-center text-base font-bold text-gray-900">
                  {t(item.labelKey)}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-10">
            <button
              type="button"
              onClick={handleBookAppointment}
              className="inline-flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-700 text-white text-sm sm:text-base font-semibold py-3.5 px-7 rounded-xl shadow-sm transition-colors cursor-pointer"
            >
              <CalendarClockIcon className="w-5 h-5" />
              <span>{t('invis_cta_consult')}</span>
            </button>
          </div>
        </div>
      </section>

      <AppointmentModal
        isOpen={open}
        onClose={() => setOpen(false)}
        defaultTab="appointment"
        defaultServiceSlug="Chỉnh nha Invisalign"
      />
    </div>
  );
};

export default InvisalignOrthodontics;
