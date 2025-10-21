"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button"; // 👈 usamos tu botón ya existente de shadcn/ui

interface Compra {
  id: number;
  fecha: string;
  total: number;
  estado: string;
}

export default function HistorialComprasPage() {
  const router = useRouter();
  const [usuario, setUsuario] = useState<any>(null);
  const [compras, setCompras] = useState<Compra[]>([]);

  useEffect(() => {
    const storedUser = localStorage.getItem("usuario");
    if (storedUser) {
      const user = JSON.parse(storedUser);
      setUsuario(user);

      // Simulación temporal de historial (luego se conecta al backend)
      setCompras([
        { id: 1, fecha: "2025-10-05", total: 59.9, estado: "Entregado" },
        { id: 2, fecha: "2025-09-28", total: 32.5, estado: "Cancelado" },
        { id: 3, fecha: "2025-09-10", total: 80.0, estado: "En proceso" },
      ]);
    } else {
      router.push("/login");
    }
  }, [router]);

  if (!usuario) return null;

  return (
    <div className="container mx-auto px-6 py-24">
      <h2 className="text-3xl font-bold text-primary mb-6 text-center">
        Historial de Compras
      </h2>

      <div className="max-w-3xl mx-auto bg-white shadow-lg rounded-xl p-6">
        {compras.length === 0 ? (
          <p className="text-center text-gray-500">
            No tienes compras registradas.
          </p>
        ) : (
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-primary text-white">
                <th className="py-2 px-4 text-left rounded-tl-lg">#</th>
                <th className="py-2 px-4 text-left">Fecha</th>
                <th className="py-2 px-4 text-left">Total</th>
                <th className="py-2 px-4 text-left rounded-tr-lg">Estado</th>
              </tr>
            </thead>
            <tbody>
              {compras.map((compra) => (
                <tr key={compra.id} className="border-b hover:bg-gray-50">
                  <td className="py-2 px-4">{compra.id}</td>
                  <td className="py-2 px-4">{compra.fecha}</td>
                  <td className="py-2 px-4">S/. {compra.total.toFixed(2)}</td>
                  <td
                    className={`py-2 px-4 font-semibold ${
                      compra.estado === "Entregado"
                        ? "text-green-600"
                        : compra.estado === "Cancelado"
                        ? "text-red-600"
                        : "text-yellow-600"
                    }`}
                  >
                    {compra.estado}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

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
