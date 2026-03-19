"use client";

import { useState } from "react";
import Image from "next/image";
import Toast from "@/components/ui/Toast";
import { useScrollAnimation } from "@/lib/useScrollAnimation";
import { submitForm } from "@/lib/formsubmit";

export default function SellCTA() {
  const { ref, isVisible } = useScrollAnimation();
  const [toast, setToast] = useState(false);
  const [sending, setSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);
    setErrorMsg("");
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const result = await submitForm(
      {
        Nombre: String(data.nombre || ""),
        Teléfono: String(data.telefono || ""),
        Email: String(data.email || ""),
        Dirección: String(data.direccion || ""),
        "Tipo de inmueble": String(data.tipo || ""),
        Mensaje: String(data.mensaje || ""),
      },
      "Solicitud de valoración gratuita"
    );
    setSending(false);
    if (result.ok) {
      setToast(true);
      e.currentTarget.reset();
    } else {
      setErrorMsg(result.error || "Error al enviar");
    }
  };

  return (
    <section className="section-padding bg-cream">
      <div className="container-custom">
        <div
          ref={ref}
          className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {/* Image */}
          <div className="relative h-80 lg:h-[500px] rounded-xl overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80"
              alt="Vende tu propiedad"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark-deep/60 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <p className="text-cream font-display text-2xl">¿Quieres vender tu propiedad?</p>
              <p className="text-cream-dark/80 text-sm mt-2">
                Te hacemos una pre-valoración gratuita basada en comparativas reales de tu zona.
              </p>
            </div>
          </div>

          {/* Form */}
          <div>
            <h2 className="font-display text-3xl text-dark-text mb-3">
              Solicita tu <span className="text-gold">valoración gratuita</span>
            </h2>
            <p className="text-dark-text/60 mb-8 text-sm leading-relaxed">
              30 años de experiencia avalan nuestro compromiso con obtener el mejor precio para tu
              inmueble, con un acompañamiento completo en todo el proceso.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  name="nombre"
                  type="text"
                  required
                  placeholder="Nombre completo"
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-gold focus:border-transparent outline-none text-sm bg-white"
                />
                <input
                  name="telefono"
                  type="tel"
                  required
                  placeholder="Teléfono"
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-gold focus:border-transparent outline-none text-sm bg-white"
                />
              </div>
              <input
                name="email"
                type="email"
                required
                placeholder="Email"
                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-gold focus:border-transparent outline-none text-sm bg-white"
              />
              <input
                name="direccion"
                type="text"
                required
                placeholder="Dirección del inmueble"
                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-gold focus:border-transparent outline-none text-sm bg-white"
              />
              <select
                name="tipo"
                required
                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-gold focus:border-transparent outline-none text-sm bg-white"
              >
                <option value="">Tipo de inmueble</option>
                <option value="piso">Piso</option>
                <option value="casa">Casa / Chalet</option>
                <option value="local">Local Comercial</option>
                <option value="terreno">Terreno / Solar</option>
                <option value="edificio">Edificio</option>
              </select>
              <textarea
                name="mensaje"
                rows={3}
                placeholder="Mensaje (opcional)"
                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-gold focus:border-transparent outline-none text-sm bg-white resize-none"
              />
              <label className="flex items-start gap-2 text-sm text-dark-text/70">
                <input type="checkbox" name="privacidad" required className="mt-1 accent-gold" />
                <span>He leído y acepto la <a href="/politica-privacidad" target="_blank" className="text-gold hover:underline">Política de Privacidad</a></span>
              </label>
              {errorMsg && <p className="text-red-600 text-sm">{errorMsg}</p>}
              <button
                type="submit"
                disabled={sending}
                className="w-full bg-gold hover:bg-gold-dark text-white py-3 rounded-lg font-medium transition-colors text-sm disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {sending ? "Enviando..." : "Solicitar valoración gratuita"}
              </button>
            </form>
          </div>
        </div>
      </div>
      <Toast message="¡Solicitud enviada! Nos pondremos en contacto contigo pronto." visible={toast} onClose={() => setToast(false)} />
    </section>
  );
}
