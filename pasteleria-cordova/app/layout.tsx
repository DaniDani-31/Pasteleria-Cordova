import type React from "react";
import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { Suspense } from "react";
import { Footer } from "@/components/footer";
import { CartProvider } from "@/context/CartContext";
import { Toaster } from "@/components/ui/toaster";
import { UserMenu } from "@/components/userMenu";

export const metadata: Metadata = {
  title: "Pastelerías Córdova - Deliciosos Postres Artesanales",
  description:
    "Pastelerías Córdova ofrece los mejores postres artesanales. Tortas, muffins, cheesecakes y más.",
  generator: "v0.app",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body
        className={`font-sans ${GeistSans.variable} ${GeistMono.variable} flex flex-col min-h-screen`}
      >
        {/* 🟢 El provider envuelve TODO */}
        <CartProvider>
          {/* 🧑 Menú de usuario */}
          <UserMenu />

          {/* 🔹 Suspense asegura que el contenido cargue suavemente */}
          <Suspense fallback={<div>Loading...</div>}>{children}</Suspense>

          <Footer />
          <Analytics />
          <Toaster />
        </CartProvider>
      </body>
    </html>
  );
}
