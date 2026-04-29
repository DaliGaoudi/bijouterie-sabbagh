import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Bijouterie Sabbagh | L'Héritage rencontre l'Élégance Moderne",
  description: "Artisan joaillier haut de gamme dans la Médina de Sousse, Tunisie. Deux générations de savoir-faire proposant des créations sur mesure, une mise à taille rapide et des bijoux traditionnels de mariage.",
  openGraph: {
    title: "Bijouterie Sabbagh | Artisan Joaillier à Sousse",
    description: "Découvrez l'héritage et l'élégance moderne à la Bijouterie Sabbagh. Spécialiste de la création sur mesure, des réparations rapides et des bijoux traditionnels de mariage de Sousse.",
    type: "website",
    locale: "fr_TN",
    url: "https://bijouteriesabbagh.com", // Replace with real domain if available
    siteName: "Bijouterie Sabbagh",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "JewelryStore",
  "name": "Bijouterie Sabbagh",
  "image": "", // Update with an actual image URL after deployment
  "@id": "",
  "url": "https://bijouteriesabbagh.com",
  "telephone": "+21696021021",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Près du Souk el Cald",
    "addressLocality": "Sousse",
    "addressRegion": "Gouvernorat de Sousse",
    "postalCode": "4000",
    "addressCountry": "TN"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 35.82539,
    "longitude": 10.63699
  },
  "openingHoursSpecification": {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday"
    ],
    "opens": "09:00",
    "closes": "18:00"
  },
  "sameAs": []
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${inter.variable} ${playfair.variable} antialiased min-h-screen flex flex-col`}>
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
