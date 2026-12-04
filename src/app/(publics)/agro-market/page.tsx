import type { Metadata } from "next";
import AgroMarketPublicPage from "./ui/AgroMarketPublicPage";

export const metadata: Metadata = {
  title: "Marketplace Agropecuario | Compra y Venta de Ganado",

  description:
    "Descubre nuestro marketplace agropecuario. Compra y vende ganado bovino, animales, productos agrícolas y encuentra publicaciones de productores en Honduras y Centroamérica.",

  keywords: [
    "marketplace agropecuario",
    "venta de ganado en Honduras",
    "compra de ganado",
    "venta de animales",
    "ganado bovino",
    "venta de ganado Brahman",
    "productos agropecuarios",
    "mercado ganadero",
    "El Sembrador",
  ],

  alternates: {
    canonical: "/agro-market",
  },

  openGraph: {
    title: "Marketplace Agropecuario | El Sembrador",
    description:
      "Encuentra animales, ganado y productos agropecuarios en el marketplace de El Sembrador.",
    url: "/agro-market",
    siteName: "El Sembrador",
    locale: "es_HN",
    type: "website",
    images: [
      {
        url: "/images/logo.png",
        width: 1200,
        height: 630,
        alt: "Marketplace Agropecuario El Sembrador",
      },
    ],
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function AgroMarketPage() {
  return <AgroMarketPublicPage />;
}
