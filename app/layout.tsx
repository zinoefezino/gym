import type { Metadata } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PreviewBranding from "@/components/PreviewBranding";
import WhatsAppButton from "@/components/WhatsAppButton";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Gym Fitness — Gym in Effurun, Warri",
  description:
    "Gym Fitness in Effurun, Warri. First session free, membership from ₦25,000 a month, 20 classes a week, open 5am to 11pm on weekdays.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${bricolage.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-charcoal text-offwhite">
        <PreviewBranding />
        <Header />
        {children}
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
