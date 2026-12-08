'use client'

import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { CheckCircle2 } from 'lucide-react';

const About: React.FC = () => {
    const { t } = useTranslation();

    const coreValues = [
        { id: 1, title: 'Core title_1', content: 'Core content_1' },
        { id: 2, title: 'Core title_2', content: 'Core content_2' },
        { id: 3, title: 'Core title_3', content: 'Core content_3' },
        { id: 4, title: 'Core title_4', content: 'Core content_4' },
    ];

    const highlights = [
        't_banner_about_1',
        't_banner_about_2',
        't_banner_about_3',
        't_banner_about_4',
    ];

    return (
        <div className="w-full bg-white">
            {/* --- Intro Section --- */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                <motion.div
                    initial={{ opacity: 0, x: -24 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.6 }}
                    className="lg:col-span-6 space-y-6"
                >
                    <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.18] bg-gradient-to-r from-sky-700 via-teal-600 to-cyan-500 bg-clip-text text-transparent text-balance">
                        {t('Exquisite beauty and practical application')}
                    </h1>
                    <p className="text-gray-600 text-base sm:text-lg leading-relaxed text-pretty max-w-prose">
                        {t('t_banner_about')}
                    </p>
                    <ul className="space-y-3 pt-2">
                        {highlights.map((key) => (
                            <li key={key} className="flex items-start gap-3 text-gray-700 text-sm sm:text-base font-medium">
                                <CheckCircle2 className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
                                <span className="leading-relaxed">{t(key)}</span>
                            </li>
                        ))}
                    </ul>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 24 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.6 }}
                    className="lg:col-span-6 rounded-3xl overflow-hidden border border-teal-100 shadow-xl bg-slate-950 aspect-[16/10]"
                >
                    <video
                        autoPlay
                        loop
                        muted
                        playsInline
                        src="/IMGServices/invisalign_orthodontics/Camtu-Invisalign-compressed.mp4"
                        className="w-full h-full object-cover"
                    />
                </motion.div>
            </section>

            {/* --- Core Values Section --- */}
            <section className="py-16 sm:py-24 bg-gradient-to-b from-slate-50/80 to-white border-t border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.h2
                        initial={{ opacity: 0, y: -16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.5 }}
                        className="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-12 text-balance"
                    >
                        {t('Core values')}
                    </motion.h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {coreValues.map((item, index) => (
                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.2 }}
                                transition={{ duration: 0.45, delay: index * 0.08 }}
                                className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg hover:border-teal-200 p-6 flex flex-col transition-all duration-300"
                            >
                                <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-teal-50 text-teal-600 font-bold text-sm mb-4">
                                    0{item.id}
                                </span>
                                <h3 className="text-lg font-bold text-gray-900 mb-2.5 leading-snug">
                                    {t(item.title)}
                                </h3>
                                <p className="text-sm text-gray-600 leading-relaxed text-pretty">
                                    {t(item.content)}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* --- Scan 3D CT Section --- */}
            <section className="py-16 sm:py-24 bg-gradient-to-b from-sky-50/60 to-white border-t border-teal-100/60">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.5 }}
                        className="lg:col-span-6 space-y-5"
                    >
                        <h2 className="text-3xl sm:text-4xl font-bold leading-tight bg-gradient-to-r from-sky-700 via-teal-600 to-cyan-500 bg-clip-text text-transparent text-balance">
                            {t('Scan 3D CT')}
                        </h2>
                        <div className="space-y-4 text-gray-600 text-base sm:text-lg leading-relaxed text-pretty">
                            <p>{t('Scan3D_content_1')}</p>
                            <p>{t('Scan3D_content_2')}</p>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="lg:col-span-6 rounded-3xl overflow-hidden border border-teal-100 shadow-xl bg-slate-950 aspect-[16/10]"
                    >
                        <video
                            autoPlay
                            loop
                            muted
                            playsInline
                            src="/IMGServices/invisalign_orthodontics/Camtu-Invisalign-compressed.mp4"
                            className="w-full h-full object-cover"
                        />
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default About;