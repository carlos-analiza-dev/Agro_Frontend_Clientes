import type { Metadata } from "next";
import ProducPublictDetailsPage from "../ui/ProducPublictDetailsPage";
import { Producto } from "@/api/productos/interfaces/response-producto-by-id.interface";

const SITE_URL = (
  process.env.NEXT_PUBLIC_APP_URL || "https://elsembrador.app"
).replace(/\/$/, "");

const API_URL = (
  process.env.API_BASE_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  ""
).replace(/\/$/, "");

interface Props {
  params: Promise<{ id: string }>;
}

interface ResponseProductoSEO {
  producto: Producto;
}

async function obtenerProducto(id: string): Promise<Producto | null> {
  if (!API_URL) return null;

  try {
    const response = await fetch(
      `${API_URL}/sub-servicios/producto/${encodeURIComponent(id)}`,
      {
        next: { revalidate: 3600 },
      },
    );

    if (!response.ok) return null;

    const data: ResponseProductoSEO = await response.json();
    return data.producto ?? null;
  } catch {
    return null;
  }
}

function limpiarDescripcion(texto: string, maxLength = 160): string {
  return texto
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}

function obtenerImagenUrl(url?: string): string | undefined {
  if (!url) return undefined;

  try {
    return new URL(url, SITE_URL).toString();
  } catch {
    return undefined;
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const producto = await obtenerProducto(id);

  if (!producto || !producto.isActive) {
    return {
      title: "Producto no disponible | El Sembrador",
      description: "Este producto no se encuentra disponible.",
      robots: { index: false, follow: false },
    };
  }

  const nombre = producto.nombre;
  const categoria = producto.categoria?.nombre;
  const marca = producto.marca?.nombre;

  const title = `${nombre}${marca ? ` | ${marca}` : ""} | El Sembrador`;

  const descripcionProducto = limpiarDescripcion(
    producto.descripcion ||
      `Conoce ${nombre}, producto agropecuario disponible en El Sembrador.`,
  );

  const description = limpiarDescripcion(
    `${descripcionProducto} Encuentra productos para agricultura y ganadería en El Sembrador.`,
  );

  const url = `${SITE_URL}/productos-agroservicios/${id}`;
  const imagen = obtenerImagenUrl(producto.imagenes?.[0]?.url);

  return {
    title,
    description,
    applicationName: "El Sembrador",
    category: categoria || "Productos agropecuarios",
    keywords: [
      nombre,
      marca,
      categoria,
      producto.tipo,
      "productos agropecuarios",
      "productos agrícolas",
      "productos veterinarios",
      "insumos para ganadería",
      "insumos para agricultura",
      "El Sembrador",
      "Centroamérica",
    ].filter((item): item is string => Boolean(item)),

    alternates: {
      canonical: url,
    },

    openGraph: {
      type: "website",
      locale: "es_HN",
      siteName: "El Sembrador",
      title,
      description,
      url,
      ...(imagen
        ? {
            images: [
              {
                url: imagen,
                alt: nombre,
                width: 1200,
                height: 630,
              },
            ],
          }
        : {}),
    },

    twitter: {
      card: imagen ? "summary_large_image" : "summary",
      title,
      description,
      ...(imagen ? { images: [imagen] } : {}),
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
}

export default async function Page({ params }: Props) {
  const { id } = await params;
  const producto = await obtenerProducto(id);

  const jsonLd =
    producto && producto.isActive
      ? {
          "@context": "https://schema.org",
          "@type": "Product",
          name: producto.nombre,
          description: limpiarDescripcion(producto.descripcion || ""),
          sku: producto.codigo || producto.id,
          ...(producto.marca?.nombre
            ? {
                brand: {
                  "@type": "Brand",
                  name: producto.marca.nombre,
                },
              }
            : {}),
          ...(producto.categoria?.nombre
            ? { category: producto.categoria.nombre }
            : {}),
          ...(producto.imagenes?.length
            ? {
                image: producto.imagenes
                  .map((imagen) => obtenerImagenUrl(imagen.url))
                  .filter(Boolean),
              }
            : {}),
          url: `${SITE_URL}/productos-agroservicios/${id}`,
        }
      : null;

  return (
    <>
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
      )}

      <ProducPublictDetailsPage />
    </>
  );
}
