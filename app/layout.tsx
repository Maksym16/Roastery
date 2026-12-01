import type { Metadata, Viewport } from "next";
import { Montserrat } from "next/font/google";

import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/Footer";
import ModalProvider from "@/providers/modal-provider";
import { ToasterProvider } from "@/providers/toast-provider";
import MotionProvider from "@/components/motion/MotionProvider";
import getCategories from "@/actions/get-categories";

// One family for everything (like the reference): bold uppercase display, regular body.
const montserrat = Montserrat({
  subsets: ["latin", "cyrillic"],
  style: ["normal", "italic"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "The Roastery — Specialty coffee, roasted in small batches", template: "%s · The Roastery" },
  description:
    "Single-origin beans and house blends, roasted weekly and shipped fresh to your door.",
};

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  // Categories feed the header menu overlay; a failed fetch shouldn't take the whole site down.
  const categories = await getCategories().catch(() => []);

  return (
    <html lang="en" className={montserrat.variable}>
      <body>
        <MotionProvider>
          <ToasterProvider />
          <ModalProvider />
          <Header categories={categories} />
          <main id="main" className="pt-[var(--header-h)]">
            {children}
          </main>
          <Footer categories={categories} />
        </MotionProvider>
      </body>
    </html>
  );
}
