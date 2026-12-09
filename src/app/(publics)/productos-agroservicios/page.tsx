import type { Metadata } from "next";
import ProductosClient from "./ui/ProductosClient";

const SITE_URL = "https://elsembrador.app";
const PAGE_URL = `${SITE_URL}/productos-agroservicios`;

const PAGE_TITLE =
  "Productos Agropecuarios y Veterinarios | Insumos para Ganadería y Agricultura";

const PAGE_DESCRIPTION =
  "Explora productos agropecuarios, veterinarios e insumos agrícolas en El Sembrador. Encuentra herramientas, productos para ganadería, agricultura y soluciones para productores de Honduras y Centroamérica.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,

  applicationName: "El Sembrador",
  category: "Agricultura y ganadería",

  keywords: [
    "productos agropecuarios",
    "productos veterinarios",
    "insumos agrícolas",
    "insumos agropecuarios",
    "productos para ganadería",
    "productos para agricultura",
    "herramientas agrícolas",
    "productos ganaderos",
    "equipos agropecuarios",
    "medicamentos veterinarios",
    "productos para animales",
    "suministros agrícolas",
    "agroservicios",
    "tienda agropecuaria",
    "productos agropecuarios en Honduras",
    "productos veterinarios en Honduras",
    "productos agrícolas en Centroamérica",
    "El Sembrador",
  ],

  alternates: {
    canonical: PAGE_URL,
  },

  openGraph: {
    title: "Productos Agropecuarios y Veterinarios | El Sembrador",
    description: PAGE_DESCRIPTION,
    url: PAGE_URL,
    siteName: "El Sembrador",
    locale: "es_HN",
    type: "website",
    images: [
      {
        url: `${SITE_URL}/images/og/productos-agroservicios.jpg`,
        width: 1200,
        height: 630,
        alt: "Productos agropecuarios, veterinarios e insumos agrícolas de El Sembrador",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Productos Agropecuarios y Veterinarios | El Sembrador",
    description: PAGE_DESCRIPTION,
    images: [`${SITE_URL}/images/og/productos-agroservicios.jpg`],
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
      name: "Productos Agropecuarios y Veterinarios de El Sembrador",
      description: PAGE_DESCRIPTION,
      inLanguage: "es-HN",
      isPartOf: {
        "@id": `${SITE_URL}/#website`,
      },
      about: [
        {
          "@type": "Thing",
          name: "Productos agropecuarios",
        },
        {
          "@type": "Thing",
          name: "Productos veterinarios",
        },
        {
          "@type": "Thing",
          name: "Insumos agrícolas",
        },
        {
          "@type": "Thing",
          name: "Insumos ganaderos",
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
          name: "Productos Agropecuarios",
          item: PAGE_URL,
        },
      ],
    },
  ],
};

export default function ProductosPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />

      <ProductosClient />
    </>
  );
}
