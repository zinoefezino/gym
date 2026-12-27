import type { Metadata } from "next";
import { Anton, Inter } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PreviewBranding from "@/components/PreviewBranding";
import WhatsAppButton from "@/components/WhatsAppButton";
import "./globals.css";

// Anton is the display face for headings; Inter carries body copy.
const anton = Anton({
  variable: "--font-anton",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Gym Fitness | Gym in Effurun, Warri",
  description:
    "Gym Fitness in Effurun, Warri. First session free, membership from ₦25,000 a month, 20 classes a week, open 5am to 11pm on weekdays.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${anton.variable} ${inter.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-charcoal font-sans text-offwhite">
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important;clip-path:none!important}`}</style>
        </noscript>
        <PreviewBranding />
        <Header />
        {children}
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
