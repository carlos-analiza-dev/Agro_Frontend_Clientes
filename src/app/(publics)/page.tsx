import HomeClient from "@/components/home/HomeClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://elsembrador.app"),

  title: {
    absolute:
      "El Sembrador | Agroservicios, Veterinaria y Marketplace Agropecuario",
  },

  description:
    "El Sembrador ofrece agroservicios, productos veterinarios, soluciones para el ganado y un marketplace agropecuario para productores de Centroamérica.",

  keywords: [
    "agroservicios en Honduras",
    "agropecuaria Honduras",
    "productos veterinarios",
    "veterinaria para ganado",
    "venta de ganado",
    "marketplace agropecuario",
    "productos agrícolas",
    "gestión ganadera",
    "agricultura Centroamérica",
    "El Sembrador",
  ],

  authors: [{ name: "El Sembrador" }],

  openGraph: {
    title: "El Sembrador | Agroservicios y Veterinaria",
    description:
      "Encuentra productos agropecuarios, servicios veterinarios y soluciones para el sector agrícola y ganadero de Centroamérica.",
    url: "/",
    siteName: "El Sembrador",
    locale: "es_HN",
    type: "website",
    images: [
      {
        url: "/images/logo.png",
        width: 1200,
        height: 630,
        alt: "El Sembrador - Agroservicios y Veterinaria",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "El Sembrador | Agroservicios y Veterinaria",
    description:
      "Productos agropecuarios, servicios veterinarios y soluciones para el campo centroamericano.",
    images: ["/images/logo.png"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return <HomeClient />;
}
