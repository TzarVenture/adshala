import "../styles/index.scss"
import type { Metadata } from "next";
import Script from "next/script";
import AppProviders from "@/components/common/providers/AppProviders";
import { NewYearCover } from "@/components/common/NewYear/NewYearCover";

// Defaults only: a page with its own metadata (course pages, homepage, etc.) replaces these.
export const metadata: Metadata = {
  metadataBase: new URL("https://www.adshalaa.com"),
  title: "Adsshala | Tech & AI Courses in Mumbai",
  description: "Adsshala offers job-ready Java Full Stack, Flutter, Data Science and Digital Marketing courses in Mumbai with live projects, a paid internship and placement support.",
  icons: { icon: "/favicon.png" },
};

const isDev = process.env.NODE_ENV === 'development'

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning={isDev}>
      <head>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Poppins:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400;1,500;1,600&display=swap" />
      </head>
      <body suppressHydrationWarning={true}>
        {/* New Year overlay: on screen from the first paint when it is due */}
        <NewYearCover />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-MKP87EQCYY"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-MKP87EQCYY');
          `}
        </Script>
        {/* Facebook Pixel */}
        <Script id="facebook-pixel" strategy="afterInteractive">
          {`
    !function(f,b,e,v,n,t,s){
      if(f.fbq)return;
      n=f.fbq=function(){
        n.callMethod ?
        n.callMethod.apply(n,arguments) : n.queue.push(arguments)
      };
      if(!f._fbq)f._fbq=n;
      n.push=n;
      n.loaded=!0;
      n.version='2.0';
      n.queue=[];
      t=b.createElement(e);
      t.async=!0;
      t.src=v;
      s=b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t,s);
    }(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');

    fbq('init', '1710089386893547');
    fbq('track', 'PageView');
  `}
        </Script>

        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=1710089386893547&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
