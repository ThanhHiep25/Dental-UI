'use client'

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { ArrowRight, CalendarClockIcon } from 'lucide-react';
import AppointmentModal from '@/component/model/Appointment';

const Services: React.FC = () => {
    const { t } = useTranslation();
    const [isOpenModal, setIsOpenModal] = useState(false);

    const services = [
        {
            id: 1,
            titleKey: 'cosmetic_porcelain_teeth',
            image: '/IMGServices/dental-crown-compressed.jpg.webp',
            link: '/pages/services/cosmetic_porcelain_teeth',
        },
        {
            id: 2,
            titleKey: 'porcelain_veneer',
            image: '/IMGServices/Veneers-compressed.jpg.webp',
            link: '/pages/services/porcelain_veneer',
        },
        {
            id: 3,
            titleKey: 'invisalign_orthodontics',
            image: '/IMGServices/invisalign_orthodontics/khopbimom-cannguoc.png',
            link: '/pages/services/invisalign_orthodontics',
        },
        {
            id: 4,
            titleKey: 'individual_implants',
            image: '/IMGServices/cosmetic_porcelain_teeth/img-dental-section1.jpg.webp',
            link: '/pages/services/individual_implants',
        },
        {
            id: 5,
            titleKey: 'full_mouth_dental_implants',
            image: '/IMGServices/cosmetic_porcelain_teeth/ct-scan-compressed-section6-1.jpg.webp',
            link: '/pages/services/full_mouth_dental_implants',
        },
        {
            id: 6,
            titleKey: 'in_office_zoom_teeth_whitening',
            image: '/IMGServices/porcelain_veneer/whitening-choosing-compressed.jpg',
            link: '/pages/services/in_office_zoom_teeth_whitening',
        },
        {
            id: 7,
            titleKey: 'periodontic_gum_diseases',
            image: '/IMGServices/Periodontic-2-compresesd.jpg.webp',
            link: '/pages/services/periodontic_gum_diseases',
        },
    ];

    return (
        <div className="w-full bg-white">
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
                <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
                    <motion.h1
                        initial={{ opacity: 0, y: -16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight bg-gradient-to-r from-sky-700 via-teal-600 to-cyan-500 bg-clip-text text-transparent text-balance mb-4"
                    >
                        {t('service_dental')}
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.08 }}
                        className="text-base sm:text-lg text-gray-600 leading-relaxed text-pretty"
                    >
                        {t('service_dental_des')}
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {services.map((service, idx) => (
                        <motion.div
                            key={service.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.15 }}
                            transition={{ duration: 0.45, delay: idx * 0.05 }}
                        >
                            <Link
                                href={service.link}
                                className="group flex flex-col h-full bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:border-teal-200 overflow-hidden transition-all duration-300"
                            >
                                <div className="overflow-hidden aspect-[16/10] bg-gray-100">
                                    <img
                                        src={service.image}
                                        alt={t(service.titleKey)}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                </div>
                                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                                    <h2 className="text-lg font-bold text-gray-900 group-hover:text-teal-600 transition-colors leading-snug">
                                        {t(service.titleKey)}
                                    </h2>
                                    <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-600">
                                        <span>{t('services_view_details')}</span>
                                        <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                                    </div>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>

                {/* Bottom CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.5 }}
                    className="mt-14 sm:mt-16 rounded-3xl bg-gradient-to-r from-sky-50 to-teal-50 border border-teal-100 p-6 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
                >
                    <div className="space-y-1.5 max-w-2xl">
                        <h3 className="text-xl sm:text-2xl font-bold text-gray-900">
                            {t('services_cta_title')}
                        </h3>
                        <p className="text-sm sm:text-base text-gray-600 text-pretty">
                            {t('services_cta_desc')}
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={() => setIsOpenModal(true)}
                        className="shrink-0 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm sm:text-base font-semibold shadow-sm transition-colors cursor-pointer whitespace-nowrap"
                    >
                        <CalendarClockIcon className="w-5 h-5" />
                        <span>{t('book_appointment')}</span>
                    </button>
                </motion.div>
            </section>

            <AppointmentModal isOpen={isOpenModal} onClose={() => setIsOpenModal(false)} />
        </div>
    );
};

export default Services;