import type { MetadataRoute } from "next";

interface PublicacionSitemap {
  id: string;
  updated_at?: string;
  created_at?: string;
  disponible?: boolean;
  vendido?: boolean;
}

interface ServicioSitemap {
  id: string;
  updatedAt?: string;
  updated_at?: string;
  isActive?: boolean;
}

const API_BASE_URL = process.env.API_BASE_URL;

const baseUrl = (
  process.env.NEXT_PUBLIC_APP_URL || "https://elsembrador.app"
).replace(/\/$/, "");

const publicRoutes = [
  {
    path: "",
    priority: 1,
    changeFrequency: "weekly" as const,
  },
  {
    path: "/productos-agroservicios",
    priority: 0.8,
    changeFrequency: "weekly" as const,
  },
  {
    path: "/servicios-sembrador",
    priority: 0.8,
    changeFrequency: "weekly" as const,
  },
  {
    path: "/agro-market",
    priority: 0.9,
    changeFrequency: "daily" as const,
  },
  {
    path: "/contacto",
    priority: 0.7,
    changeFrequency: "monthly" as const,
  },
  {
    path: "/faq",
    priority: 0.7,
    changeFrequency: "monthly" as const,
  },
  {
    path: "/privacidad",
    priority: 0.4,
    changeFrequency: "yearly" as const,
  },
  {
    path: "/terminos",
    priority: 0.4,
    changeFrequency: "yearly" as const,
  },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: MetadataRoute.Sitemap = publicRoutes.map((route) => ({
    url: `${baseUrl}${route.path}`,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const [publicaciones, servicios] = await Promise.all([
    obtenerPublicaciones(),
    obtenerServicios(),
  ]);

  const publicacionesRoutes: MetadataRoute.Sitemap = publicaciones.map(
    (publicacion) => ({
      url: `${baseUrl}/agro-market/${publicacion.id}`,
      lastModified: obtenerFecha(
        publicacion.updated_at || publicacion.created_at,
      ),
      changeFrequency: "weekly",
      priority: 0.8,
    }),
  );

  const serviciosRoutes: MetadataRoute.Sitemap = servicios.map((servicio) => ({
    url: `${baseUrl}/servicios-sembrador/${servicio.id}`,
    lastModified: obtenerFecha(servicio.updated_at || servicio.updatedAt),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...publicacionesRoutes, ...serviciosRoutes];
}

function obtenerFecha(fecha?: string): Date | undefined {
  if (!fecha) return undefined;

  const date = new Date(fecha);

  return Number.isNaN(date.getTime()) ? undefined : date;
}

async function obtenerPublicaciones(): Promise<PublicacionSitemap[]> {
  if (!API_BASE_URL) return [];

  try {
    const response = await fetch(
      `${API_BASE_URL}/marketplace-animales/public`,
      {
        next: { revalidate: 3600 },
      },
    );

    if (!response.ok) return [];

    const data = await response.json();

    if (!Array.isArray(data)) return [];

    return data.filter(
      (publicacion: PublicacionSitemap) =>
        publicacion.id &&
        publicacion.disponible !== false &&
        publicacion.vendido !== true,
    );
  } catch (error) {
    return [];
  }
}

async function obtenerServicios(): Promise<ServicioSitemap[]> {
  if (!API_BASE_URL) return [];

  try {
    const response = await fetch(`${API_BASE_URL}/servicios`, {
      next: { revalidate: 3600 },
    });

    if (!response.ok) return [];

    const data = await response.json();

    if (!Array.isArray(data)) return [];

    return data.filter(
      (servicio: ServicioSitemap) => servicio.id && servicio.isActive !== false,
    );
  } catch (error) {
    return [];
  }
}
