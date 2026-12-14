import { Nunito, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { SITE, SEO } from "@/data/site";
import FloatingContact from "@/components/FloatingContact";

const nunito = Nunito({ subsets: ["latin"], variable: "--font-nunito", display: "swap" });
const display = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-display", display: "swap", weight: ["600", "700", "800"] });

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: { absolute: SEO.home.title },
  description: SEO.home.description,
  icons: { icon: "/wp-content/uploads/2023/09/cropped-cropped-ews-logo-trns-1-270x270.png" },
  other: { "theme-color": "#1bb0ce", "msvalidate.01": SITE.verification.msvalidate, "p:domain_verify": SITE.verification.pinterest },
  verification: { google: SITE.verification.google, yandex: SITE.verification.yandex },
};

export const viewport = { width: "device-width", initialScale: 1, themeColor: "#1bb0ce" };

export default function RootLayout({ children }) {
  return (
    <html lang="en-GB" className={`${nunito.variable} ${display.variable}`}>
    
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <FloatingContact />
      </body>
    </html>
  );
}