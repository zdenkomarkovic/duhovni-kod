import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Duhovni Kod - Putovanja na Kosovo i Metohiju",
  description:
    "Udruženje Duhovni Kod organizuje putovanja na Kosovo i Metohiju uz stručno vođenje. Pridružite nam se na putovanju različitom od svih drugih, uz dружење, priče iz istorije i duhovno nadahnuće.",
  keywords:
    "kosovo i metohija, duhovna putovanja, kulturna baština, manastiri, putovanja srbija, srpske svetinje",
  icons: {
    icon: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="sr" className="scroll-smooth">
      <head>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-MEBF7Q750W"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-MEBF7Q750W');
          `}
        </Script>
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
