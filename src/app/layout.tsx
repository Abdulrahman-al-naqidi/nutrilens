import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://nutrilens.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "NutriLens — Smart Food Barcode Scanner & Nutritional Analysis",
    template: "%s | NutriLens",
  },
  description:
    "Scan any food barcode or search thousands of grocery products to inspect Nutri-Score grades, NOVA processing levels, hidden additives, and healthier category alternatives powered by Open Food Facts.",
  applicationName: "NutriLens",
  keywords: [
    "NutriLens",
    "food barcode scanner",
    "Nutri-Score checker",
    "NOVA food classification",
    "food additives analyzer",
    "healthy food alternatives",
    "Open Food Facts",
  ],
  authors: [
    { name: "Abdulrahman Al-Naqidi" },
    { name: "Engy Saeed", url: "https://github.com/Engy2003" },
    { name: "Mayada Mahmoud" },
    { name: "Walaa Hisham" },
  ],
  creator: "NutriLens Team",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
    },
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "NutriLens",
    title: "NutriLens — Know What’s Really Inside Your Food",
    description:
      "Instant barcode scanning and science-backed nutritional insights: check Nutri-Score, NOVA processing rank, E-number additives, and healthier swaps in seconds.",
  },
  twitter: {
    card: "summary",
    title: "NutriLens — Smart Food Barcode Scanner",
    description:
      "Scan food barcodes to inspect Nutri-Score grades, additives, and healthier alternatives.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
<<<<<<< HEAD
      <body className="flex min-h-screen flex-col bg-[#F3F7F4] text-slate-900 antialiased transition-colors duration-200 dark:bg-[#0D131A] dark:text-[#E3EAEF] font-sans pb-20 md:pb-0">
        <div className="ambient" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <div className="scroll-progress" aria-hidden="true" />
=======
      <body className="flex min-h-screen flex-col bg-[#F8FAFC] text-[#0F172A] antialiased transition-colors duration-200 dark:bg-[#0B0F19] dark:text-[#F8FAFC] font-sans pb-20 md:pb-0">
>>>>>>> upstream/main
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <MobileBottomNav />
        </ThemeProvider>
      </body>
    </html>
  );
}