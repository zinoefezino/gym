import type { Metadata } from "next";
import { Archivo, Manrope } from "next/font/google";
import Header from "@/components/Header";
import SampleBar from "@/components/SampleBar";
import Footer from "@/components/Footer";
import PreviewBranding from "@/components/PreviewBranding";
import WhatsAppButton from "@/components/WhatsAppButton";
import "./globals.css";

// Archivo extra bold carries the headings; Manrope carries body copy.
const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: ["700", "800"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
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
    <html lang="en" className={`${archivo.variable} ${manrope.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col overflow-x-clip bg-charcoal font-sans text-offwhite">
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important;clip-path:none!important}`}</style>
        </noscript>
        <PreviewBranding />
        <SampleBar />
        <Header />
        {children}
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
