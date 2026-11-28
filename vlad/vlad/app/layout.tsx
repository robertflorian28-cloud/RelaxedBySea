import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/geist";
import "@fontsource-variable/jetbrains-mono";
import { WhatsappLogo } from "@phosphor-icons/react/dist/ssr";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { CookieBanner } from "@/components/cookie-banner";
import { JsonLd } from "@/components/json-ld";
import { contact, rooms } from "@/data/site";
import {
  bookingUrl,
  defaultSeoDescription,
  defaultSocialImage,
  googleMapsUrl,
  propertyCoordinates,
  siteName,
  siteUrl,
} from "@/data/seo";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: siteName,
  title: {
    default: "Cazare Costinești | Relax by the Sea",
    template: "%s | Relax by the Sea",
  },
  description: defaultSeoDescription,
  authors: [{ name: siteName, url: siteUrl }],
  creator: siteName,
  publisher: siteName,
  category: "travel",
  formatDetection: {
    address: false,
    email: false,
    telephone: false,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "ro_RO",
    siteName,
    title: "Cazare Costinești | Relax by the Sea",
    description: defaultSeoDescription,
    url: "/",
    images: [defaultSocialImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cazare Costinești | Relax by the Sea",
    description: defaultSeoDescription,
    images: [defaultSocialImage.url],
  },
  alternates: { canonical: "/" },
  other: {
    "geo.region": "RO-CT",
    "geo.placename": "Costinești",
    "geo.position": `${propertyCoordinates.latitude};${propertyCoordinates.longitude}`,
    ICBM: `${propertyCoordinates.latitude}, ${propertyCoordinates.longitude}`,
  },
};

export const viewport: Viewport = {
  themeColor: "#10151c",
  colorScheme: "light",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const lodgingBusiness = {
    "@type": "LodgingBusiness",
    "@id": `${siteUrl}/#cazare`,
    name: siteName,
    legalName: contact.company,
    taxID: contact.cui.replace(/\D/g, ""),
    description: defaultSeoDescription,
    url: `${siteUrl}/`,
    telephone: `+${contact.phone}`,
    email: contact.email,
    logo: `${siteUrl}/images/logo-optimized.png`,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Str. Henri Coandă nr. 48",
      addressLocality: "Costinești",
      addressRegion: "Constanța",
      addressCountry: "RO",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: propertyCoordinates.latitude,
      longitude: propertyCoordinates.longitude,
    },
    image: [
      `${siteUrl}/images/room-1/01.jpg`,
      `${siteUrl}/images/room-2/01.jpg`,
      `${siteUrl}/images/room-3/01.jpg`,
      `${siteUrl}/images/gratar.jpg`,
    ],
    hasMap: googleMapsUrl,
    sameAs: [bookingUrl, googleMapsUrl],
    priceRange: "140-500 RON",
    currenciesAccepted: "RON",
    paymentAccepted: ["Numerar", "Transfer bancar"],
    checkinTime: "14:00",
    checkoutTime: "11:00",
    petsAllowed: false,
    smokingAllowed: false,
    knowsLanguage: ["ro"],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: `+${contact.phone}`,
      contactType: "reservations",
      availableLanguage: ["Romanian"],
    },
    containsPlace: rooms.map((room) => ({
      "@id": `${siteUrl}/cazare/${room.slug}/#camera`,
    })),
    amenityFeature: [
      "Parcare gratuită",
      "Wi-Fi gratuit",
      "Aer condiționat",
      "Foișor și grătar",
    ].map((name) => ({
      "@type": "LocationFeatureSpecification",
      name,
      value: true,
    })),
  };

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      lodgingBusiness,
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        name: siteName,
        url: `${siteUrl}/`,
        inLanguage: "ro-RO",
        publisher: { "@id": `${siteUrl}/#cazare` },
      },
    ],
  };

  return (
    <html lang="ro">
      <body>
        <a className="skip-link" href="#main-content">Sari la conținut</a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
        <a className="floating-whatsapp" href={`https://wa.me/${contact.phone}?text=${encodeURIComponent("Bună ziua! Doresc informații despre cazare.")}`} aria-label="Contactează Relax by the Sea pe WhatsApp">
          <WhatsappLogo size={25} weight="fill" />
          <span>Disponibilitate</span>
        </a>
        <CookieBanner />
        <JsonLd data={schema} />
      </body>
    </html>
  );
}
