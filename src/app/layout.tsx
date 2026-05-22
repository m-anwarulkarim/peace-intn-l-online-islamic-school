import type { Metadata } from "next";
import { Geist, Geist_Mono, Hind_Siliguri } from "next/font/google";

import "./globals.css";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";

const hindSiliguri = Hind_Siliguri({
  variable: "--font-bangla",
  subsets: ["bengali"],
  weight: ["300", "400", "500", "600", "700"],
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Peace Intn’l Online Islamic School",
    template: "%s | Peace Intn’l Online Islamic School",
  },
  description:
    "Peace Intn’l Online Islamic School offers online Islamic, Quran, Hifz, Spoken English, Nasheed, Bangla recitation and presentation courses for children worldwide.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="bn"
      suppressHydrationWarning
      className={`
        ${geistSans.variable}
        ${geistMono.variable}
        ${hindSiliguri.variable}
        scroll-smooth
      `}
    >
      <body className="min-h-screen overflow-x-hidden bg-[#eef6ff] text-slate-900 antialiased">
        {/* FULL FIXED BACKGROUND */}
        <div className="fixed inset-0 -z-50">
          {/* Background Image */}
          <div
            className="
        absolute inset-0
        bg-cover
        bg-center
        bg-fixed
        bg-no-repeat
        opacity-[0.35]
      "
            style={{
              backgroundImage: "url('/background-1.png')",
            }}
          />

          {/* VERY LIGHT OVERLAY */}
          <div className="absolute inset-0 bg-white/20" />

          {/* SOFT GRADIENT */}
          <div
            className="
        absolute inset-0
        bg-gradient-to-b
        from-white/30
        via-transparent
        to-white/30
      "
          />
        </div>

        {/* WEBSITE CONTENT */}
        <div className="relative z-10">
          <main>
            <Navbar />
            {children}
            <Footer />
          </main>
        </div>
      </body>
    </html>
  );
}
