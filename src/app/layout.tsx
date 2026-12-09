import type { Metadata } from "next";
import "./globals.css";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { Raleway } from "next/font/google";
import TanStackProvider from "@/providers/TanStackProvider";
import { AuthProvider } from "@/providers/AuthProvider";
import { IntlProvider } from "@/components/i18n/IntlProvider";

const raleway = Raleway({
  subsets: ["latin"],
  weight: ["300", "400", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://elsembrador.app"),

  title: {
    default: "El Sembrador | Agroservicios y Veterinaria",
    template: "%s | El Sembrador",
  },

  description:
    "Plataforma agropecuaria para gestionar ganado, agricultura, productos veterinarios, insumos agrícolas y agroservicios en Centroamérica.",

  keywords: [
    "agroservicios",
    "veterinaria",
    "software ganadero",
    "gestión de ganado",
    "razas bovinas",
    "peso promedio ganado",
    "productos agropecuarios",
    "productos veterinarios",
    "insumos agrícolas",
    "marketplace agropecuario",
    "gestión agrícola",
    "agricultura",
  ],

  authors: [{ name: "Carlos Alcerro" }],
  creator: "El Sembrador",
  publisher: "El Sembrador",

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },

  openGraph: {
    type: "website",
    locale: "es_HN",
    url: "https://elsembrador.app",
    siteName: "El Sembrador",
    title: "El Sembrador | Agroservicios y Veterinaria",
    description:
      "Soluciones digitales para el sector agrícola y ganadero: gestión agropecuaria, productos veterinarios, insumos agrícolas y marketplace.",
  },

  twitter: {
    card: "summary_large_image",
    title: "El Sembrador | Agroservicios y Veterinaria",
    description:
      "Plataforma digital para gestión agropecuaria, productos veterinarios y agroservicios.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={raleway.className}>
      <body>
        <IntlProvider>
          <TanStackProvider>
            <AuthProvider>
              {children}
              <ToastContainer position="top-right" autoClose={3000} />
            </AuthProvider>
          </TanStackProvider>
        </IntlProvider>
      </body>
    </html>
  );
}
