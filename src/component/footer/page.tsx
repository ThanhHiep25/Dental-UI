'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useTranslation } from 'react-i18next';
import { Facebook, Instagram, Mail, MapPin, Clock, ArrowUpRight } from 'lucide-react';

const Footer: React.FC = () => {
    const { t } = useTranslation();
    const currentYear = new Date().getFullYear();

    const featuredServices = [
        { labelKey: 'cosmetic_porcelain_teeth', path: '/pages/services/cosmetic_porcelain_teeth' },
        { labelKey: 'porcelain_veneer', path: '/pages/services/porcelain_veneer' },
        { labelKey: 'invisalign_orthodontics', path: '/pages/services/invisalign_orthodontics' },
        { labelKey: 'individual_implants', path: '/pages/services/individual_implants' },
        { labelKey: 'in_office_zoom_teeth_whitening', path: '/pages/services/in_office_zoom_teeth_whitening' },
    ];

    return (
        <footer className="bg-gradient-to-b from-slate-50/70 to-slate-100/70 border-t border-gray-200/70 text-gray-600 pb-24 lg:pb-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
                    {/* Brand column */}
                    <div className="sm:col-span-2 lg:col-span-4 space-y-4">
                        <Link href="/" className="inline-flex items-center gap-2.5 group">
                            <div className="w-9 h-9 rounded-xl bg-teal-50 border border-teal-100 flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
                                <Image
                                    src="/LOGO/tooth.png"
                                    alt="HoangBinh Dental Logo"
                                    width={24}
                                    height={24}
                                />
                            </div>
                            <span className="text-lg font-bold tracking-tight text-gray-900 whitespace-nowrap">
                                HoangBinh <span className="text-teal-600">Dental</span>
                            </span>
                        </Link>
                        <p className="text-sm text-gray-500 leading-relaxed max-w-sm text-pretty">
                            {t('page_title')}
                        </p>
                        <div className="flex items-center gap-2.5 pt-1">
                            <a
                                href="https://facebook.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Facebook"
                                className="w-9 h-9 rounded-xl bg-white border border-gray-200/80 flex items-center justify-center text-gray-500 hover:text-teal-600 hover:border-teal-200 hover:shadow-sm transition-all"
                            >
                                <Facebook className="w-4 h-4" />
                            </a>
                            <a
                                href="https://instagram.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Instagram"
                                className="w-9 h-9 rounded-xl bg-white border border-gray-200/80 flex items-center justify-center text-gray-500 hover:text-teal-600 hover:border-teal-200 hover:shadow-sm transition-all"
                            >
                                <Instagram className="w-4 h-4" />
                            </a>
                            <Link
                                href="/pages/contact"
                                aria-label="Contact"
                                className="w-9 h-9 rounded-xl bg-white border border-gray-200/80 flex items-center justify-center text-gray-500 hover:text-teal-600 hover:border-teal-200 hover:shadow-sm transition-all"
                            >
                                <MapPin className="w-4 h-4" />
                            </Link>
                        </div>
                    </div>

                    {/* Explore column */}
                    <div className="lg:col-span-2">
                        <h2 className="mb-4 text-xs font-bold text-gray-900 uppercase tracking-wider">
                            {t('footer_explore')}
                        </h2>
                        <ul className="space-y-2.5 text-sm font-medium">
                            <li>
                                <Link href="/" className="hover:text-teal-600 transition-colors">{t('Home')}</Link>
                            </li>
                            <li>
                                <Link href="/pages/about" className="hover:text-teal-600 transition-colors">{t('About')}</Link>
                            </li>
                            <li>
                                <Link href="/pages/services" className="hover:text-teal-600 transition-colors">{t('Services')}</Link>
                            </li>
                            <li>
                                <Link href="/pages/pricing" className="hover:text-teal-600 transition-colors">{t('Pricing')}</Link>
                            </li>
                            <li>
                                <Link href="/pages/contact" className="hover:text-teal-600 transition-colors">{t('Contact')}</Link>
                            </li>
                        </ul>
                    </div>

                    {/* Featured services column */}
                    <div className="lg:col-span-3">
                        <h2 className="mb-4 text-xs font-bold text-gray-900 uppercase tracking-wider">
                            {t('footer_services')}
                        </h2>
                        <ul className="space-y-2.5 text-sm font-medium">
                            {featuredServices.map((service) => (
                                <li key={service.path}>
                                    <Link href={service.path} className="hover:text-teal-600 transition-colors">
                                        {t(service.labelKey)}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact & Hours column */}
                    <div className="lg:col-span-3">
                        <h2 className="mb-4 text-xs font-bold text-gray-900 uppercase tracking-wider">
                            {t('footer_contact_hours')}
                        </h2>
                        <div className="space-y-3 text-sm">
                            <div className="flex items-start gap-2.5 p-3 rounded-2xl bg-white border border-gray-200/70">
                                <Clock className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                                <span className="text-gray-700 font-medium leading-snug">
                                    {t('footer_hours_value')}
                                </span>
                            </div>
                            <a
                                href="mailto:contact@hoangbinhdental.vn"
                                className="flex items-center gap-2.5 text-gray-600 hover:text-teal-600 transition-colors break-all pt-1"
                            >
                                <Mail className="w-4 h-4 text-teal-600 shrink-0" />
                                <span>contact@hoangbinhdental.vn</span>
                            </a>
                            <Link
                                href="/pages/contact"
                                className="inline-flex items-center gap-1.5 text-teal-600 hover:text-teal-700 font-semibold transition-colors pt-1"
                            >
                                <span>{t('footer_branch_cta')}</span>
                                <ArrowUpRight className="w-4 h-4" />
                            </Link>
                        </div>
                    </div>
                </div>

                <hr className="my-8 border-gray-200/80" />

                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-gray-500">
                    <span>
                        © {currentYear}{' '}
                        <Link href="/" className="font-semibold text-gray-700 hover:text-teal-600 transition-colors">
                            HoangBinh Dental
                        </Link>
                        . {t('footer_rights')}
                    </span>
                    <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-gray-500">
                        <Link href="/pages/about" className="hover:text-teal-600 transition-colors">
                            {t('footer_privacy')}
                        </Link>
                        <span className="text-gray-300">•</span>
                        <Link href="/pages/about" className="hover:text-teal-600 transition-colors">
                            {t('footer_terms')}
                        </Link>
                        <span className="text-gray-300 hidden sm:inline">•</span>
                        <span className="text-gray-400 hidden sm:inline">ISO • GCR • WhatClinic</span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;