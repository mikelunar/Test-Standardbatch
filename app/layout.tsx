import type { Metadata } from "next";
import { Space_Grotesk, Sarabun } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space",
  display: "swap",
});

const sarabun = Sarabun({
  subsets: ["latin", "thai"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-sarabun",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Standard Batch — กาแฟคั่วใหม่ทุกสัปดาห์",
  description:
    "เมล็ดกาแฟคุณภาพระดับคาเฟ่ คั่วใหม่ทุกสัปดาห์ ในราคาที่จับต้องได้ บดตามวิธีชงของคุณ ส่งทั่วไทย เก็บเงินปลายทาง",
  openGraph: {
    title: "Standard Batch — กาแฟคั่วใหม่ทุกสัปดาห์",
    description:
      "เมล็ดกาแฟคุณภาพระดับคาเฟ่ คั่วใหม่ทุกสัปดาห์ ในราคาที่จับต้องได้",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="th" className={`${spaceGrotesk.variable} ${sarabun.variable}`}>
      <body>{children}</body>
    </html>
  );
}
