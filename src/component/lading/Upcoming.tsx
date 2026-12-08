
import React from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import Image from 'next/image';
import { Calendar } from 'lucide-react';


const upcomingEvents = [
  {
    id: 1,
    title: 'smile_design1',
    imageURL: '/LOGO/Logo_Horizontal_Light_1-1024x237.png.webp',
    description: 'smile_des1',
    date: '15/10/2024',
  },
  {
    id: 2,
    title: 'smile_design2',
    imageURL: '',
    description: 'smile_des2',
    date: '2',
  },
  {
    id: 3,
    title: 'smile_design3',
    imageURL: '/LOGO/Logo_Horizontal_Light_1-1024x237.png.webp',
    description: 'smile_des3',
    date: '01/07/2025',
  },
];

const UpcomingEvents: React.FC = () => {

  const { t } = useTranslation();
  return (
    <section className="py-16 sm:py-24 bg-gradient-to-b from-slate-50/70 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center px-4 py-1.5 rounded-full bg-teal-50 border border-teal-100 text-teal-600 text-sm font-semibold mb-4"
          >
            <span>{t('smile_design')}</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: -16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight bg-gradient-to-r from-sky-700 via-teal-600 to-cyan-500 bg-clip-text text-transparent text-balance"
          >
            {t('golden_ratio_cosmetic_porcelain_teeth')}
          </motion.h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10"
        >
          <div className="group overflow-hidden rounded-2xl border border-teal-100 bg-white p-2 shadow-sm hover:shadow-xl transition-all duration-300">
            <div className="overflow-hidden rounded-xl aspect-[16/10] bg-gray-100">
              <Image
                src="/IMGServices/porcelain_veneer/whitening-choosing-compressed.jpg"
                alt="Smile Design Consultation"
                width={640}
                height={400}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          </div>
          <div className="group overflow-hidden rounded-2xl border border-teal-100 bg-white p-2 shadow-sm hover:shadow-xl transition-all duration-300">
            <div className="overflow-hidden rounded-xl aspect-[16/10] bg-gray-100">
              <Image
                src="/IMGServices/porcelain_veneer/whitening-mirror2-compressed.jpg"
                alt="Smile Design Result"
                width={640}
                height={400}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {upcomingEvents.map((event, idx) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="flex flex-col justify-between bg-white rounded-2xl border border-gray-100 shadow-sm p-6 hover:shadow-lg hover:border-teal-200 transition-all duration-300"
            >
              <div>
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-teal-50 text-teal-600 font-bold text-sm mb-4">
                  0{event.id}
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">{t(event.title)}</h3>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-4 text-pretty">{t(event.description)}</p>
              </div>
              <div className="pt-3 border-t border-gray-100 flex items-center gap-1.5 text-xs font-semibold text-teal-600">
                <Calendar className="w-3.5 h-3.5" />
                <span>{event.date}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UpcomingEvents;