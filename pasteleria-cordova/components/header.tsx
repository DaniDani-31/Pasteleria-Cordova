"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ShoppingCart, User, Menu, X } from "lucide-react";
import { useCart } from "@/context/CartContext";

export function Header() {
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuUsuarioAbierto, setMenuUsuarioAbierto] = useState(false);
  const [usuario, setUsuario] = useState<any>(null);
  const [rol, setRol] = useState<"admin" | "cliente" | "">("");
  const [mounted, setMounted] = useState(false);
  const { totalItems, clearCart } = useCart();

  useEffect(() => {
    setMounted(true);
    const storedUser = localStorage.getItem("usuario");

    if (storedUser) {
      const user = JSON.parse(storedUser);

      // Backend envía el rol como STRING ("Administrador" o "Cliente")
      const backendRol = user.rol?.toLowerCase().trim();

      // Asignar el rol correcto
      if (backendRol === "administrador") {
        setRol("admin");
      } else {
        setRol("cliente");
      }

      setUsuario(user);
    }

    const handleStorageChange = () => {
      const updatedUser = localStorage.getItem("usuario");
      setUsuario(updatedUser ? JSON.parse(updatedUser) : null);
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  const scrollToSection = (id: string) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
      setMenuOpen(false);
    } else {
      router.push(`/#${id}`);
      setMenuOpen(false);
    }
  };

  const handleCerrarSesion = () => {
    localStorage.removeItem("usuario");
    clearCart(true);
    setUsuario(null);
    setMenuUsuarioAbierto(false);
    router.push("/login");
  };

  if (!mounted) return null;

  return (
    <header className="bg-white shadow-md fixed top-0 left-0 w-full z-50">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <h1
          onClick={() => scrollToSection("inicio")}
          className="text-2xl font-bold text-primary cursor-pointer"
        >
          Pastelerías Córdova
        </h1>

        {/* Navegación desktop */}
        <nav className="hidden md:flex space-x-8">
          {[
            "inicio",
            "sobre-nosotros",
            "productos",
            "contacto",
            "clientes",
            "locales",
          ].map((id) => (
            <button
              key={id}
              onClick={() => scrollToSection(id)}
              className="text-gray-700 hover:text-primary transition-colors"
            >
              {id.toUpperCase().replace("-", " ")}
            </button>
          ))}
        </nav>

        {/* Iconos usuario + carrito */}
        <div className="flex items-center space-x-4 relative">
          {/* Carrito SOLO si es cliente */}
          {usuario && rol === "cliente" && (
            <div className="relative">
              <button
                onClick={() => router.push("/carrito")}
                className="flex items-center gap-2 text-gray-700 hover:text-primary transition-colors relative"
              >
                <ShoppingCart className="w-6 h-6" />
                <span className="hidden sm:inline text-sm font-medium">
                  Carrito
                </span>
              </button>

              {mounted && totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full px-1.5 py-0.5">
                  {totalItems}
                </span>
              )}
            </div>
          )}

          {/* Usuario */}
          {usuario ? (
            <div className="relative">
              <button
                onClick={() => setMenuUsuarioAbierto(!menuUsuarioAbierto)}
                className="flex items-center gap-2 text-gray-700 hover:text-primary transition-colors"
              >
                <User className="w-6 h-6" />
                <span className="hidden sm:inline text-sm font-medium">
                  Hola, {usuario.nombreCompleto}
                </span>
              </button>

              {menuUsuarioAbierto && (
                <div className="absolute right-0 mt-2 w-48 bg-white border rounded-lg shadow-lg z-50">
                  {/* Menú CLIENTE */}
                  {rol === "cliente" && (
                    <>
                      <button
                        onClick={() => {
                          router.push("/editar-cuenta");
                          setMenuUsuarioAbierto(false);
                        }}
                        className="w-full text-left px-4 py-2 hover:bg-gray-100"
                      >
                        ✏️ Editar cuenta
                      </button>

                      <button
                        onClick={() => {
                          router.push("/historial");
                          setMenuUsuarioAbierto(false);
                        }}
                        className="w-full text-left px-4 py-2 hover:bg-gray-100"
                      >
                        🧾 Historial de compras
                      </button>
                    </>
                  )}

                  {/* Menú ADMIN */}
                  {rol === "admin" && (
                    <>
                      <button
                        onClick={() => {
                          router.push("/editar-cuenta");
                          setMenuUsuarioAbierto(false);
                        }}
                        className="w-full text-left px-4 py-2 hover:bg-gray-100"
                      >
                        ✏️ Editar Cuenta
                      </button>

                      <button
                        onClick={() => {
                          router.push("/stock");
                          setMenuUsuarioAbierto(false);
                        }}
                        className="w-full text-left px-4 py-2 hover:bg-gray-100"
                      >
                        📦 Stock
                      </button>

                      <button
                        onClick={() => {
                          router.push("/compras-totales");
                          setMenuUsuarioAbierto(false);
                        }}
                        className="w-full text-left px-4 py-2 hover:bg-gray-100"
                      >
                        💰 Compras Totales
                      </button>

                      <button
                        onClick={() => {
                          router.push("/ventas-producto");
                          setMenuUsuarioAbierto(false);
                        }}
                        className="w-full text-left px-4 py-2 hover:bg-gray-100"
                      >
                        📊 Ventas por Producto
                      </button>

                      <button
                        onClick={() => {
                          router.push("/nuevo-admin");
                          setMenuUsuarioAbierto(false);
                        }}
                        className="w-full text-left px-4 py-2 hover:bg-gray-100"
                      >
                        👤 Nuevo Admin
                      </button>
                    </>
                  )}

                  {/* Cerrar sesión */}
                  <button
                    onClick={handleCerrarSesion}
                    className="w-full text-left px-4 py-2 hover:bg-gray-100 text-red-600"
                  >
                    🚪 Cerrar sesión
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              onClick={() => router.push("/login")}
              className="flex items-center gap-2 text-gray-700 hover:text-primary transition-colors"
            >
              <User className="w-6 h-6" />
              <span className="hidden sm:inline text-sm font-medium">
                Iniciar Sesión
              </span>
            </button>
          )}

          {/* Menú móvil */}
          <button
            className="md:hidden text-gray-700 hover:text-primary transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Navegación móvil */}
      {menuOpen && (
        <div className="md:hidden bg-white shadow-lg">
          <nav className="flex flex-col space-y-3 p-4">
            {[
              "inicio",
              "sobre-nosotros",
              "productos",
              "contacto",
              "clientes",
              "locales",
            ].map((id) => (
              <button
                key={id}
                onClick={() => scrollToSection(id)}
                className="text-gray-700 hover:text-primary transition-colors text-left"
              >
                {id.toUpperCase().replace("-", " ")}
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
