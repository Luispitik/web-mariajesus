import { Metadata } from "next";
import ContactForm from "@/components/forms/ContactForm";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Contacta con M.J. Gestión Inmobiliaria y Financiera. Estamos aquí para ayudarte con la compraventa, alquiler y gestión de inmuebles en Tenerife.",
};

export default function ContactoPage() {
  return (
    <>
      {/* Hero Banner */}
      <section className="h-64 bg-dark-deep flex items-center justify-center">
        <div className="container-custom text-center">
          <h1 className="font-display text-4xl md:text-5xl text-cream mb-4">
            Contacto
          </h1>
          <p className="font-body text-cream-dark max-w-2xl mx-auto">
            Estamos aquí para ayudarte. Cuéntanos qué necesitas y te
            responderemos lo antes posible.
          </p>
        </div>
      </section>

      {/* Contact Form + Info */}
      <section className="section-padding bg-cream">
        <div className="container-custom">
          <ContactForm />
        </div>
      </section>
    </>
  );
}
