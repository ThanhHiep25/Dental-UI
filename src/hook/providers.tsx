'use client';

import { I18nextProvider } from "react-i18next";
import { MotionConfig } from "framer-motion";
import i18n from "@/type/i18n";
import { ReactNode, useEffect } from "react";

export function Providers({ children }: { children: ReactNode }) {
  useEffect(() => {
    try {
      const saved =
        localStorage.getItem("language") || localStorage.getItem("i18nextLng");
      if (saved && (saved === "vi" || saved === "en") && saved !== i18n.language) {
        i18n.changeLanguage(saved);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  return (
    <I18nextProvider i18n={i18n}>
      <MotionConfig reducedMotion="user">
        {children}
      </MotionConfig>
    </I18nextProvider>
  );
}