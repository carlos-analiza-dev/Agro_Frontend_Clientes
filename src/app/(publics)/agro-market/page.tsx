import type { Metadata } from "next";
import AgroMarketPublicPage from "./ui/AgroMarketPublicPage";

const SITE_URL = "https://elsembrador.app";
const PAGE_URL = `${SITE_URL}/agro-market`;

const PAGE_TITLE =
  "Marketplace Agropecuario: Compra y Venta de Ganado y Animales | El Sembrador";

const PAGE_DESCRIPTION =
  "Explora el marketplace agropecuario de El Sembrador. Encuentra publicaciones de ganado bovino, animales, productos y oportunidades de compra y venta para el sector agropecuario de Honduras y Centroamérica.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,

  applicationName: "El Sembrador",
  category: "Agricultura y ganadería",

  keywords: [
    "marketplace agropecuario",
    "marketplace ganadero",
    "compra y venta de ganado",
    "venta de ganado en Honduras",
    "comprar ganado bovino",
    "venta de animales en Honduras",
    "ganado bovino",
    "ganado Brahman",
    "compra y venta de animales",
    "publicaciones agropecuarias",
    "productos agropecuarios",
    "mercado ganadero",
    "plataforma agropecuaria",
    "marketplace agrícola",
    "El Sembrador",
  ],

  alternates: {
    canonical: PAGE_URL,
  },

  openGraph: {
    title: "Marketplace Agropecuario | El Sembrador",
    description: PAGE_DESCRIPTION,
    url: PAGE_URL,
    siteName: "El Sembrador",
    locale: "es_HN",
    type: "website",
    images: [
      {
        url: `${SITE_URL}/images/og/agro-market.jpg`,
        width: 1200,
        height: 630,
        alt: "Marketplace agropecuario de El Sembrador: compra y venta de ganado, animales y productos agropecuarios",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Marketplace Agropecuario | El Sembrador",
    description: PAGE_DESCRIPTION,
    images: [`${SITE_URL}/images/og/agro-market.jpg`],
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
      name: "Marketplace Agropecuario de El Sembrador",
      description: PAGE_DESCRIPTION,
      inLanguage: "es-HN",
      isPartOf: {
        "@id": `${SITE_URL}/#website`,
      },
      about: {
        "@type": "Thing",
        name: "Marketplace agropecuario",
        description:
          "Espacio digital para descubrir publicaciones y oportunidades de compra y venta de ganado, animales y productos relacionados con el sector agropecuario.",
      },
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
          name: "Marketplace Agropecuario",
          item: PAGE_URL,
        },
      ],
    },
  ],
};

export default function AgroMarketPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />

      <AgroMarketPublicPage />
    </>
  );
}
