import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { getSeoSettings } from "@/lib/portfolio-data";
import "./globals.css";

// const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://millatsarker.vercel.app").replace(/\/+$/, "");
// à¦²à¦¾à¦‡à¦¨ à§­:
const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://millatsarker.vercel.app").replace(/\/+$/, "");
const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Millat Sarker Himel",
  alternateName: ["Millat Sarker", "Himel", "mh_millat"],
  url: siteUrl,
  jobTitle: "Full-Stack Web Developer",
  address: { "@type": "PostalAddress", addressLocality: "Rangpur", addressCountry: "Bangladesh" },
  knowsAbout: ["React", "Next.js", "TypeScript", "Node.js", "Express.js", "MongoDB", "Prisma", "Zod"],
  sameAs: ["https://github.com/mh-millat"],
};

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
  const title = "Millat Sarker Himel | Full-Stack Developer (Next.js, React, Node.js, MongoDB, Prisma)";
  const description = "Millat Sarker Himel is a full-stack developer and React developer in Bangladesh, building modern applications with Next.js, Express, MongoDB, and Prisma.";
  const image = seo?.ogImage || "/images/projects/proposai-og.png";
  return {
    metadataBase: new URL(siteUrl),
    title: { default: title, template: "%s | Millat Sarker Himel" },
    description,
    keywords: ["Millat Sarker Himel", "Millat Sarker", "Himel", "full-stack developer", "React developer in Bangladesh", "Next.js developer", "Express", "MongoDB", "Prisma"],
    // verification: {
    //   google: seo?.googleVerification || process.env.GOOGLE_SITE_VERIFICATION,
    //   other: (seo?.bingVerification || process.env.BING_SITE_VERIFICATION)
    //     ? { "msvalidate.01": (seo?.bingVerification || process.env.BING_SITE_VERIFICATION) as string }
    //     : undefined,
    // },

    verification: {
      google:
        seo?.googleVerification ||
        process.env.GOOGLE_SITE_VERIFICATION ||
        "_fjspbDffFJqgnbDjm_fDmYOdF-a27RHSTMU-7xLmz4",
      other: (seo?.bingVerification || process.env.BING_SITE_VERIFICATION)
        ? { "msvalidate.01": (seo?.bingVerification || process.env.BING_SITE_VERIFICATION) as string }
        : undefined,
    },

    alternates: { canonical: "/" },
    robots: { index: seo?.robotsIndex !== false, follow: seo?.robotsFollow !== false },
    openGraph: {
      type: "website",
      locale: "en_US",
      title: seo?.ogTitle || title,
      description: seo?.ogDescription || description,
      url: "/",
      images: [{ url: image }],
    },
    twitter: {
      card: "summary_large_image",
      title: seo?.twitterTitle || title,
      description: seo?.twitterDescription || description,
      images: [seo?.twitterImage || image],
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
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema).replace(/</g, "\\u003c") }} />
        {children}
        {process.env.VERCEL === "1" && <Analytics />}
      </body>
    </html>
  );
}
