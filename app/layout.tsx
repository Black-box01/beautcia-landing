import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Beautcia - The Digital Infrastructure for Beauty Services",
  description: "Discover, book, and experience premium beauty services at your fingertips. Connect with top-rated professionals, manage appointments seamlessly, and grow your beauty business effortlessly.",
  keywords: ["beauty services", "appointment booking", "hair salon", "makeup artist", "nail salon", "skincare", "beauty platform", "SaaS"],
  authors: [{ name: "Beautcia Team" }],
  creator: "Beautcia",
  publisher: "Beautcia",
  robots: "index, follow",
  openGraph: {
    title: "Beautcia - The Digital Infrastructure for Beauty Services",
    description: "Discover, book, and experience premium beauty services at your fingertips.",
    url: "https://beautcia.com",
    siteName: "Beautcia",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Beautcia Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Beautcia - The Digital Infrastructure for Beauty Services",
    description: "Discover, book, and experience premium beauty services at your fingertips.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <meta name="theme-color" content="#B28B53" />
        <link rel="canonical" href="https://beautcia.com" />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
