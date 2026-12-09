import type { Metadata } from "next";
import DetailsPublicacionesPage from "../ui/DetailsPublicacionesPage";
import { ProductoAnimal } from "@/api/market-animales/interfaces/response-market-animales.interface";

const SITE_URL = "https://elsembrador.app";
const API_URL = process.env.API_BASE_URL;

function limpiarTexto(texto?: string): string {
  return (texto || "")
    .replace(/<[^>]*>/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function obtenerDescripcion(publicacion: ProductoAnimal): string {
  const descripcion = limpiarTexto(publicacion.descripcion);

  if (descripcion) {
    return descripcion.slice(0, 155);
  }

  return `Descubre ${publicacion.nombre} en el marketplace agropecuario de El Sembrador.`;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;

  if (!API_URL) {
    return {
      title: "Marketplace Agropecuario | El Sembrador",
      robots: { index: false, follow: true },
    };
  }

  try {
    const response = await fetch(
      `${API_URL}/marketplace-animales/public/${id}`,
      {
        next: { revalidate: 300 },
      },
    );

    if (!response.ok) {
      return {
        title: "Publicación no encontrada | El Sembrador",
        robots: {
          index: false,
          follow: true,
        },
      };
    }

    const publicacion: ProductoAnimal = await response.json();

    if (
      !publicacion.id ||
      !publicacion.nombre ||
      publicacion.disponible === false
    ) {
      return {
        title: "Publicación no disponible | El Sembrador",
        robots: {
          index: false,
          follow: true,
        },
      };
    }

    const nombre = limpiarTexto(publicacion.nombre);
    const categoria =
      publicacion.animal?.nombre_animal ||
      publicacion.categoria?.nombre ||
      "Publicación agropecuaria";

    const ubicacion = limpiarTexto(
      publicacion.ubicacion.pais || publicacion.direccion,
    );

    const descripcion = obtenerDescripcion(publicacion);

    const title = `${nombre} | ${categoria} | El Sembrador`;

    const description = ubicacion
      ? `${descripcion} Ubicación: ${ubicacion}.`
      : descripcion;

    const imagen = publicacion.imagenes?.[0]?.url;

    const url = `${SITE_URL}/agro-market/${publicacion.id}`;

    const keywords = [
      nombre,
      categoria,
      "marketplace agropecuario",
      "compra y venta de ganado",
      "publicaciones agropecuarias",
      "El Sembrador",
      ubicacion,
    ].filter(Boolean);

    return {
      title,
      description,
      keywords,

      alternates: {
        canonical: url,
      },

      openGraph: {
        type: "website",
        url,
        siteName: "El Sembrador",
        locale: "es_HN",
        title,
        description,
        images: imagen
          ? [
              {
                url: imagen,
                alt: `${nombre} - ${categoria} en El Sembrador`,
              },
            ]
          : [
              {
                url: `${SITE_URL}/images/og/agro-market.jpg`,
                width: 1200,
                height: 630,
                alt: "Marketplace Agropecuario El Sembrador",
              },
            ],
      },

      twitter: {
        card: "summary_large_image",
        title,
        description,
        images: [imagen || `${SITE_URL}/images/og/agro-market.jpg`],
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
    };
  } catch (error) {
    return {
      title: "Marketplace Agropecuario | El Sembrador",
      description:
        "Descubre publicaciones de animales, ganado y productos agropecuarios en El Sembrador.",
      robots: {
        index: false,
        follow: true,
      },
    };
  }
}

export default function Page() {
  return <DetailsPublicacionesPage />;
}
