"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

interface Producto {
  idProducto: number;
  nombreProducto: string;
  stock: number;
}

export default function StockPage() {
  const router = useRouter();
  const [productos, setProductos] = useState<Producto[]>([]);
  const [loading, setLoading] = useState(true);

  // 🔥 Cargar productos
  const cargarProductos = async () => {
    try {
      const response = await fetch("http://localhost:8080/api/productos");
      const data = await response.json();
      setProductos(data);
    } catch (error) {
      console.error("Error al cargar productos:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargarProductos();
  }, []);

  // ➕ Aumentar stock local
  const aumentar = (id: number) => {
    setProductos((prev) =>
      prev.map((p) => (p.idProducto === id ? { ...p, stock: p.stock + 1 } : p))
    );
  };

  // ➖ Disminuir stock local
  const disminuir = (id: number) => {
    setProductos((prev) =>
      prev.map((p) =>
        p.idProducto === id && p.stock > 0 ? { ...p, stock: p.stock - 1 } : p
      )
    );
  };

  // 🔄 Botón Actualizar → Envía al backend
  const actualizarStock = async (producto: Producto) => {
    try {
      const response = await fetch(
        `http://localhost:8080/api/productos/actualizar-stock/${producto.idProducto}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(producto.stock),
        }
      );

      if (response.ok) {
        alert(`Stock actualizado para ${producto.nombreProducto}`);
      } else {
        alert("Error al actualizar stock");
      }
    } catch (error) {
      console.error("Error:", error);
    }
  };

  if (loading) return <p className="p-6 text-xl">Cargando productos...</p>;

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">📦 Control de Stock</h1>

      <table className="w-full border">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-3 border">Producto</th>
            <th className="p-3 border">Stock</th>
            <th className="p-3 border">Acciones</th>
            <th className="p-3 border">Actualizar</th>
          </tr>
        </thead>

        <tbody>
          {productos.map((producto) => (
            <tr key={producto.idProducto} className="text-center border">
              <td className="p-3 border">{producto.nombreProducto}</td>

              <td className="p-3 border">{producto.stock}</td>

              <td className="p-3 border">
                <div className="flex gap-2 justify-center">
                  <button
                    onClick={() => disminuir(producto.idProducto)}
                    className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                  >
                    ➖
                  </button>

                  <button
                    onClick={() => aumentar(producto.idProducto)}
                    className="px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600"
                  >
                    ➕
                  </button>
                </div>
              </td>

              <td className="p-3 border">
                <button
                  onClick={() => actualizarStock(producto)}
                  className="px-4 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
                >
                  Actualizar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* 🔙 Botón Volver al inicio */}
      <div className="flex justify-center mt-8">
        <Button
          variant="outline"
          onClick={() => router.push("/")}
          className="text-primary border-primary hover:bg-primary hover:text-white transition"
        >
          ⬅️ Volver al inicio
        </Button>
      </div>
    </div>
  );
}
