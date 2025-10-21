import { Header } from "@/components/header"

export default function ClientesPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold text-center mb-8 text-foreground">Nuestros Clientes</h1>
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-lg text-foreground leading-relaxed">
            Atendemos a cientos de clientes satisfechos cada día, desde familias que celebran momentos especiales hasta
            empresas que confían en nosotros para sus eventos corporativos.
          </p>
        </div>
      </main>
    </div>
  )
}
