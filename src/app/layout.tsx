import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

import { LanguageProvider } from "@/context/LanguageContext";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://carloscanofernandez.com"),
  title: "Carlos Cano Fernández | SEO, GEO & Growth Lead",
  description: "SEO, GEO & growth lead with 15 years in technical SEO, data and attribution. AI-search citations +158%, 16x conversion lift, tools built with AI.",
  openGraph: {
    title: "Carlos Cano Fernández | SEO, GEO & Growth Lead",
    description: "SEO, GEO & growth lead with 15 years in technical SEO, data and attribution. AI-search citations +158%, 16x conversion lift, tools built with AI.",
    url: "https://carloscanofernandez.com",
    siteName: "Carlos Cano Fernández CV",
    locale: "es_ES",
    type: "website",
    images: [
      {
        url: "/opengraph-image.png?v=2",
        width: 1200,
        height: 630,
        alt: "Carlos Cano Fernández | SEO, GEO & Growth Lead",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Carlos Cano Fernández | SEO, GEO & Growth Lead",
    description: "SEO, GEO & growth lead with 15 years in technical SEO, data and attribution. AI-search citations +158%, 16x conversion lift, tools built with AI.",
    images: ["/twitter-image.png?v=2"],
  },
  icons: {
    icon: "/icon.png?v=2",
    apple: "/apple-icon.png?v=2",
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
        className={`${inter.variable} antialiased`}
      >
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
