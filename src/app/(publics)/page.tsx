import HomeClient from "@/components/home/HomeClient";
import type { Metadata } from "next";

const SITE_URL = (
  process.env.NEXT_PUBLIC_APP_URL || "https://elsembrador.app"
).replace(/\/$/, "");

const SITE_NAME = "El Sembrador";

const SITE_DESCRIPTION =
  "El Sembrador es una plataforma digital agropecuaria para Centroamérica. Integra software de gestión ganadera y agrícola, administración de fincas, agroservicios, productos veterinarios y marketplace agropecuario para conectar empresas, productores y compradores.";

const OG_IMAGE = "/images/og/elsembrador-home.jpg";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    absolute:
      "El Sembrador | Software Agropecuario, Gestión Ganadera y Agrícola",
  },

  description: SITE_DESCRIPTION,

  applicationName: SITE_NAME,

  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  publisher: SITE_NAME,

  category: "Software agropecuario",

  keywords: [
    "software agropecuario",
    "plataforma digital agropecuaria",
    "sistema de gestión agropecuaria",
    "software para empresas agropecuarias",
    "sistema web para agroservicios",

    "software de gestión ganadera",
    "sistema de administración ganadera",
    "programa para control de ganado",
    "gestión de fincas ganaderas",
    "software para ganadería",

    "software de gestión agrícola",
    "sistema de administración agrícola",
    "plataforma para agricultores",

    "marketplace agropecuario",
    "marketplace ganadero",
    "venta de ganado",
    "productos veterinarios",
    "agroservicios",
    "servicios agropecuarios",

    "software agropecuario Centroamérica",
    "software ganadero Honduras",
    "software agrícola Guatemala",
    "plataforma agropecuaria El Salvador",
    "gestión ganadera Nicaragua",
    "software agropecuario Costa Rica",
    "marketplace agropecuario Panamá",
    "El Sembrador",
  ],

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    locale: "es_HN",
    url: SITE_URL,
    siteName: SITE_NAME,

    title: "El Sembrador | Plataforma Digital para el Sector Agropecuario",

    description: SITE_DESCRIPTION,

    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "El Sembrador - Software Agropecuario y Gestión Ganadera y Agrícola en Centroamérica",
        type: "image/jpeg",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "El Sembrador | Software Agropecuario y Gestión Ganadera",

    description: SITE_DESCRIPTION,

    images: [OG_IMAGE],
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
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      description: SITE_DESCRIPTION,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/images/logo.png`,
      },
      knowsAbout: [
        "Software agropecuario",
        "Gestión ganadera",
        "Gestión agrícola",
        "Administración de fincas",
        "Agroservicios",
        "Productos veterinarios",
        "Marketplace agropecuario",
        "Agricultura",
        "Ganadería",
      ],
      areaServed: [
        {
          "@type": "Country",
          name: "Honduras",
        },
        {
          "@type": "Country",
          name: "Guatemala",
        },
        {
          "@type": "Country",
          name: "El Salvador",
        },
        {
          "@type": "Country",
          name: "Nicaragua",
        },
        {
          "@type": "Country",
          name: "Costa Rica",
        },
        {
          "@type": "Country",
          name: "Panamá",
        },
        {
          "@type": "Country",
          name: "Belice",
        },
      ],
    },

    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: SITE_URL,
      description: SITE_DESCRIPTION,
      inLanguage: "es",
      publisher: {
        "@id": `${SITE_URL}/#organization`,
      },
    },

    {
      "@type": "SoftwareApplication",
      "@id": `${SITE_URL}/#software`,
      name: SITE_NAME,
      url: SITE_URL,
      description: SITE_DESCRIPTION,
      applicationCategory: "BusinessApplication",
      applicationSubCategory: "Agricultural Management Software",
      operatingSystem: "Web",
      inLanguage: "es",
      provider: {
        "@id": `${SITE_URL}/#organization`,
      },
      featureList: [
        "Gestión ganadera",
        "Gestión agrícola",
        "Administración de fincas",
        "Agroservicios",
        "Productos veterinarios",
        "Marketplace agropecuario",
      ],
      areaServed: {
        "@id": `${SITE_URL}/#organization`,
      },
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />

      <HomeClient />
    </>
  );
}
