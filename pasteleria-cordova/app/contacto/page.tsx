"use client"

import type React from "react"

import { Header } from "@/components/header"
import { Mail, Phone, MapPin, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { useState } from "react"

export default function ContactoPage() {
  const [formData, setFormData] = useState({
    nombre: "",
    correo: "",
    telefono: "",
    mensaje: "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    console.log("[v0] Datos del formulario:", formData)

    // Simulación de envío (reemplazar con llamada API real)
    alert("Mensaje enviado correctamente. Nos pondremos en contacto contigo pronto.")

    // Limpiar formulario
    setFormData({
      nombre: "",
      correo: "",
      telefono: "",
      mensaje: "",
    })
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="container mx-auto px-4 py-16 flex-1">
        <h1 className="text-4xl font-bold text-center mb-4 text-foreground">Contáctanos</h1>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          ¿Tienes alguna pregunta o comentario? Estamos aquí para ayudarte. Completa el formulario y nos pondremos en
          contacto contigo lo antes posible.
        </p>

        <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold mb-6 text-foreground">Información de Contacto</h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <MapPin className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg text-foreground">Dirección</h3>
                    <p className="text-muted-foreground">Av. Principal 123, Lima, Perú</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <Phone className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg text-foreground">Teléfono</h3>
                    <p className="text-muted-foreground">+51 999 888 777</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <Mail className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg text-foreground">Email</h3>
                    <p className="text-muted-foreground">contacto@pasteleriascordova.com</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-secondary/30 p-6 rounded-lg">
              <h3 className="font-semibold text-lg mb-2 text-foreground">Horario de Atención</h3>
              <div className="space-y-1 text-muted-foreground">
                <p>Lunes a Viernes: 8:00 AM - 8:00 PM</p>
                <p>Sábados: 9:00 AM - 9:00 PM</p>
                <p>Domingos: 9:00 AM - 6:00 PM</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-card border-4 border-primary/20 rounded-lg p-8 shadow-lg">
            <h2 className="text-2xl font-bold mb-6 text-foreground">Envíanos un Mensaje</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="nombre" className="block text-sm font-medium mb-2 text-foreground">
                  Nombre Completo
                </label>
                <Input
                  id="nombre"
                  name="nombre"
                  type="text"
                  required
                  value={formData.nombre}
                  onChange={handleChange}
                  placeholder="Tu nombre completo"
                  className="w-full"
                />
              </div>

              <div>
                <label htmlFor="correo" className="block text-sm font-medium mb-2 text-foreground">
                  Correo Electrónico
                </label>
                <Input
                  id="correo"
                  name="correo"
                  type="email"
                  required
                  value={formData.correo}
                  onChange={handleChange}
                  placeholder="tu@email.com"
                  className="w-full"
                />
              </div>

              <div>
                <label htmlFor="telefono" className="block text-sm font-medium mb-2 text-foreground">
                  Teléfono
                </label>
                <Input
                  id="telefono"
                  name="telefono"
                  type="tel"
                  required
                  value={formData.telefono}
                  onChange={handleChange}
                  placeholder="+51 999 888 777"
                  className="w-full"
                />
              </div>

              <div>
                <label htmlFor="mensaje" className="block text-sm font-medium mb-2 text-foreground">
                  Mensaje
                </label>
                <Textarea
                  id="mensaje"
                  name="mensaje"
                  required
                  value={formData.mensaje}
                  onChange={handleChange}
                  placeholder="Escribe tu mensaje aquí..."
                  rows={5}
                  className="w-full resize-none"
                />
              </div>

              <Button type="submit" className="w-full bg-primary hover:bg-accent text-primary-foreground">
                <Send className="h-4 w-4 mr-2" />
                Enviar Mensaje
              </Button>
            </form>
          </div>
        </div>
      </main>
    </div>
  )
}
