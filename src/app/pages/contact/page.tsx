'use client';

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CalendarCheck,
  ChevronDown,
  User,
  MessageSquare,
  CheckCircle2,
  AlertCircle,
  Building2,
} from "lucide-react";
import AppointmentModal from "@/component/model/Appointment";

interface Branch {
  id: string;
  nameKey: string;
  shortLabelVi: string;
  address: string;
  phone: string;
  email: string;
  mapUrl: string;
  hours: {
    monFri: string;
    sat: string;
    sun?: string;
    holidays?: string;
  };
}

export default function Contact() {
  const { t } = useTranslation();
  const [mounted, setMounted] = useState(false);
  const [isApptOpen, setIsApptOpen] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [selectedBranchId, setSelectedBranchId] = useState<string>("main");
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  useEffect(() => {
    setMounted(true);
  }, []);

  const branches: Branch[] = [
    {
      id: "main",
      nameKey: "contact_branch_main_name",
      shortLabelVi: "Main",
      address: "123 Main St, Ho Chi Minh City, Vietnam",
      phone: "(123) 456-7890",
      email: "1M9dH@example.com",
      mapUrl:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d37153.69102316396!2d106.70712590217592!3d10.772176241829946!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x317525f61562e3c9%3A0xa744f70e7cf9ff0f!2sSala%20Urban%20Park!5e1!3m2!1sen!2sus!4v1758379684893!5m2!1sen!2sus",
      hours: {
        monFri: "8:00 AM - 6:30 PM",
        sat: "8:00 AM - 5:00 PM",
        sun: "closed",
        holidays: "closed",
      },
    },
    {
      id: "branch1",
      nameKey: "contact_branch_1_name",
      shortLabelVi: "Q.1",
      address: "456 Branch St, District 1, Ho Chi Minh City",
      phone: "(123) 456-7891",
      email: "branch1@example.com",
      mapUrl:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.493762255889!2d106.66271561477157!3d10.776706362093707!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31752f4bd0e22451%3A0x79eb07ff7f04797a!2sDistrict%201%2C%20Ho%20Chi%20Minh%20City!5e0!3m2!1sen!2sus!4v1758379684893!5m2!1sen!2sus",
      hours: {
        monFri: "8:00 AM - 6:30 PM",
        sat: "8:00 AM - 5:00 PM",
        sun: "closed",
      },
    },
    {
      id: "branch2",
      nameKey: "contact_branch_2_name",
      address: "789 Second Branch Ave, District 3, Ho Chi Minh City",
      shortLabelVi: "Q.3",
      phone: "(123) 456-7892",
      email: "branch2@example.com",
      mapUrl:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.493762255889!2d106.68177411477157!3d10.784806362093707!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31752f4bd0e22451%3A0x79eb07ff7f04797a!2sDistrict%203%2C%20Ho%20Chi%20Minh%20City!5e0!3m2!1sen!2sus!4v1758379684893!5m2!1sen!2sus",
      hours: {
        monFri: "8:00 AM - 6:30 PM",
        sat: "8:00 AM - 5:00 PM",
        sun: "10:00 AM - 4:00 PM",
      },
    },
  ];

  const activeBranch = branches.find((b) => b.id === selectedBranchId) ?? branches[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      await new Promise((resolve) => setTimeout(resolve, 900));
      setSubmitStatus("success");
      setFormData({ name: "", email: "", phone: "", message: "" });
    } catch {
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const faqs = [
    { qKey: "contact_faq1_q", aKey: "contact_faq1_a" },
    { qKey: "contact_faq2_q", aKey: "contact_faq2_a" },
    { qKey: "contact_faq3_q", aKey: "contact_faq3_a" },
    { qKey: "contact_faq4_q", aKey: "contact_faq4_a" },
  ];

  const stats = [
    { valueKey: "contact_stat1_value", labelKey: "contact_stat1_label" },
    { valueKey: "contact_stat2_value", labelKey: "contact_stat2_label" },
    { valueKey: "contact_stat3_value", labelKey: "contact_stat3_label" },
    { valueKey: "contact_stat4_value", labelKey: "contact_stat4_label" },
  ];

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50/80 via-white to-slate-50/70">
      {/* Light Editorial Header + Trust Stats */}
      <section className="relative overflow-hidden border-b border-sky-100/80 bg-gradient-to-b from-sky-50/90 to-white pt-12 pb-10 md:pt-16 md:pb-12">
        <div className="absolute -top-24 right-0 w-72 h-72 rounded-full bg-teal-200/20 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 left-0 w-72 h-72 rounded-full bg-sky-200/25 blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="max-w-2xl"
            >
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight text-balance mb-3">
                {t("contact_hero_title")}
              </h1>

              <p className="text-base sm:text-lg text-slate-600 text-pretty">
                {t("contact_hero_subtitle")}
              </p>
            </motion.div>

            {/* Compact 4-Stat Strip */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 shrink-0"
            >
              {stats.map((stat, idx) => (
                <div
                  key={idx}
                  className="rounded-xl bg-white border border-slate-200/80 px-4 py-3 shadow-xs text-center sm:text-left"
                >
                  <div className="text-xl sm:text-2xl font-bold text-teal-600 tracking-tight">
                    {t(stat.valueKey)}
                  </div>
                  <div className="text-xs text-slate-500 font-medium mt-0.5">
                    {t(stat.labelKey)}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Main Contact Hub: 2-Column Split */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 md:py-14 space-y-16">
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Branch Switcher + Details + Live Map */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-2xl bg-white border border-slate-200 shadow-sm p-5 sm:p-6">
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-9 h-9 rounded-xl bg-sky-50 text-teal-600 flex items-center justify-center border border-teal-100">
                  <Building2 className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    {t("contact_branches_title")}
                  </h2>
                </div>
              </div>

              {/* Branch Selector Pills */}
              <div className="space-y-2 mb-5">
                {branches.map((branch) => {
                  const isActive = branch.id === activeBranch.id;
                  return (
                    <button
                      key={branch.id}
                      type="button"
                      onClick={() => setSelectedBranchId(branch.id)}
                      className={`w-full text-left px-4 py-3 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                        isActive
                          ? "bg-teal-600 text-white border-teal-600 shadow-sm"
                          : "bg-slate-50/70 text-slate-700 border-slate-200 hover:border-teal-300 hover:bg-sky-50/60"
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="text-sm font-semibold truncate">
                          {t(branch.nameKey)}
                        </div>
                        <div
                          className={`text-xs truncate mt-0.5 ${
                            isActive ? "text-teal-50" : "text-slate-500"
                          }`}
                        >
                          {branch.address}
                        </div>
                      </div>
                      <MapPin
                        className={`w-4 h-4 shrink-0 ${
                          isActive ? "text-white" : "text-teal-600"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              {/* Active Branch Details */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeBranch.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4"
                >
                  <div className="rounded-xl bg-slate-50/80 border border-slate-100 p-4 space-y-2.5 text-sm">
                    <div className="flex items-start gap-2.5 text-slate-700">
                      <MapPin className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                      <span>{activeBranch.address}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Phone className="w-4 h-4 text-teal-600 shrink-0" />
                      <a
                        href={`tel:${activeBranch.phone.replace(/[^\d+]/g, "")}`}
                        className="font-semibold text-slate-800 hover:text-teal-600 transition-colors"
                      >
                        {activeBranch.phone}
                      </a>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Mail className="w-4 h-4 text-teal-600 shrink-0" />
                      <a
                        href={`mailto:${activeBranch.email}`}
                        className="text-slate-700 hover:text-teal-600 transition-colors break-all"
                      >
                        {activeBranch.email}
                      </a>
                    </div>
                  </div>

                  {/* Working Hours */}
                  <div className="rounded-xl border border-slate-100 p-4">
                    <div className="flex items-center gap-2 text-sm font-bold text-slate-900 mb-3">
                      <Clock className="w-4 h-4 text-teal-600" />
                      <span>{t("contact_hours_label")}</span>
                    </div>
                    <div className="space-y-2 text-xs sm:text-sm">
                      <div className="flex items-center justify-between">
                        <span className="text-slate-600">{t("contact_hours_mon_fri")}</span>
                        <span className="font-semibold text-slate-900">
                          {activeBranch.hours.monFri}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-slate-600">{t("contact_hours_sat")}</span>
                        <span className="font-semibold text-slate-900">
                          {activeBranch.hours.sat}
                        </span>
                      </div>
                      {activeBranch.hours.sun && (
                        <div className="flex items-center justify-between">
                          <span className="text-slate-600">{t("contact_hours_sun")}</span>
                          <span
                            className={`font-semibold ${
                              activeBranch.hours.sun === "closed"
                                ? "text-rose-600"
                                : "text-slate-900"
                            }`}
                          >
                            {activeBranch.hours.sun === "closed"
                              ? t("contact_hours_closed")
                              : activeBranch.hours.sun}
                          </span>
                        </div>
                      )}
                      {activeBranch.hours.holidays && (
                        <div className="flex items-center justify-between">
                          <span className="text-slate-600">{t("contact_hours_holidays")}</span>
                          <span className="font-semibold text-rose-600">
                            {t("contact_hours_closed")}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Embedded Map */}
                  <div className="h-56 w-full rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                    <iframe
                      src={activeBranch.mapUrl}
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title={t(activeBranch.nameKey)}
                    />
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Right Column: Contact Form + Quick Appointment Banner */}
          <div id="contact-form" className="lg:col-span-7 scroll-mt-24 space-y-6">
            <div className="rounded-2xl bg-white p-6 sm:p-8 shadow-sm border border-slate-200">
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-slate-900 text-balance mb-1.5">
                  {t("contact_form_title")}
                </h2>
                <p className="text-sm sm:text-base text-slate-600 text-pretty">
                  {t("contact_form_subtitle")}
                </p>
              </div>

              {submitStatus === "success" && (
                <div className="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-center gap-3 text-sm">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span>{t("contact_form_success")}</span>
                </div>
              )}

              {submitStatus === "error" && (
                <div className="mb-6 p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 flex items-center gap-3 text-sm">
                  <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />
                  <span>{t("contact_form_error")}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-slate-700 mb-1.5"
                    >
                      {t("contact_form_name")} <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="contact-name"
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder={t("contact_form_name_placeholder")}
                        required
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 text-slate-900 text-sm focus:bg-white focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-sm font-medium text-slate-700 mb-1.5"
                    >
                      {t("contact_form_phone")}
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="contact-phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder={t("contact_form_phone_placeholder")}
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 text-slate-900 text-sm focus:bg-white focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-all"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-slate-700 mb-1.5"
                  >
                    {t("contact_form_email")} <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="contact-email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder={t("contact_form_email_placeholder")}
                      required
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 text-slate-900 text-sm focus:bg-white focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-slate-700 mb-1.5"
                  >
                    {t("contact_form_message")} <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <MessageSquare className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none" />
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder={t("contact_form_message_placeholder")}
                      required
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 text-slate-900 text-sm focus:bg-white focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-all resize-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-6 rounded-xl bg-teal-600 hover:bg-teal-700 disabled:opacity-60 text-white font-semibold text-sm sm:text-base shadow-sm transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>
                    {isSubmitting ? t("contact_form_submitting") : t("contact_form_submit")}
                  </span>
                </button>
              </form>
            </div>

            {/* Direct Booking Callout Card */}
            <div className="rounded-2xl bg-gradient-to-r from-sky-700 to-teal-600 text-white p-6 sm:p-7 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-balance mb-1">
                  {t("contact_cta_title")}
                </h3>
                <p className="text-sm text-sky-100 text-pretty">
                  {t("contact_cta_desc")}
                </p>
              </div>
              <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => setIsApptOpen(true)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-teal-700 hover:bg-sky-50 font-semibold text-sm shadow-xs transition-colors cursor-pointer whitespace-nowrap"
                >
                  <CalendarCheck className="w-4 h-4" />
                  <span>{t("contact_cta_book")}</span>
                </button>
                <a
                  href="tel:1234567890"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-teal-900/35 hover:bg-teal-900/55 border border-white/25 text-white font-semibold text-sm transition-colors whitespace-nowrap"
                >
                  <Phone className="w-4 h-4" />
                  <span>(123) 456-7890</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section: 2-Column Split with Interactive Accordion */}
        <section className="pt-4 border-t border-slate-200/80">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-8">
            <div className="lg:col-span-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 text-balance mb-2.5">
                {t("contact_faq_title")}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 text-pretty">
                {t("contact_faq_subtitle")}
              </p>
            </div>

            <div className="lg:col-span-8 space-y-3">
              {faqs.map((faq, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div
                    key={idx}
                    className={`rounded-2xl bg-white border transition-colors ${
                      isOpen
                        ? "border-teal-200 shadow-sm"
                        : "border-slate-200 hover:border-teal-200"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                    >
                      <span className="text-sm sm:text-base font-semibold text-slate-900">
                        {t(faq.qKey)}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-teal-600 shrink-0 transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <div className="px-5 pb-4 pt-0 text-sm text-slate-600 leading-relaxed text-pretty border-t border-slate-100 mt-0 pt-3">
                            {t(faq.aKey)}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </div>

      {/* Appointment Modal */}
      <AppointmentModal
        isOpen={isApptOpen}
        onClose={() => setIsApptOpen(false)}
      />
    </div>
  );
}
