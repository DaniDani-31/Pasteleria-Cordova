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
        body: JSON.stringify({ correo: email, contrasena: password }),
      });

      if (!response.ok) {
        toast({
          title: "Error",
          description: "Correo o contraseña incorrectos ❌",
          variant: "destructive",
        });
        return;
      }

      const data = await response.json();

      // ✅ Verifica diferentes estructuras de respuesta
      const usuario = data.usuario || data;
      if (usuario && usuario.nombre_completo) {
        localStorage.setItem("usuario", JSON.stringify(usuario));

        toast({
          title: "Inicio de sesión exitoso ✅",
          description: `Bienvenido ${usuario.nombre_completo}`,
        });

        // Redirige con un pequeño delay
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
          <div className="flex gap-2 justify-center">
            <Button
              variant="default"
              className="bg-primary hover:bg-accent text-primary-foreground"
            >
              Iniciar Sesión
            </Button>
            <Link href="/registro">
              <Button
                variant="outline"
                className="border-primary text-primary hover:bg-primary/10 bg-transparent"
              >
                Registrarse
              </Button>
            </Link>
          </div>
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
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
