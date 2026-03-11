"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

export default function LoginPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:8080/api/clientes/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          correo: email,
          contrasena: password,
        }),
      }); // ❌ Si la respuesta no es 200 OK

      if (!response.ok) {
        toast({
          title: "Error",
          description: "Correo o contraseña incorrectos ❌",
          variant: "destructive",
        });
        return;
      }

      const data = await response.json();
      const usuario = data.usuario || data; // ✅ Validamos si el usuario tiene datos válidos

      if (usuario && usuario.nombreCompleto) {
        // 1. OBTENER LA CADENA DEL ROL: Accede a 'nombre_rol'
        const rolNombre = usuario?.rol?.nombre_rol;

        // 🔥 LÍNEA CRÍTICA AÑADIDA: Guardar el rol en una clave simple para el check de Next.js
        if (rolNombre) {
          localStorage.setItem("user_role", rolNombre);
          console.log("Rol guardado para verificación de ruta:", rolNombre);
        } // 2. Guardar el objeto de usuario completo (como ya lo hacías)

        localStorage.setItem(
          "usuario",
          JSON.stringify({
            idCliente: usuario.idCliente,
            nombreCompleto: usuario.nombreCompleto,
            correo: usuario.correo,
            rol: usuario.rol, // El objeto rol completo
          })
        );

        toast({
          title: "Inicio de sesión exitoso ✅",
          description: `Bienvenido ${usuario.nombreCompleto}`,
        }); // Redirigir al inicio

        setTimeout(() => router.push("/"), 500);
      } else {
        toast({
          title: "Error",
          description: data.mensaje || "Error en la autenticación ❌",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error("Error en el login:", error);
      toast({
        title: "Error de conexión ⚠️",
        description: "No se pudo conectar con el servidor",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-secondary p-4">
      <Card className="w-full max-w-md border-4 border-muted shadow-xl">
        <CardHeader className="text-center space-y-4">
          <CardTitle className="text-2xl font-bold text-foreground">
            INICIO DE SESIÓN
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email">Correo Electrónico:</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Contraseña:</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <Button
              type="submit"
              className="w-full bg-primary hover:bg-accent text-primary-foreground font-semibold py-6 text-lg"
            >
              Iniciar Sesión
            </Button>
            <Link href="/registro">
              <Button
                variant="outline"
                className="w-full border-primary text-primary hover:bg-primary/10 bg-transparent"
              >
                Registrarse
              </Button>
            </Link>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
