'use client'

import { AnimatePresence } from "framer-motion";
import { ChevronUp, MessageSquare } from "lucide-react";
import { useEffect, useState } from "react";
import ChatPopup from "../chatbot/ChatPopup";



const ScrollTop: React.FC = () => {
    const [showTop, setShowTop] = useState(false);
    const [showChat, setShowChat] = useState(false);
    const [isChatPopUpOpen, setIsChatPopUpOpen] = useState(false);


    useEffect(() => {
        const handleScroll = () => {
            setShowTop(window.scrollY > 300);
            setShowChat(window.scrollY > 900);

            if (isChatPopUpOpen) {
                setIsChatPopUpOpen(true);
            }
        }

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, [isChatPopUpOpen]);


    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    const toggleChatPopup = () => {
        setIsChatPopUpOpen(!isChatPopUpOpen);
    }


    return (
        <>
            <div className="fixed bottom-24 lg:bottom-6 right-4 lg:right-6 z-30 flex flex-col items-center gap-2.5">
                {showChat && (
                    <button
                        type="button"
                        onClick={toggleChatPopup}
                        className="w-12 h-12 rounded-full bg-teal-600 hover:bg-teal-700 text-white shadow-lg shadow-teal-900/20 border border-teal-500/30 transition-all duration-200 flex items-center justify-center hover:scale-105 cursor-pointer"
                        aria-label="Mở trợ lý tư vấn"
                        title="Trợ lý tư vấn"
                    >
                        <MessageSquare size={19} />
                    </button>
                )}

                {showTop && (
                    <button
                        type="button"
                        onClick={scrollToTop}
                        className="w-12 h-12 rounded-full bg-white/95 hover:bg-gray-50 text-gray-700 hover:text-teal-600 border border-gray-200/80 shadow-lg backdrop-blur-md transition-all duration-200 flex items-center justify-center hover:scale-105 cursor-pointer"
                        aria-label="Trở về đầu trang"
                        title="Lên đầu trang"
                    >
                        <ChevronUp size={22} />
                    </button>
                )}
            </div>

            <AnimatePresence>
                {isChatPopUpOpen && (
                    <ChatPopup onClose={toggleChatPopup} />
                )}
            </AnimatePresence>
        </>
    );
}

export default ScrollTop;