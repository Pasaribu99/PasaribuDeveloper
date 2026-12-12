import type { Metadata } from "next";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import "./globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--f-display" });
const body = Instrument_Sans({ subsets: ["latin"], variable: "--f-body" });
const brand = process.env.NEXT_PUBLIC_BRAND ?? "Pasaribu Developer";

export const metadata: Metadata = {
  title: `${brand} - Jasa Pembuatan Website Perkantoran, UMKM & Kepegawaian`,
  description: "Kami membuat website dan sistem digital untuk kantor, UMKM, dan pengelolaan pegawai. Konsultasi gratis.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
