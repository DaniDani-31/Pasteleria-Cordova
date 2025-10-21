"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { ShoppingCart, LogOut } from "lucide-react";

export function UserMenu() {
  const router = useRouter();
  const pathname = usePathname();
  const [usuario, setUsuario] = useState<any>(null);
  const [rol, setRol] = useState<string>("");

  useEffect(() => {
    const storedUser = localStorage.getItem("usuario");
    if (storedUser) {
      const user = JSON.parse(storedUser);

      // ✅ Detección específica para tu estructura
      let rolDetectado = "";
      if (user.rol?.nombre_rol) {
        rolDetectado = user.rol.nombre_rol.toLowerCase();
      } else if (user.nombre_rol) {
        rolDetectado = user.nombre_rol.toLowerCase();
      } else {
        rolDetectado = "cliente"; // por defecto
      }

      setUsuario(user);
      setRol(rolDetectado);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("usuario");
    router.push("/");
  };

  // 🚫 Ocultar el menú en login y registro
  if (pathname === "/login" || pathname === "/register") {
    return null;
  }

  // Si no hay usuario
  if (!usuario) {
    return (
      <div className="flex justify-end p-4 bg-white shadow-md">
        <button
          onClick={() => router.push("/login")}
          className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary/80"
        >
          Iniciar Sesión
        </button>
      </div>
    );
  }

  // 🧑‍💼 ADMINISTRADOR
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
            Ver Total de Compras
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
  }

  // 🛍️ CLIENTE
  return (
    <div className="flex justify-between items-center p-4 bg-white shadow-md">
      <h2 className="text-xl font-semibold text-primary">
        Bienvenido, {usuario.nombre_completo}
      </h2>
      <div className="flex gap-3 items-center">
        <Link
          href="/editar-cuenta"
          className="bg-gray-100 px-3 py-2 rounded-lg hover:bg-gray-200"
        >
          Editar Cuenta
        </Link>
        <Link href="/carrito" className="relative">
          <ShoppingCart
            size={22}
            className="text-primary hover:text-primary/80"
          />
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
}
