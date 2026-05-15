import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "RapidRadio — RFID Solutions India",
    template: "%s | RapidRadio",
  },
  description:
    "RapidRadio Solutions Pvt. Ltd. — India's trusted RFID hardware partner. HF & UHF readers, smart cards, OEM modules, tags, and evaluation kits. 10+ industries served.",
  keywords: ["RFID", "HF RFID", "UHF RFID", "RFID reader", "RFID tags", "NFC", "smart cards", "Ahmedabad", "India"],
  openGraph: {
    siteName: "RapidRadio",
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="bg-[#0a0f1e] text-slate-200 min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
