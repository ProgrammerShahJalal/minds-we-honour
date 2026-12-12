import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";
import { site } from "@/data/site";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ScrollEffects } from "@/components/ScrollEffects";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "Minds We Honour | Conversations by Md Shah Jalal",
  description: site.description,
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
    shortcut: ["/favicon-32.png"],
  },
  openGraph: {
    title: "Minds We Honour | Conversations by Md Shah Jalal",
    description: site.description,
    url: "/",
    siteName: site.name,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Minds We Honour, conversations by Md Shah Jalal",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Minds We Honour | Conversations by Md Shah Jalal",
    description: site.description,
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} h-full scroll-smooth`}
      suppressHydrationWarning
    >
      <body id="top" className="min-h-full bg-[#F5F5F5] font-sans text-[#223038] antialiased">
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{document.documentElement.dataset.js='true';if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.dataset.reduceMotion='true';}}catch(e){}",
          }}
        />
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <Header />
        {children}
        <Footer />
        <ScrollEffects />
      </body>
    </html>
  );
}
