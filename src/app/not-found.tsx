import Link from "next/link";

export default function NotFound() {
  return (
    <>
      <section className="min-h-[70vh] bg-dark-deep flex items-center justify-center">
        <div className="container-custom text-center">
          <p className="text-gold font-display text-7xl md:text-9xl font-bold mb-6">
            404
          </p>
          <h1 className="font-display text-3xl md:text-4xl text-cream mb-4">
            Página no encontrada
          </h1>
          <p className="font-body text-cream-dark/70 max-w-lg mx-auto mb-8">
            Lo sentimos, la página que buscas no existe o ha sido movida.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/"
              className="bg-gold hover:bg-gold-dark text-white font-body font-medium px-6 py-3 rounded-md transition-colors text-sm"
            >
              Volver al inicio
            </Link>
            <Link
              href="/propiedades"
              className="border border-gold text-gold hover:bg-gold/10 font-body font-medium px-6 py-3 rounded-md transition-colors text-sm"
            >
              Ver propiedades
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
