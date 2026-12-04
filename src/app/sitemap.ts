import type { MetadataRoute } from "next";

const baseUrl = (
  process.env.NEXT_PUBLIC_APP_URL || "https://elsembrador.app"
).replace(/\/$/, "");

export default function sitemap(): MetadataRoute.Sitemap {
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

  return publicRoutes.map((route) => ({
    url: `${baseUrl}${route.path}`,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
