import type { Metadata } from "next";
import { Playfair_Display, Raleway } from "next/font/google";
import { headers } from "next/headers";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import CookieBanner from "@/components/layout/CookieBanner";
import "@/styles/globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-playfair",
  display: "swap",
});

const raleway = Raleway({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-raleway",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "M.J. Gestión Inmobiliaria y Financiera | Tenerife",
    template: "%s | M.J. Gestión Inmobiliaria",
  },
  description:
    "Más de 30 años de experiencia en el mercado inmobiliario canario. Compraventa, alquiler, obra nueva, gestión hipotecaria y asesoría integral en Tenerife, El Hierro, La Palma y La Gomera.",
  keywords: [
    "inmobiliaria tenerife",
    "comprar piso tenerife",
    "alquiler tenerife",
    "obra nueva canarias",
    "gestión inmobiliaria",
    "hipotecas canarias",
    "M.J. Gestión Inmobiliaria",
  ],
  openGraph: {
    title: "M.J. Gestión Inmobiliaria y Financiera",
    description: "Más que agentes, tus asesores de confianza, expertos en hogares.",
    type: "website",
    locale: "es_ES",
  },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const headersList = await headers();
  const pathname = headersList.get("x-pathname") || "";
  const isAdmin = pathname.startsWith("/admin");

  return (
    <html lang="es" className={`${playfair.variable} ${raleway.variable}`}>
      <head>
        {!isAdmin && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": ["RealEstateAgent", "LocalBusiness"],
                name: "M.J. Gestión Inmobiliaria y Financiera",
                description:
                  "Gestión inmobiliaria integral en Tenerife con más de 30 años de experiencia.",
                telephone: "+34629792222",
                email: "mjinmobiliaria@hotmail.com",
                address: [
                  {
                    "@type": "PostalAddress",
                    streetAddress: "Av. del Obispo Pérez Cáceres, 15",
                    addressLocality: "Güímar",
                    addressRegion: "Santa Cruz de Tenerife",
                    postalCode: "38500",
                    addressCountry: "ES",
                  },
                  {
                    "@type": "PostalAddress",
                    streetAddress: "C. Fragata Danmark, 1, local 5",
                    addressLocality: "Santa Cruz de Tenerife",
                    postalCode: "38005",
                    addressCountry: "ES",
                  },
                ],
                areaServed: ["Tenerife", "El Hierro", "La Palma", "La Gomera"],
              }),
            }}
          />
        )}
      </head>
      <body className="font-body">
        {!isAdmin && <Header />}
        <main>{children}</main>
        {!isAdmin && <Footer />}
        {!isAdmin && <WhatsAppButton />}
        {!isAdmin && <CookieBanner />}
      </body>
    </html>
  );
}
