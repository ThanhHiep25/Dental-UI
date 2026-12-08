'use client'

import LadingPage from "@/component/lading/page";
import AppointmentModal from "@/component/model/Appointment";
import { motion } from "framer-motion";
import { CalendarHeart, MapPin, MessagesSquare, PhoneCall } from "lucide-react";
import { useEffect, useState } from "react";

export default function Home() {


  const [showChat, setShowChat] = useState(false);

  const [isOpenModelAppoit, setIsOpenModelAppoit] = useState(false);

  const handleOpenModal = () => {
    setIsOpenModelAppoit(true);
  };

  // Hàm để đóng modal
  const handleCloseModal = () => {
    setIsOpenModelAppoit(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      setShowChat(window.scrollY > 500);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="relative">
      <LadingPage />

      {/* Modern floating quick-action dock */}
      {showChat && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 20 }}
          className="hidden sm:flex fixed top-1/2 -translate-y-1/2 right-4 lg:right-6 z-30 flex-col gap-1.5 p-1.5 rounded-2xl bg-white/90 backdrop-blur-xl border border-gray-200/80 shadow-[0_12px_32px_-8px_rgba(15,23,42,0.16)]"
        >
          <a
            href="tel:19001234"
            aria-label="Hotline"
            title="Hotline"
            className="w-9 h-9 rounded-xl flex items-center justify-center text-gray-600 hover:text-white hover:bg-teal-600 transition-colors duration-200"
          >
            <PhoneCall size={17} />
          </a>

          <button
            type="button"
            onClick={() => window.open('https://chat.zalo.me/?c=4773896718585266549', '_blank')}
            aria-label="Zalo"
            title="Chat Zalo"
            className="w-9 h-9 rounded-xl flex items-center justify-center text-gray-600 hover:text-white hover:bg-sky-600 transition-colors duration-200 cursor-pointer"
          >
            <MessagesSquare size={17} />
          </button>

          <button
            type="button"
            onClick={() => window.open('https://maps.app.goo.gl/J74DrooSWSHaLLqx6', '_blank')}
            aria-label="Địa chỉ phòng khám"
            title="Chỉ đường Google Maps"
            className="w-9 h-9 rounded-xl flex items-center justify-center text-gray-600 hover:text-white hover:bg-teal-600 transition-colors duration-200 cursor-pointer"
          >
            <MapPin size={17} />
          </button>

          <div className="h-px bg-gray-200/70 mx-1" />

          <button
            type="button"
            onClick={handleOpenModal}
            aria-label="Đặt lịch hẹn"
            title="Đặt lịch hẹn"
            className="w-9 h-9 rounded-xl flex items-center justify-center bg-teal-50 text-teal-600 hover:text-white hover:bg-teal-600 transition-colors duration-200 cursor-pointer"
          >
            <CalendarHeart size={17} />
          </button>
        </motion.div>
      )}

      {/* Tích hợp component AppointmentModal */}
      <AppointmentModal
        isOpen={isOpenModelAppoit}
        onClose={handleCloseModal}
      />
    </div>
  );
}
