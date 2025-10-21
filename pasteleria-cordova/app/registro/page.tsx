"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function RegistroPage() {
  const router = useRouter();
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await fetch(
        "http://localhost:8080/api/clientes/registrar",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            nombre_completo: nombre,
            correo: email,
            contrasena: password,
            rol: 2, // Cliente por defecto
          }),
        }
      );

      const data = await response.json();

      if (response.ok && data.status === "ok") {
        alert("Registro exitoso ✅");
        router.push("/login");
      } else {
        alert(data.mensaje || "Error al registrar ❌");
      }
    } catch (error) {
      console.error("Error en el registro:", error);
      alert("Error al conectar con el servidor ⚠️");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-secondary p-4">
      <Card className="w-full max-w-md border-4 border-muted shadow-xl">
        <CardHeader className="text-center space-y-4">
          <CardTitle className="text-2xl font-bold text-foreground">
            REGISTRO DE CLIENTE
          </CardTitle>
          <div className="flex gap-2 justify-center">
            <Link href="/login">
              <Button
                variant="outline"
                className="border-primary text-primary hover:bg-primary/10 bg-transparent"
              >
                Iniciar Sesión
              </Button>
            </Link>
            <Button
              variant="default"
              className="bg-primary hover:bg-accent text-primary-foreground"
            >
              Registrarse
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Nombre completo */}
            <div className="space-y-2">
              <Label htmlFor="nombre">Nombre Completo:</Label>
              <Input
                id="nombre"
                type="text"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                required
              />
            </div>

            {/* Correo */}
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

            {/* Contraseña */}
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
              Registrarse
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
