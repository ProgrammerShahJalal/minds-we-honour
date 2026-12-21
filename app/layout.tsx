import type { Metadata } from "next";
import { Anton, Poppins } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";
import { site } from "@/data/site";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ScrollEffects } from "@/components/ScrollEffects";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      name: site.name,
      url: site.url,
      description: site.description,
      inLanguage: "en",
      publisher: { "@id": `${site.url}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${site.url}/#person`,
      name: site.host.name,
      url: site.url,
      jobTitle: site.host.role,
      email: site.email,
      image: `${site.url}/md-shah-jalal.jpeg`,
      homeLocation: {
        "@type": "Place",
        name: site.host.location,
      },
      sameAs: [
        site.socials.linkedin,
        site.socials.facebook,
        site.socials.instagram,
        site.socials.youtube,
        site.host.website,
        site.host.siteready,
      ],
    },
    {
      "@type": "Organization",
      "@id": `${site.url}/#organization`,
      name: site.name,
      url: site.url,
      logo: `${site.url}/logo.svg`,
      email: site.email,
      founder: { "@id": `${site.url}/#person` },
      sameAs: [
        site.socials.linkedin,
        site.socials.facebook,
        site.socials.instagram,
        site.socials.youtube,
      ],
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "guest suggestions",
          email: site.email,
          telephone: site.whatsappNumber,
          availableLanguage: ["en", "bn"],
        },
      ],
    },
  ],
};

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const anton = Anton({
  variable: "--font-anton",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export const viewport = {
  themeColor: "#06231c",
};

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
      className={`${poppins.variable} ${anton.variable} h-full scroll-smooth`}
      suppressHydrationWarning
    >
      <body id="top" className="min-h-full bg-[#f7f3e8] font-sans text-[#16302a] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\u003c"),
          }}
        />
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
