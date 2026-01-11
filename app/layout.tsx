import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

// Metadatos para SEO (Muy importante)
export const metadata: Metadata = {
  title: "Dulcería Freya | Sabores Mágicos",
  description: "La mejor selección de dulces importados y artesanales.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="antialiased min-h-screen flex flex-col bg-slate-50">
        <Navbar />
        {/* 'children' es el contenido de page.tsx */}
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}