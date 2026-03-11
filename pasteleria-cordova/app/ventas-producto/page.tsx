"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

interface VentaProducto {
  idProducto: number;
  nombreProducto: string;
  totalVendido: number;
}

export default function VentasPorProductoPage() {
  const [ventas, setVentas] = useState<VentaProducto[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const router = useRouter();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(
          "http://localhost:8080/api/compras/ventas-producto"
        );
        if (!res.ok) throw new Error("Error al obtener ventas por producto");

        const data: VentaProducto[] = await res.json();
        setVentas(data);
        setLoading(false);
      } catch (err: any) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // 🔹 Función para descargar PDF
  const exportPDF = async () => {
    try {
      const res = await fetch(
        "http://localhost:8080/api/reportes/ventas-producto/pdf"
      );

      if (!res.ok) throw new Error(`Error al descargar PDF: ${res.status}`);

      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "ventas-producto.pdf";
      a.click();
      window.URL.revokeObjectURL(url);
    } catch (err: any) {
      console.error(err.message);
    }
  };

  // 🔹 Función para descargar Excel
  const exportExcel = async () => {
    try {
      const res = await fetch(
        "http://localhost:8080/api/reportes/ventas-producto/excel"
      );

      if (!res.ok) throw new Error(`Error al descargar Excel: ${res.status}`);

      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "ventas-producto.xlsx";
      a.click();
      window.URL.revokeObjectURL(url);
    } catch (err: any) {
      console.error(err.message);
    }
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#f9f0dd" }}>
      <div className="max-w-5xl mx-auto p-6 bg-white mt-6 rounded shadow">
        <h1 className="text-2xl font-bold mb-4">Ventas por Producto</h1>

        <div className="flex gap-4 mb-4">
          <button
            onClick={exportPDF}
            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded"
          >
            Exportar PDF
          </button>

          <button
            onClick={exportExcel}
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded"
          >
            Exportar Excel
          </button>
        </div>

        {loading && <p>Cargando datos...</p>}
        {error && <p className="text-red-600">{error}</p>}

        {!loading && !error && (
          <table className="w-full border-collapse mt-4">
            <thead>
              <tr className="bg-gray-200">
                <th className="border p-2">ID</th>
                <th className="border p-2">Producto</th>
                <th className="border p-2">Cantidad Vendida</th>
              </tr>
            </thead>
            <tbody>
              {ventas.map((v) => (
                <tr key={`${v.idProducto}-${v.nombreProducto}`}>
                  <td className="border p-2 text-center">{v.idProducto}</td>
                  <td className="border p-2">{v.nombreProducto}</td>
                  <td className="border p-2 text-center">{v.totalVendido}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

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
    </div>
  );
}
