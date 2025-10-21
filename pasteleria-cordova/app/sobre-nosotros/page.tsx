import { Header } from "@/components/header"

export default function SobreNosotrosPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold text-center mb-8 text-foreground">Sobre Nosotros</h1>
        <div className="max-w-3xl mx-auto space-y-6 text-foreground">
          <p className="text-lg leading-relaxed">
            Pastelerías Córdova es una empresa familiar dedicada a la elaboración de postres artesanales de la más alta
            calidad desde hace más de 20 años.
          </p>
          <p className="text-lg leading-relaxed">
            Nuestra pasión por la repostería y el compromiso con la excelencia nos ha convertido en una de las
            pastelerías más reconocidas de la región.
          </p>
          <p className="text-lg leading-relaxed">
            Utilizamos solo los mejores ingredientes y técnicas tradicionales para crear productos que deleitan a
            nuestros clientes día tras día.
          </p>
        </div>
      </main>
    </div>
  )
}
