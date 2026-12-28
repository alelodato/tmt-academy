import { Barlow, Saira_Condensed } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AnimazioniScroll from "@/components/AnimazioniScroll";
import TornaSu from "@/components/TornaSu";
import { contatti, siteUrl, titolare } from "@/lib/contatti";
import "./globals.css";

const saira = Saira_Condensed({
  variable: "--font-saira",
  subsets: ["latin"],
  weight: ["300", "500", "600", "700"],
  display: "swap",
});

const barlow = Barlow({
  variable: "--font-barlow",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const descrizione =
  "TMT Academy, Tactical Mindset Training Academy di Roma: formazione professionale nell'ambito della sicurezza con esperti del settore.";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "TMT Academy · Tactical Mindset Training Academy",
    template: "%s | TMT Academy",
  },
  description: descrizione,
  openGraph: {
    type: "website",
    locale: "it_IT",
    siteName: "TMT Academy",
    title: "TMT Academy · Tactical Mindset Training Academy",
    description: descrizione,
    images: [{ url: "/hero.jpg", width: 1920, height: 1080, alt: "TMT Academy" }],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: "TMT Academy",
  alternateName: "Tactical Mindset Training Academy",
  url: siteUrl,
  logo: `${siteUrl}/logo-tmt-academy.png`,
  email: contatti.email,
  vatID: `IT${titolare.partitaIva}`,
  telephone: "+393518303381",
  address: {
    "@type": "PostalAddress",
    addressLocality: contatti.citta,
    addressRegion: "RM",
    addressCountry: "IT",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="it" className={`${saira.variable} ${barlow.variable} antialiased`}>
      <body className="flex min-h-screen flex-col bg-black font-body text-bone">
        <a
          href="#contenuto"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-amber focus:px-4 focus:py-2 focus:text-black"
        >
          Vai al contenuto
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Navbar />
        <main id="contenuto" className="flex-1">
          {children}
        </main>
        <Footer />
        <TornaSu />
        <AnimazioniScroll />
      </body>
    </html>
  );
}
