import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { SmoothScroll } from "@/components/SmoothScroll";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://caribbeanops.com"),
  title: {
    default: "CaribbeanOPS | Operational Performance Systems",
    template: "%s | CaribbeanOPS",
  },
  description:
    "CaribbeanOPS builds operational performance systems for businesses in Curaçao: on-site audits, document automation, custom tools, and privacy-first AI.",
  openGraph: {
    title: "CaribbeanOPS | Operational Performance Systems",
    description:
      "On-site operational systems for Curaçao: audits, automation, custom tools, and privacy-first AI.",
    url: "https://caribbeanops.com",
    siteName: "CaribbeanOPS",
    images: [
      {
        url: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/images/brand/caribbeanops-logo-navy-bg.jpg`,
        alt: "CaribbeanOPS logo on a navy background",
      },
    ],
    locale: "en",
    type: "website",
  },
};

const organization = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "CaribbeanOPS",
  description: "Operational Performance Systems",
  url: "https://caribbeanops.com",
  areaServed: "Curaçao",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`}>
      <body className="bg-navy font-sans text-white">
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.toggle('reduce-motion',window.matchMedia('(prefers-reduced-motion: reduce)').matches)",
          }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[80] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-navy"
        >
          Skip to content
        </a>
        <SmoothScroll>
          <Navbar />
          <div id="main">{children}</div>
          <Footer />
        </SmoothScroll>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
        />
      </body>
    </html>
  );
}
