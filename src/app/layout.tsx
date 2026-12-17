import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { getSeoSettings } from "@/lib/portfolio-data";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getSeoSettings();
  const title = seo?.title || "Millat Sarker Himel | Full-Stack MERN Developer";
  const description = seo?.description || "Millat Sarker Himel is a Full-Stack and MERN Stack Developer building fast, accessible web applications.";
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://millat-portfolio.vercel.app";
  return {
    metadataBase: new URL(baseUrl),
    title: { default: title, template: "%s | Millat Sarker Himel" },
    description,
    keywords: seo?.keywords?.length ? seo.keywords : ["Millat Sarker Himel", "MERN Stack Developer", "Full-Stack Developer", "Next.js", "React", "Bangladesh"],
    verification: {
      google: seo?.googleVerification || process.env.GOOGLE_SITE_VERIFICATION,
      other: (seo?.bingVerification || process.env.BING_SITE_VERIFICATION)
        ? { "msvalidate.01": (seo?.bingVerification || process.env.BING_SITE_VERIFICATION) as string }
        : undefined,
    },
    alternates: { canonical: seo?.canonicalUrl || "/" },
    robots: { index: seo?.robotsIndex !== false, follow: seo?.robotsFollow !== false },
    openGraph: {
      type: "website",
      locale: "en_US",
      title: seo?.ogTitle || title,
      description: seo?.ogDescription || description,
      url: "/",
      images: seo?.ogImage ? [{ url: seo.ogImage }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: seo?.twitterTitle || title,
      description: seo?.twitterDescription || description,
      images: seo?.twitterImage ? [seo.twitterImage] : undefined,
    },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0b0f17",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${inter.variable} ${jetBrainsMono.variable} scroll-smooth bg-[#0b0f17] motion-reduce:scroll-auto`}>
      <body className="min-h-screen min-w-[320px] overflow-x-hidden bg-[#0b0f17] font-sans text-slate-100 antialiased">
        {children}
        {process.env.VERCEL === "1" && <Analytics />}
      </body>
    </html>
  );
}
