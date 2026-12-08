import type { Metadata } from "next";
import { Be_Vietnam_Pro, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "@/hook/providers";
import Menu from "@/component/menu/Menu";
import Footer from "@/component/footer/page";
import { ToastContainer } from "react-toastify";
import ScrollTop from "@/component/scrollTop/scroll";

const beVietnamPro = Be_Vietnam_Pro({
  variable: "--font-sans-vn",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700", "800"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Hoang Binh Dental Clinic",
  description: "Nha khoa Hoang Binh",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  
  return (
    <html lang="vi">
      <head>
        <link rel="icon" href="/LOGO/tooth.png" sizes="any"  />
      </head>
      <body
        className={`${beVietnamPro.variable} ${geistMono.variable} font-sans antialiased`}
      >
            <Providers>
              <Menu />
              <ToastContainer />
              {children}
              <ScrollTop />
              <Footer />
            </Providers>
      </body>
    </html>
  );
}
