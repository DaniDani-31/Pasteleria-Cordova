"use client";

import { ProductCard } from "@/components/product-card";
import { useCart } from "@/context/CartContext";
import { Header } from "@/components/header";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export default function ProductosPage() {
  const { addToCart } = useCart();
  const router = useRouter();

  const products = [
    {
      name: "Torta de Chocolate",
      description: "La clásica con tres capas de puro sabor",
      price: "40.00",
      image: "/chocolate-cake-with-three-layers.jpg",
    },
    {
      name: "Muffin de Vainilla",
      description: "Suave y esponjoso, perfecto para el café",
      price: "3.50",
      image: "/vanilla-muffin-golden-brown.jpg",
    },
    {
      name: "Cheesecake de Fresas",
      description: "Crema ligera con fresas frescas",
      price: "35.00",
      image: "/strawberry-cheesecake-with-fresh-strawberries.jpg",
    },
    {
      name: "Queque de Zanahoria",
      description: "Con nueces y betún de queso crema",
      price: "3.00",
      image: "/carrot-cake-slice-with-cream-cheese-frosting.jpg",
    },
    {
      name: "Brownie con Nueces",
      description: "Denso, húmedo y con trozos de nuez tostada",
      price: "4.00",
      image: "/brownie.jpg",
    },
    {
      name: "Cupcake de Red Velvet",
      description: "Decorado con crema de queso y toques de cacao",
      price: "5.00",
      image: "/cupcake red velvet.jpeg",
    },
    {
      name: "Pie de Limón",
      description: "Relleno cremoso y cobertura de merengue",
      price: "18.00",
      image: "/pie de limon.webp",
    },
    {
      name: "Tiramisú Clásico",
      description: "Postre italiano con café y mascarpone",
      price: "10.00",
      image: "/tiramisu.jpg",
    },
    {
      name: "Alfajores Artesanales",
      description:
        "Rellenos con manjar blanco y cubiertos en azúcar impalpable",
      price: "2.50 c/u",
      image: "/alfajores.webp",
    },
    {
      name: "Torta Tres Leches",
      description: "Suave bizcochuelo empapado en tres tipos de leche",
      price: "35.00",
      image: "/torta 3 leches.jpg",
    },
    // 🆕 NUEVOS PRODUCTOS
    {
      name: "Rollito de Canela",
      description: "Dulce, esponjoso y cubierto con glaseado de vainilla",
      price: "4.00",
      image: "/rollo de canela.jpg",
    },
    {
      name: "Galletas con Chispas de Chocolate",
      description: "Crujientes por fuera, suaves por dentro",
      price: "3.00 c/u",
      image: "/galleticas.jpg",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="py-12 container mx-auto px-4">
        <h1 className="text-3xl font-bold text-center mb-8">
          Nuestros Productos
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {products.map((p, i) => (
            <ProductCard
              key={i}
              name={p.name}
              description={p.description}
              price={`S/ ${p.price}`}
              image={p.image}
              onAddToCart={(prod) => addToCart({ ...prod })}
            />
          ))}
        </div>

        {/* 🔙 BOTÓN VOLVER AL INICIO */}
        <div className="flex justify-center">
          <Button
            onClick={() => router.push("/")}
            className="bg-primary hover:bg-accent text-primary-foreground px-6 py-3 rounded-lg shadow-md transition"
          >
            Volver al Inicio
          </Button>
        </div>
      </main>
    </div>
  );
}
