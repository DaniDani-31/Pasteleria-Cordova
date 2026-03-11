"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { LogOut } from "lucide-react";
import { useCart } from "@/context/CartContext";

export function UserMenu() {
  const router = useRouter();
  const pathname = usePathname();
  const [usuario, setUsuario] = useState<any>(null);
  const [rol, setRol] = useState<string>("");
  const { clearCart } = useCart();

  useEffect(() => {
    const storedUser = localStorage.getItem("usuario");
    if (storedUser) {
      const user = JSON.parse(storedUser); // 🔥 LECTURA CORREGIDA DEL ROL

      let rolNombre;
      // 1. Intentar leer rol anidado (si se guardó el objeto completo con la estructura de la DB)
      if (typeof user.rol === "object" && user.rol !== null) {
        rolNombre = user.rol.nombre_rol;
      }
      // 2. Si es string directo (como lo guardamos en el login en la clave "user_role")
      else if (typeof user.rol === "string") {
        rolNombre = user.rol;
      } // Asegurar que siempre sea un string en minúsculas para la comparación

      const rolDetectado = rolNombre?.trim().toLowerCase() || "cliente";
      console.log("🔥 ROL DETECTADO (UserMenu):", rolDetectado);

      setUsuario(user);
      setRol(rolDetectado);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("usuario");
    localStorage.removeItem("user_role"); // ⬅️ IMPORTANTE: También limpia la clave de protección
    clearCart(true);
    router.push("/");
  }; // No mostrar en login/registro

  if (pathname === "/login" || pathname === "/registro") return null; // ⭐ Mostrar solo si es ADMINISTRADOR ⭐

  if (rol === "administrador") {
    return (
      <div className="flex justify-between items-center p-4 bg-white shadow-md">
        <h2 className="text-xl font-semibold text-primary">
          Panel del Administrador
        </h2>
        <div className="flex gap-3">
          <Link
            href="/editar-cuenta"
            className="bg-gray-100 px-3 py-2 rounded-lg hover:bg-gray-200"
          >
            Editar Cuenta
          </Link>
          <Link
            href="/stock"
            className="bg-gray-100 px-3 py-2 rounded-lg hover:bg-gray-200"
          >
            Stock
          </Link>
          <Link
            href="/compras-totales"
            className="bg-gray-100 px-3 py-2 rounded-lg hover:bg-gray-200"
          >
            Compras Totales
          </Link>
          <Link
            href="/ventas-producto"
            className="bg-gray-100 px-3 py-2 rounded-lg hover:bg-gray-200"
          >
            Ventas por Producto
          </Link>
          <Link
            href="/nuevo-admin"
            className="bg-gray-100 px-3 py-2 rounded-lg hover:bg-gray-200"
          >
            Nuevo Admin
          </Link>
          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-3 py-2 rounded-lg hover:bg-red-600 flex items-center gap-2"
          >
            <LogOut size={18} /> Cerrar Sesión
          </button>
        </div>
      </div>
    );
  } // SI NO ES ADMIN → no muestra nada (lo maneja el Header)

  return null;
}
