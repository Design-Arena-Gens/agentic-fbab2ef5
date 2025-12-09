import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://agentic-fbab2ef5.vercel.app"),
  title: {
    default: "Adcraze | Performance Marketing Agency",
    template: "%s | Adcraze",
  },
  description:
    "Adcraze is the performance-obsessed marketing agency in Ahmedabad delivering ROI-focused social, search, and local campaigns.",
  openGraph: {
    title: "Adcraze | Performance Marketing Agency",
    description:
      "Adcraze partners with ambitious Ahmedabad brands to build performance funnels that convert curious clicks into revenue.",
    url: "https://agentic-fbab2ef5.vercel.app",
    siteName: "Adcraze",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Adcraze | Performance Marketing Agency",
    description:
      "Performance marketing sprints for ambitious Ahmedabad brands. Social, search, SEO, and local domination.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} bg-[#0F1115] text-white antialiased`}
      >
        <div className="min-h-screen bg-[#0F1115] text-white">
          <Header />
          <main className="mx-auto w-full max-w-6xl flex-1 px-6 pb-20 pt-12">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
