'use client'

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { CalendarClockIcon } from 'lucide-react';
import AppointmentModal from '@/component/model/Appointment';

const CosmeticPorcelainTeeth: React.FC = () => {
    const [open, setOpen] = useState(false);
    const { t } = useTranslation();

    const handleBookAppointment = () => {
        setOpen(true);
    };

    const benefits = [
        {
            id: 1,
            titleKey: 'cpt_benefit_1_title',
            imageurl: '/IMGServices/cosmetic_porcelain_teeth/eating-chiken-with-dental-crown-section2-1.jpg.webp',
            contentKey: 'cpt_benefit_1_desc',
        },
        {
            id: 2,
            titleKey: 'cpt_benefit_2_title',
            imageurl: '/IMGServices/cosmetic_porcelain_teeth/laborlatory-compressed-section2-2.jpg.webp',
            contentKey: 'cpt_benefit_2_desc',
        },
        {
            id: 3,
            titleKey: 'cpt_benefit_3_title',
            imageurl: '/IMGServices/cosmetic_porcelain_teeth/img-dental-section1.jpg.webp',
            contentKey: 'cpt_benefit_3_desc',
        },
        {
            id: 4,
            titleKey: 'cpt_benefit_4_title',
            imageurl: '/IMGServices/cosmetic_porcelain_teeth/dentist-and-patient-on-chair-compressed-section2-3.jpg.webp',
            contentKey: 'cpt_benefit_4_desc',
        },
        {
            id: 5,
            titleKey: 'cpt_benefit_5_title',
            imageurl: '/IMGServices/cosmetic_porcelain_teeth/dental-artists-compressed-section2-4.jpg.webp',
            contentKey: 'cpt_benefit_5_desc',
        },
        {
            id: 6,
            titleKey: 'cpt_benefit_6_title',
            imageurl: '/IMGServices/cosmetic_porcelain_teeth/silicone-and-3d-impression-dental-comparison-compressed-section2-5.jpg.webp',
            contentKey: 'cpt_benefit_6_desc',
        },
    ];

    const indications = [
        {
            id: 1,
            imageurl: '/IMGServices/cosmetic_porcelain_teeth/yellow-teeth-compressed-section4-1.jpg',
            contentKey: 'cpt_ind_1',
        },
        {
            id: 2,
            imageurl: '/IMGServices/cosmetic_porcelain_teeth/cracked-tooth-1-compressed-section4-2.jpg',
            contentKey: 'cpt_ind_2',
        },
        {
            id: 3,
            imageurl: '/IMGServices/cosmetic_porcelain_teeth/failed-teeth-root-decay-compressed-section4-3.jpg',
            contentKey: 'cpt_ind_3',
        },
        {
            id: 4,
            imageurl: '/IMGServices/cosmetic_porcelain_teeth/spacing-crowding-compressed-section4-4.jpg',
            contentKey: 'cpt_ind_4',
        },
        {
            id: 5,
            imageurl: '/IMGServices/cosmetic_porcelain_teeth/overbite-underbite-compressed-section4-5.jpg',
            contentKey: 'cpt_ind_5',
        },
        {
            id: 6,
            imageurl: '/IMGServices/cosmetic_porcelain_teeth/Bone-and-tooth-loss-compressed-section4-6.jpg',
            contentKey: 'cpt_ind_6',
        },
    ];

    const porcelainTypes = [
        {
            id: 1,
            titleKey: 'cpt_type_1',
            imageurl: '/IMGServices/cosmetic_porcelain_teeth/crown-full-compressed-section5-1.jpg',
        },
        {
            id: 2,
            titleKey: 'cpt_type_2',
            imageurl: '/IMGServices/cosmetic_porcelain_teeth/crown-bridge-compressed-section5-2.jpg',
        },
        {
            id: 3,
            titleKey: 'cpt_type_3',
            imageurl: '/IMGServices/cosmetic_porcelain_teeth/crown-inlay-compressed-section5-3.jpg',
        },
        {
            id: 4,
            titleKey: 'cpt_type_4',
            imageurl: '/IMGServices/cosmetic_porcelain_teeth/crown-onlay-compressed-section5-4.jpg',
        },
    ];

    const steps = [
        {
            id: 1,
            titleKey: 'cpt_step_1_title',
            imageurl: '/IMGServices/cosmetic_porcelain_teeth/ct-scan-compressed-section6-1.jpg.webp',
            contentKey: 'cpt_step_1_desc',
        },
        {
            id: 2,
            titleKey: 'cpt_step_2_title',
            imageurl: '/IMGServices/cosmetic_porcelain_teeth/110157929_1213532545676428_4170133137363779802-section6-2.jpg.webp',
            contentKey: 'cpt_step_2_desc',
        },
        {
            id: 3,
            titleKey: 'cpt_step_3_title',
            imageurl: '/IMGServices/cosmetic_porcelain_teeth/Image-compressed-section6-3.jpg.webp',
            contentKey: 'cpt_step_3_desc',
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
                    className="lg:col-span-6 space-y-6"
                >
                    <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight bg-gradient-to-r from-sky-700 via-teal-600 to-cyan-500 bg-clip-text text-transparent text-balance">
                        {t('cosmetic_porcelain_teeth')}
                    </h1>
                    <p className="text-gray-600 text-base sm:text-lg leading-relaxed text-pretty max-w-prose">
                        {t('cpt_hero_desc')}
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
                        src="/IMGServices/cosmetic_porcelain_teeth/img-dental-section1.jpg.webp"
                        alt={t('cosmetic_porcelain_teeth')}
                        className="w-full h-full object-cover"
                    />
                </motion.div>
            </section>

            {/* Section 2: 6 Benefits */}
            <section className="py-16 sm:py-24 bg-gradient-to-b from-slate-50/80 to-white border-t border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {benefits.map((item, idx) => (
                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.15 }}
                                transition={{ duration: 0.45, delay: idx * 0.05 }}
                                className="group bg-white rounded-2xl border border-gray-100 p-5 shadow-sm hover:shadow-lg hover:border-teal-200 transition-all duration-300 flex flex-col"
                            >
                                <div className="overflow-hidden rounded-xl aspect-[16/10] bg-gray-100 mb-4">
                                    <img
                                        src={item.imageurl}
                                        alt={t(item.titleKey)}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                </div>
                                <h2 className="text-lg font-bold text-gray-900 mb-2">{t(item.titleKey)}</h2>
                                <p className="text-sm text-gray-600 leading-relaxed text-pretty">{t(item.contentKey)}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Section 3: Quality of life */}
            <section className="py-16 sm:py-20 bg-white border-t border-gray-100">
                <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center space-y-5">
                    <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 text-balance">
                        {t('cpt_sec3_title')}
                    </h2>
                    <div className="space-y-4 text-gray-600 text-base sm:text-lg leading-relaxed text-pretty">
                        <p>{t('cpt_sec3_p1')}</p>
                        <p>{t('cpt_sec3_p2')}</p>
                        <p>{t('cpt_sec3_p3')}</p>
                    </div>
                    <div className="pt-3">
                        <button
                            type="button"
                            onClick={handleBookAppointment}
                            className="inline-flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-700 text-white text-sm sm:text-base font-semibold py-3.5 px-7 rounded-xl shadow-sm transition-colors cursor-pointer"
                        >
                            {t('cpt_sec3_cta')}
                        </button>
                    </div>
                </div>
            </section>

            {/* Section 4: Indications */}
            <section className="py-16 sm:py-24 bg-gradient-to-b from-sky-50/60 to-white border-t border-teal-100/60">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-2xl mx-auto mb-12">
                        <h2 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-sky-700 via-teal-600 to-cyan-500 bg-clip-text text-transparent text-balance mb-3">
                            {t('cpt_sec4_title')}
                        </h2>
                        <p className="text-gray-600 text-sm sm:text-base">
                            {t('cpt_sec4_subtitle')}
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {indications.map((item, idx) => (
                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.15 }}
                                transition={{ duration: 0.45, delay: idx * 0.05 }}
                                className="group bg-white rounded-2xl border border-teal-100 overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col"
                            >
                                <div className="overflow-hidden aspect-[4/3] bg-gray-100">
                                    <img
                                        src={item.imageurl}
                                        alt={t(item.contentKey)}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                </div>
                                <div className="p-4 text-center">
                                    <p className="text-sm sm:text-base font-semibold text-gray-800">{t(item.contentKey)}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    <div className="text-center mt-10">
                        <button
                            type="button"
                            onClick={handleBookAppointment}
                            className="inline-flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-700 text-white text-sm sm:text-base font-semibold py-3.5 px-7 rounded-xl shadow-sm transition-colors cursor-pointer"
                        >
                            {t('cpt_cta_consult')}
                        </button>
                    </div>
                </div>
            </section>

            {/* Section 5: Types */}
            <section className="py-16 sm:py-24 bg-white border-t border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-2xl mx-auto mb-12">
                        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 text-balance mb-3">
                            {t('cpt_sec5_title')}
                        </h2>
                        <p className="text-gray-600 text-sm sm:text-base">
                            {t('cpt_sec5_subtitle')}
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {porcelainTypes.map((item, idx) => (
                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.15 }}
                                transition={{ duration: 0.45, delay: idx * 0.05 }}
                                className="group bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-lg hover:border-teal-200 transition-all duration-300"
                            >
                                <div className="overflow-hidden aspect-[4/3] bg-gray-100">
                                    <img
                                        src={item.imageurl}
                                        alt={t(item.titleKey)}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                </div>
                                <div className="p-4 text-center">
                                    <h3 className="text-base sm:text-lg font-bold text-gray-900">{t(item.titleKey)}</h3>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    <div className="text-center mt-10 space-y-3">
                        <p className="text-sm sm:text-base font-medium text-gray-700">
                            {t('cpt_sec5_note')}
                        </p>
                        <button
                            type="button"
                            onClick={handleBookAppointment}
                            className="inline-flex items-center justify-center gap-2 border border-teal-200 bg-teal-50/70 hover:bg-teal-100 text-teal-700 text-sm sm:text-base font-semibold py-3 px-6 rounded-xl transition-colors cursor-pointer"
                        >
                            {t('book_appointment_free')}
                        </button>
                    </div>
                </div>
            </section>

            {/* Section 6: 3-step experience */}
            <section className="py-16 sm:py-24 bg-slate-50/80 border-t border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-2xl mx-auto mb-12">
                        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 text-balance mb-3">
                            {t('cpt_sec6_title')}
                        </h2>
                        <p className="text-gray-600 text-sm sm:text-base">
                            {t('cpt_sec6_subtitle')}
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {steps.map((item, idx) => (
                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.15 }}
                                transition={{ duration: 0.45, delay: idx * 0.08 }}
                                className="group bg-white rounded-2xl border border-gray-100 p-5 shadow-sm hover:shadow-lg hover:border-teal-200 transition-all duration-300 flex flex-col"
                            >
                                <div className="overflow-hidden rounded-xl aspect-[16/10] bg-gray-100 mb-4">
                                    <img
                                        src={item.imageurl}
                                        alt={t(item.titleKey)}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                </div>
                                <div className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-teal-50 text-teal-600 font-bold text-sm mb-3">
                                    0{item.id}
                                </div>
                                <h3 className="text-lg font-bold text-gray-900 mb-2">{t(item.titleKey)}</h3>
                                <p className="text-sm text-gray-600 leading-relaxed text-pretty">{t(item.contentKey)}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Section 7: Final CTA */}
            <section className="py-14 sm:py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="rounded-3xl bg-gradient-to-r from-sky-700 to-teal-600 px-6 py-12 sm:px-12 sm:py-16 text-center text-white shadow-xl">
                        <h2 className="text-2xl sm:text-4xl font-bold mb-4 text-balance">
                            {t('cpt_sec7_title')}
                        </h2>
                        <p className="max-w-2xl mx-auto text-sm sm:text-base text-white/90 leading-relaxed mb-8 text-pretty">
                            {t('cpt_sec7_desc')}
                        </p>
                        <button
                            type="button"
                            onClick={handleBookAppointment}
                            className="inline-flex items-center justify-center gap-2 bg-white text-teal-700 hover:bg-teal-50 text-sm sm:text-base font-semibold py-3.5 px-7 rounded-xl shadow-md transition-colors cursor-pointer"
                        >
                            <CalendarClockIcon className="w-5 h-5" />
                            <span>{t('cpt_cta_consult')}</span>
                        </button>
                    </div>
                </div>
            </section>

            <AppointmentModal
                isOpen={open}
                onClose={() => setOpen(false)}
                defaultTab="appointment"
                defaultServiceSlug="Răng Sứ Thẩm Mỹ từ cơ bản đến cao cấp"
            />
        </div>
    );
};

export default CosmeticPorcelainTeeth;
