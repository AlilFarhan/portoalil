import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";
import { PORTFOLIO_DATA } from "@/data/portfolio";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${PORTFOLIO_DATA.personal.fullName} — Full-Stack Web Developer, AI Automation & Creative Lab`,
  description:
    "Portofolio resmi Chalil (Banda Aceh, Indonesia) — Full-Stack Web Developer, AI Automation Builder (n8n & AI Agent), dan Creative Content Creator.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${plusJakarta.variable} dark`}>
      <body className="min-h-screen bg-[#060608] font-sans text-zinc-100 antialiased">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
