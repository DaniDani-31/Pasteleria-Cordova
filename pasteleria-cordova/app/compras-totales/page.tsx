"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import jsPDF from "jspdf";
import "jspdf-autotable";
import * as XLSX from "xlsx";

export default function ComprasTotalesPage() {
  const router = useRouter();

  interface Cliente {
    nombreCompleto?: string;
  }

  interface Compra {
    idCompra: number | string;
    cliente?: Cliente;
    fechaCompra: string;
    total: number;
    estado: string;
  }

  const [compras, setCompras] = useState<Compra[]>([]);
  const [dashboard, setDashboard] = useState({
    totalVentas: 0,
    cantidadCompras: 0,
    clienteTop: "Ninguno",
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async (): Promise<void> => {
      try {
        // ====== Compras ======
        const resCompras = await fetch("http://localhost:8080/api/compras");
        const dataCompras: Compra[] = await resCompras.json();

        // ====== Total ventas ======
        const resTotal = await fetch(
          "http://localhost:8080/api/compras/total-ventas"
        );
        const dataTotal: { total: number } = await resTotal.json();

        setCompras(dataCompras);
        setDashboard({
          totalVentas: dataTotal.total || 0,
          cantidadCompras: dataCompras.length,
          clienteTop: "Ninguno",
        });

        setLoading(false);
      } catch (error) {
        console.error("Error cargando compras", error);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // ============================
  // 📌 CAMBIAR ESTADO
  // ============================
  const cambiarEstado = async (idCompra: number, nuevoEstado: string) => {
    try {
      const res = await fetch(
        `http://localhost:8080/api/compras/${idCompra}/estado`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ estado: nuevoEstado }),
        }
      );

      if (!res.ok) {
        alert("Error al actualizar el estado");
        return;
      }

      // Actualizar sin recargar
      setCompras((prev) =>
        prev.map((c) =>
          c.idCompra === idCompra ? { ...c, estado: nuevoEstado } : c
        )
      );
    } catch (err) {
      console.error(err);
    }
  };

  // ============================
  // 📤 Exportar Excel
  // ============================
  const exportarExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(
      compras.map((c) => ({
        ID: c.idCompra,
        Cliente: c.cliente?.nombreCompleto || "Desconocido",
        Fecha: c.fechaCompra,
        Total: c.total,
        Estado: c.estado,
      }))
    );

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Compras");
    XLSX.writeFile(workbook, "compras_totales.xlsx");
  };

  // ============================
  // 📄 Exportar PDF
  // ============================
  const exportarPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text("Reporte de Compras Totales", 14, 20);

    (doc as any).autoTable({
      startY: 30,
      head: [["ID", "Cliente", "Fecha", "Total", "Estado"]],
      body: compras.map((c) => [
        c.idCompra,
        c.cliente?.nombreCompleto || "Desconocido",
        c.fechaCompra,
        "S/ " + c.total.toFixed(2),
        c.estado,
      ]),
    });

    doc.save("compras_totales.pdf");
  };

  // ============================
  // 🎨 Colores por estado
  // ============================
  const colorEstado = (estado: string) => {
    switch (estado) {
      case "Pagado":
        return "bg-green-600 text-white px-2 py-1 rounded";
      case "Pendiente":
        return "bg-yellow-500 text-black px-2 py-1 rounded";
      case "Cancelado":
        return "bg-red-600 text-white px-2 py-1 rounded";
      default:
        return "bg-gray-400 text-white px-2 py-1 rounded";
    }
  };

  if (loading) return <p className="text-center mt-10">Cargando datos...</p>;

  // ============================
  // 📌 TOTALES (AÑADIDO)
  // ============================
  const totalCompras = compras.length;
  const sumaTotal = compras.reduce((acc, c) => acc + Number(c.total), 0);

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-5">📊 Compras Totales</h1>

      {/* 🔢 BOX DE ESTADÍSTICAS (AÑADIDO) */}
      <div className="flex gap-6 bg-gray-100 p-4 rounded-lg shadow mb-5">
        <div className="text-lg font-semibold">
          🧾 Total de compras registradas:{" "}
          <span className="text-blue-700">{totalCompras}</span>
        </div>

        <div className="text-lg font-semibold">
          💰 Suma total de compras:{" "}
          <span className="text-green-700">S/ {sumaTotal.toFixed(2)}</span>
        </div>
      </div>

      {/* BOTONES DE EXPORTACIÓN */}
      <div className="flex gap-4 mb-5">
        <Button onClick={exportarExcel} className="bg-green-700 text-white">
          📗 Exportar Excel
        </Button>

        <Button onClick={exportarPDF} className="bg-red-700 text-white">
          📕 Exportar PDF
        </Button>
      </div>

      {/* ======== TABLA ======== */}
      <div className="overflow-x-auto mt-4">
        <table className="w-full border-collapse border border-gray-300">
          <thead className="bg-gray-200">
            <tr>
              <th className="border p-2">ID</th>
              <th className="border p-2">Cliente</th>
              <th className="border p-2">Fecha</th>
              <th className="border p-2">Total</th>
              <th className="border p-2">Estado</th>
              <th className="border p-2">Acciones</th>
            </tr>
          </thead>

          <tbody>
            {compras.map((c) => (
              <tr key={c.idCompra}>
                <td className="border p-2">{c.idCompra}</td>
                <td className="border p-2">
                  {c.cliente?.nombreCompleto || "Desconocido"}
                </td>
                <td className="border p-2">{c.fechaCompra}</td>
                <td className="border p-2">S/ {c.total.toFixed(2)}</td>

                {/* Estado con color */}
                <td className="border p-2">
                  <span className={colorEstado(c.estado)}>{c.estado}</span>
                </td>

                {/* ACCIONES */}
                <td className="border p-2 flex gap-2">
                  <button
                    onClick={() =>
                      cambiarEstado(c.idCompra as number, "Pagado")
                    }
                    className="bg-green-600 text-white px-3 py-1 rounded"
                  >
                    Marcar Pagado
                  </button>

                  <button
                    onClick={() =>
                      cambiarEstado(c.idCompra as number, "Cancelado")
                    }
                    className="bg-red-600 text-white px-3 py-1 rounded"
                  >
                    Cancelar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* 🔙 Volver */}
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
