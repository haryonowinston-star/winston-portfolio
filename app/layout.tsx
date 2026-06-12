import type { Metadata } from "next";
import { Bodoni_Moda, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const bodoniModa = Bodoni_Moda({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Winston Kresna Haryono — Digital Marketing & Website Specialist",
  description:
    "Digital marketing and website specialist with 3+ years of international experience across Melbourne and Jakarta. Skilled in campaign strategy, SEO-driven website development, and data-driven analytics.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${bodoniModa.variable} ${plusJakarta.variable} font-body antialiased bg-white text-slate-900`}
      >
        {children}
      </body>
    </html>
  );
}
