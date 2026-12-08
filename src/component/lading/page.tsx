'use client'
import { motion } from 'framer-motion';
import Link from 'next/link';
import UpcomingEvents from './Upcoming';
import { CalendarClockIcon, ArrowDown } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import AppointmentModal from '../model/Appointment';

const LadingPage: React.FC = () => {
    const { t } = useTranslation();
    const [isopenModelAppoint, setIsOpenModelAppoint] = useState(false);

    // Mở trực tiếp modal đặt lịch hẹn (không yêu cầu đăng nhập)
    const handleOpenModal = () => {
        setIsOpenModelAppoint(true);
    };

    // Hàm để đóng modal
    const handleCloseModal = () => {
        setIsOpenModelAppoint(false);
    };

    // Mảng chứa các đường dẫn ảnh cho slideshow
    const images = [
        { id: 1, src: '/IMGLADING/1_n.jpg', alt: 'Image 1' },
        { id: 2, src: '/IMGLADING/2_n.jpg', alt: 'Image 2' },
        { id: 3, src: '/IMGLADING/3_n.jpg', alt: 'Image 3' },
        { id: 4, src: '/IMGLADING/4_n.jpg', alt: 'Image 4' },
        { id: 5, src: '/IMGLADING/5_n.jpg', alt: 'Image 5' },
        { id: 6, src: '/IMGLADING/6_n.jpg', alt: 'Image 6' }
    ];

    const imagesPanter = [
        { id: 1, src: '/DTImplant/ANKYLOS-LOGO.png', alt: 'Image 1' },
        { id: 2, src: '/DTImplant/Chaorum-1024x428.png', alt: 'Image 2' },
        { id: 3, src: '/DTImplant/dentis-0f23fa.png', alt: 'Image 3' },
        { id: 4, src: '/DTImplant/IBS.png', alt: 'Image 4' },
        { id: 5, src: '/DTImplant/logo-cuoi.png', alt: 'Image 5' },
        { id: 7, src: '/DTImplant/logo-dio.png', alt: 'Image 7' },
        { id: 8, src: '/DTImplant/nobel-biocare-logo-1024x457.webp', alt: 'Image 8' },
        { id: 9, src: '/DTImplant/paltop-1024x175.webp', alt: 'Image 9' },
        { id: 10, src: '/DTImplant/Ritter_Implants_Logo_NEW-min-min.png', alt: 'Image 10' },
        { id: 11, src: '/DTImplant/Straumann-logo.png', alt: 'Image 11' },
        { id: 12, src: '/DTImplant/tekka.png', alt: 'Image 12' },
    ]

    return (
        <div className="relative">
            {/* --- Phần giới thiệu chính (Hero Banner) --- */}
            <section className="relative w-full h-[calc(100vh-4rem)] sm:h-[calc(100vh-4.5rem)] min-h-[560px] max-h-[840px] overflow-hidden bg-slate-950">
                <motion.video
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6 }}
                    src="/LOGO/hoangbinhdental.mp4"
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover scale-[1.02]"
                />

                {/* Layered gradient overlay for crisp text contrast */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/45 to-slate-950/25 pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-r from-sky-950/70 via-slate-950/30 to-transparent pointer-events-none" />

                <div className="absolute inset-x-0 bottom-10 sm:bottom-14 lg:bottom-16">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.08 }}
                            className="text-3xl sm:text-4xl lg:text-[50px] font-bold text-white leading-[1.18] tracking-tight max-w-4xl mb-6 drop-shadow-sm text-balance"
                        >
                            {t('page_title')}
                        </motion.h1>

                        <motion.div
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.16 }}
                            className="flex flex-wrap items-center gap-3"
                        >
                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={handleOpenModal}
                                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-sky-600 to-teal-500 hover:from-sky-500 hover:to-teal-400 text-white text-sm sm:text-base font-semibold shadow-lg shadow-sky-950/35 transition-all duration-200 cursor-pointer whitespace-nowrap"
                            >
                                <CalendarClockIcon className="w-5 h-5" />
                                {t('book_appointment')}
                            </motion.button>
                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={() => document.getElementById('smile-gallery')?.scrollIntoView({ behavior: 'smooth' })}
                                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/30 text-white text-sm sm:text-base font-semibold transition-all duration-200 cursor-pointer whitespace-nowrap"
                            >
                                <span>{t('smile_gallery')}</span>
                                <ArrowDown className="w-4 h-4" />
                            </motion.button>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* --- Phần giới thiệu --- */}
            <section className="py-16 sm:py-24 bg-white w-full">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                    <div className="lg:col-span-6 flex flex-col justify-center gap-7">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: 0.6 }}
                            className="text-left"
                        >
                            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.18] mb-5 bg-gradient-to-r from-sky-700 via-teal-600 to-cyan-500 bg-clip-text text-transparent text-balance">
                                {t('about_us_title')}
                            </h2>
                            <div className="space-y-3.5 text-gray-600 leading-relaxed text-[15px] sm:text-base text-pretty max-w-prose">
                                <p>{t('about_us_paragraph_1')}</p>
                                <p>{t('about_us_paragraph_2')}</p>
                                <p>{t('about_us_paragraph_3')}</p>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6">
                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    onClick={handleOpenModal}
                                    className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-sky-600 to-teal-500 hover:from-sky-500 hover:to-teal-400 cursor-pointer text-white text-sm font-semibold py-3 px-4 rounded-xl shadow-md shadow-teal-500/20 transition-all duration-200 whitespace-nowrap"
                                >
                                    <CalendarClockIcon className="w-4 h-4 shrink-0" />
                                    <span className="truncate">{t('book_consultation_now')}</span>
                                </motion.button>
                                <Link href="/pages/services" className="w-full">
                                    <motion.div
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        className="w-full inline-flex items-center justify-center border border-teal-200 bg-teal-50/70 hover:bg-teal-100 text-teal-700 cursor-pointer text-sm font-semibold py-3 px-4 rounded-xl transition-colors duration-200 whitespace-nowrap"
                                    >
                                        <span className="truncate">{t('experience_services')}</span>
                                    </motion.div>
                                </Link>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: 0.6, delay: 0.1 }}
                            className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-5 border-t border-gray-100"
                        >
                            {[
                                { src: '/CHUNGNHAN/ISO.png', alt: 'ISO Certification' },
                                { src: '/CHUNGNHAN/GCR.png', alt: 'GCR Certification' },
                                { src: '/CHUNGNHAN/WhatClinic.png', alt: 'WhatClinic Award' },
                                { src: '/CHUNGNHAN/Google-Reviews-Source.svg', alt: 'Google Reviews' },
                            ].map((badge) => (
                                <motion.div
                                    key={badge.src}
                                    whileHover={{ y: -3 }}
                                    className="flex items-center justify-center p-3 rounded-2xl bg-gray-50/80 border border-gray-100 hover:border-teal-200 hover:shadow-sm transition-all"
                                >
                                    <img
                                        src={badge.src}
                                        alt={badge.alt}
                                        className="h-14 sm:h-16 w-auto object-contain"
                                    />
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>

                    <div id="smile-gallery" className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        {images.map((image, idx) => (
                            <motion.div
                                key={image.id}
                                initial={{ opacity: 0, y: 24 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.15 }}
                                transition={{ duration: 0.5, delay: idx * 0.06 }}
                                className="group overflow-hidden rounded-2xl border border-teal-100 bg-gray-100 shadow-sm hover:shadow-xl transition-all duration-300"
                            >
                                <img
                                    src={image.src}
                                    alt={image.alt}
                                    className="w-full aspect-[16/10] object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Phần sự kiện sắp tới (đã có từ trước) */}
            <UpcomingEvents />

            {/* --- Phần thông tin chung về đối tác--- */}
            <section className="py-16 sm:py-20 bg-gradient-to-b from-sky-50/60 to-white border-t border-teal-100/60">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.h2
                        initial={{ opacity: 0, y: -16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.5 }}
                        className="text-2xl sm:text-3xl font-bold text-center bg-gradient-to-r from-sky-700 via-teal-600 to-cyan-500 bg-clip-text text-transparent mb-10 text-balance"
                    >
                        {t('about_panters_implants')}
                    </motion.h2>
                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="flex flex-wrap justify-center gap-4"
                    >
                        {imagesPanter.map((image, idx) => (
                            <motion.div
                                key={image.id}
                                initial={{ opacity: 0, y: 16 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.1 }}
                                transition={{ duration: 0.35, delay: idx * 0.04 }}
                                whileHover={{ y: -3 }}
                                className="w-[calc(50%-0.5rem)] sm:w-[calc(33.333%-0.75rem)] md:w-[calc(25%-0.75rem)] lg:w-[calc(16.666%-0.85rem)] flex items-center justify-center p-4 h-24 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md hover:border-teal-200 transition-all duration-200"
                            >
                                <img
                                    src={image.src}
                                    alt={image.alt}
                                    className="max-h-12 w-auto object-contain"
                                />
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Tích hợp component AppointmentModal */}
            <AppointmentModal
                isOpen={isopenModelAppoint}
                onClose={handleCloseModal}
            />
        </div>
    );
};

export default LadingPage;