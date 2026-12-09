import AuthRedirect from "@/components/auth/AuthRedirect";
import { LocationPermissionBanner } from "@/components/location/LocationPermissionBanner";
import type { Metadata } from "next";

const SITE_URL = "https://elsembrador.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  applicationName: "El Sembrador",

  title: {
    default:
      "El Sembrador | Plataforma Agropecuaria, Agroservicios y Veterinaria",
    template: "%s | El Sembrador",
  },

  description:
    "El Sembrador es una plataforma agropecuaria para productores, ganaderos y agricultores. Descubre productos veterinarios, insumos agrícolas, agroservicios, marketplace y herramientas para la gestión ganadera en Centroamérica.",

  keywords: [
    "El Sembrador",
    "plataforma agropecuaria",
    "sistema agropecuario",
    "software agropecuario",
    "software agroservicios",
    "software ganadero",
    "gestión ganadera",
    "gestión agrícola",
    "agroservicios",
    "productos agropecuarios",
    "productos veterinarios",
    "insumos agrícolas",
    "insumos ganaderos",
    "marketplace agropecuario",
    "control de ganado",
    "reproducción bovina",
    "gestión de fincas",
    "agricultura",
    "ganadería",
    "Honduras",
    "Guatemala",
    "El Salvador",
    "Nicaragua",
    "Costa Rica",
    "Panamá",
    "Belice",
    "Centroamérica",
  ],

  authors: [{ name: "El Sembrador" }],
  creator: "El Sembrador",
  publisher: "El Sembrador",

  category: "Agricultura y ganadería",

  alternates: {
    canonical: SITE_URL,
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
    locale: "es_HN",
    url: SITE_URL,
    siteName: "El Sembrador",
    title: "El Sembrador | Plataforma Agropecuaria para Centroamérica",
    description:
      "Descubre una plataforma para el sector agrícola y ganadero: agroservicios, productos veterinarios, marketplace y herramientas de gestión agropecuaria.",
    images: [
      {
        url: "/images/og/elsembrador.jpg",
        width: 1200,
        height: 630,
        alt: "El Sembrador - Plataforma agropecuaria",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "El Sembrador | Plataforma Agropecuaria",
    description:
      "Agroservicios, productos veterinarios, marketplace y soluciones para la gestión agrícola y ganadera en Centroamérica.",
    images: ["/images/og/elsembrador.jpg"],
  },

  icons: {
    icon: "/favicon.ico",
    apple: "/apple-icon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <AuthRedirect>
        {children}
        <LocationPermissionBanner />
      </AuthRedirect>
    </>
  );
}
