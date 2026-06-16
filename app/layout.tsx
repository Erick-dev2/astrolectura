import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

const PIXEL_ID = "3295087950678910";

export const metadata: Metadata = {
  title: "AstroLectura — Tu horóscopo personalizado",
  description: "Descubre qué te depara el universo este mes. Horóscopo personalizado según tu fecha de nacimiento exacta. Por solo 1€.",
  openGraph: {
    title: "AstroLectura — Tu horóscopo personalizado",
    description: "Descubre qué te depara el universo este mes por solo 1€.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className="h-full" style={{ backgroundColor: "#0D1B2A" }}>
      <head>
        <meta name="theme-color" content="#0D1B2A" />
        <meta name="facebook-domain-verification" content="m2iv2292zon4kquahy5me2k7c7g8uj" />
      </head>
      <body className="min-h-full cosmic-bg">
        {children}
        <Script id="fb-pixel" strategy="afterInteractive">{`
          !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
          n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
          n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
          t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}
          (window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
          fbq('init','${PIXEL_ID}');fbq('track','PageView');
        `}</Script>
        <noscript>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img height="1" width="1" style={{ display: "none" }}
            src={`https://www.facebook.com/tr?id=${PIXEL_ID}&ev=PageView&noscript=1`}
            alt=""
          />
        </noscript>
      </body>
    </html>
  );
}
