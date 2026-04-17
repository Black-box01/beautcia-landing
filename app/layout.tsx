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
        
        {/* Meta Pixel Code */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              !function(f,b,e,v,n,t,s)
              {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s)}(window, document,'script',
              'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', '2145501376280698');
              fbq('track', 'PageView');
            `,
          }}
        />
        <noscript>
          <img 
            height="1" 
            width="1" 
            style={{ display: 'none' }}
            src="https://www.facebook.com/tr?id=2145501376280698&ev=PageView&noscript=1"
          />
        </noscript>
        {/* End Meta Pixel Code */}

        {/* Microsoft Clarity Code */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function(c,l,a,r,i,t,y){
                c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
              })(window, document, "clarity", "script", "wd0rfeykma");
            `,
          }}
        />
        {/* End Microsoft Clarity Code */}
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
