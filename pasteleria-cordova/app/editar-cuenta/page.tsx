"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function EditarCuentaPage() {
  const router = useRouter();
  const [usuario, setUsuario] = useState<any>(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem("usuario");
    if (!storedUser) {
      router.push("/login");
      return;
    }

    const user = JSON.parse(storedUser);

    // ✅ Obtener datos actualizados desde el backend
    fetch(`http://localhost:8080/api/clientes/${user.id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Error al obtener usuario");
        return res.json();
      })
      .then((data) => {
        setUsuario(data);
        setCargando(false);
      })
      .catch((err) => {
        console.error(err);
        alert("Error al conectar con el servidor");
        setCargando(false);
      });
  }, [router]);

  // ✅ Guardar cambios
  const handleGuardarCambios = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await fetch(
        `http://localhost:8080/api/clientes/${usuario.id_cliente}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(usuario),
        }
      );

      if (!response.ok) throw new Error("Error al actualizar datos");

      const actualizado = await response.json();
      localStorage.setItem("usuario", JSON.stringify(actualizado));
      alert("✅ Datos actualizados correctamente");
      router.push("/"); // redirige al inicio
    } catch (error) {
      console.error(error);
      alert("Error al guardar los cambios");
    }
  };

  if (cargando) return <p className="text-center mt-10">Cargando datos...</p>;
  if (!usuario) return null;

  return (
    <div className="container mx-auto px-6 py-24">
      <h2 className="text-3xl font-bold text-primary mb-6 text-center">
        Editar Cuenta
      </h2>

      <form
        onSubmit={handleGuardarCambios}
        className="max-w-lg mx-auto bg-white shadow-lg rounded-xl p-6 space-y-4"
      >
        <div>
          <label className="block text-gray-700 font-medium">
            Nombre completo
          </label>
          <input
            type="text"
            value={usuario.nombre_completo || ""}
            onChange={(e) =>
              setUsuario({ ...usuario, nombre_completo: e.target.value })
            }
            className="w-full border rounded-lg px-3 py-2 mt-1 focus:outline-none focus:ring focus:ring-primary/50"
          />
        </div>

        <div>
          <label className="block text-gray-700 font-medium">
            Correo electrónico
          </label>
          <input
            type="email"
            value={usuario.correo || ""}
            onChange={(e) => setUsuario({ ...usuario, correo: e.target.value })}
            className="w-full border rounded-lg px-3 py-2 mt-1 focus:outline-none focus:ring focus:ring-primary/50"
          />
        </div>

        <div>
          <label className="block text-gray-700 font-medium">Contraseña</label>
          <input
            type="password"
            value={usuario.contrasena || ""}
            onChange={(e) =>
              setUsuario({ ...usuario, contrasena: e.target.value })
            }
            className="w-full border rounded-lg px-3 py-2 mt-1 focus:outline-none focus:ring focus:ring-primary/50"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-primary text-white font-semibold py-2 rounded-lg hover:bg-primary/80 transition-colors"
        >
          Guardar cambios
        </button>

        {/* ✅ Botón de volver al inicio */}
        <button
          type="button"
          onClick={() => router.push("/")}
          className="w-full mt-3 bg-gray-200 text-gray-800 font-semibold py-2 rounded-lg hover:bg-gray-300 transition-colors"
        >
          Volver al inicio
        </button>
      </form>
    </div>
  );
}
