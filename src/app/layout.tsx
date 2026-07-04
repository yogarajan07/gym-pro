import "./globals.css";
import type { Metadata } from "next";
import { Outfit, Bebas_Neue } from "next/font/google";

import SmoothScroll from "@/components/Loader/SmoothScroll";
import ScrollProgress from "@/components/Loader/ScrollProgress";
import LoadingScreen from "@/components/Loader/LoadingScreen";
import BackToTop from "@/components/BackToTop/BackToTop";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-outfit",
});

const bebas = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
});

export const metadata: Metadata = {
  title: "GYM PRO",
  description: "Premium Fitness Experience",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${bebas.variable}`}
    >
      <body className={`${outfit.className} bg-black text-white`}>
        <LoadingScreen />
        <ScrollProgress />
        <SmoothScroll />
        <BackToTop />

        {children}
      </body>
    </html>
  );
}