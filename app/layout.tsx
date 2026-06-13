import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AstroLectura — Tu horóscopo personalizado",
  description: "Descubre qué te depara el universo este mes. Horóscopo personalizado según tu fecha de nacimiento exacta. Por solo 1€.",
  openGraph: {
    title: "AstroLectura — Tu horóscopo personalizado",
    description: "Descubre qué te depara el universo este mes por solo 1€.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className="h-full">
      <body className="min-h-full cosmic-bg">{children}</body>
    </html>
  );
}
