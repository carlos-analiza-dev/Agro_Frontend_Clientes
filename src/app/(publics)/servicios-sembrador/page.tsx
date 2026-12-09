import type { Metadata } from "next";
import ServiciosPublicosPage from "./ui/ServiciosPublicosPage";

const SITE_URL = "https://elsembrador.app";
const PAGE_URL = `${SITE_URL}/servicios-sembrador`;

const PAGE_TITLE =
  "Agroservicios y Servicios Agrícolas y Ganaderos | El Sembrador";

const PAGE_DESCRIPTION =
  "Descubre los agroservicios de El Sembrador: soluciones, servicios y herramientas para productores agrícolas y ganaderos. Explora opciones para apoyar la gestión y productividad del sector agropecuario en Honduras y Centroamérica.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,

  applicationName: "El Sembrador",
  category: "Agricultura y ganadería",

  keywords: [
    "agroservicios",
    "servicios agropecuarios",
    "servicios agrícolas",
    "servicios ganaderos",
    "servicios para agricultores",
    "servicios para ganaderos",
    "asesoría agrícola",
    "asesoría ganadera",
    "soluciones agropecuarias",
    "servicios para productores",
    "gestión agrícola",
    "gestión ganadera",
    "productividad agrícola",
    "productividad ganadera",
    "servicios agrícolas en Honduras",
    "agroservicios en Honduras",
    "agroservicios en Centroamérica",
    "El Sembrador",
  ],

  alternates: {
    canonical: PAGE_URL,
  },

  openGraph: {
    title: "Agroservicios y Soluciones Agropecuarias | El Sembrador",
    description: PAGE_DESCRIPTION,
    url: PAGE_URL,
    siteName: "El Sembrador",
    locale: "es_HN",
    type: "website",
    images: [
      {
        url: `${SITE_URL}/images/og/servicios-sembrador.jpg`,
        width: 1200,
        height: 630,
        alt: "Servicios agrícolas y ganaderos de El Sembrador",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Agroservicios y Servicios Agropecuarios | El Sembrador",
    description: PAGE_DESCRIPTION,
    images: [`${SITE_URL}/images/og/servicios-sembrador.jpg`],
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
      "@type": "CollectionPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: "Agroservicios y Servicios Agropecuarios de El Sembrador",
      description: PAGE_DESCRIPTION,
      inLanguage: "es-HN",
      isPartOf: {
        "@id": `${SITE_URL}/#website`,
      },
      about: [
        {
          "@type": "Thing",
          name: "Servicios agrícolas",
        },
        {
          "@type": "Thing",
          name: "Servicios ganaderos",
        },
        {
          "@type": "Thing",
          name: "Agroservicios",
        },
      ],
      publisher: {
        "@id": `${SITE_URL}/#organization`,
      },
      breadcrumb: {
        "@id": `${PAGE_URL}#breadcrumb`,
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Inicio",
          item: SITE_URL,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Servicios Agropecuarios",
          item: PAGE_URL,
        },
      ],
    },
  ],
};

const CategoriaServiciosPage = () => {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />

      <ServiciosPublicosPage />
    </>
  );
};

export default CategoriaServiciosPage;
