import type { Metadata } from "next";
import ServicioPageDetails from "../ui/ServicioPageDetails";
import { Servicio } from "@/api/servicios/interfaces/response-servicios.interface";

const SITE_URL = "https://elsembrador.app";
const API_URL = process.env.API_BASE_URL;

interface Props {
  params: Promise<{
    id: string;
  }>;
}

function limpiarTexto(texto?: string): string {
  return (texto || "")
    .replace(/<[^>]*>/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;

  const canonicalUrl = `${SITE_URL}/servicios-sembrador/${id}`;

  if (!API_URL) {
    return {
      title: "Servicio Agropecuario | El Sembrador",
      robots: {
        index: false,
        follow: true,
      },
    };
  }

  try {
    const response = await fetch(`${API_URL}/servicios/${id}`, {
      next: {
        revalidate: 3600,
      },
    });

    if (!response.ok) {
      return {
        title: "Servicio no encontrado | El Sembrador",
        robots: {
          index: false,
          follow: true,
        },
      };
    }

    const servicio: Servicio = await response.json();

    if (!servicio.id || !servicio.nombre || !servicio.isActive) {
      return {
        title: "Servicio no disponible | El Sembrador",
        robots: {
          index: false,
          follow: true,
        },
      };
    }

    const nombre = limpiarTexto(servicio.nombre);

    const descripcion =
      limpiarTexto(servicio.descripcion).slice(0, 155) ||
      `Conoce ${nombre}, un servicio de El Sembrador para el sector agropecuario.`;

    const title = `${nombre} | Servicios Agropecuarios | El Sembrador`;

    const subServiciosActivos = (servicio.subServicios || []).filter(
      (subServicio) => subServicio.isActive,
    );

    const keywords = [
      nombre,
      "servicios agropecuarios",
      "agroservicios",
      "servicios agrícolas",
      "servicios ganaderos",
      "soluciones agropecuarias",
      "El Sembrador",
      ...subServiciosActivos.map((subServicio) =>
        limpiarTexto(subServicio.nombre),
      ),
    ];

    return {
      title,
      description: descripcion,
      keywords,

      applicationName: "El Sembrador",
      category: "Agricultura y ganadería",

      alternates: {
        canonical: canonicalUrl,
      },

      openGraph: {
        type: "website",
        siteName: "El Sembrador",
        locale: "es_HN",
        url: canonicalUrl,
        title,
        description: descripcion,
      },

      twitter: {
        card: "summary",
        title,
        description: descripcion,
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
      title: "Servicios Agropecuarios | El Sembrador",
      description:
        "Descubre servicios y soluciones para el sector agrícola y ganadero en El Sembrador.",
      robots: {
        index: false,
        follow: true,
      },
    };
  }
}

export default function Page() {
  return <ServicioPageDetails />;
}
