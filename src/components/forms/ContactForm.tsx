"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import { CONTACT } from "@/lib/types";
import Toast from "@/components/ui/Toast";
import ConsentMap from "@/components/ui/ConsentMap";
import { submitForm } from "@/lib/formsubmit";

const subjectOptions = [
  "Quiero comprar",
  "Quiero vender",
  "Quiero alquilar",
  "Valoración de inmueble",
  "Otro",
];

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    subject: "",
    message: "",
  });
  const [toastVisible, setToastVisible] = useState(false);
  const [sending, setSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSending(true);
    setErrorMsg("");
    const result = await submitForm(
      {
        Nombre: formData.name,
        Teléfono: formData.phone,
        Email: formData.email,
        Asunto: formData.subject,
        Mensaje: formData.message,
      },
      `Contacto - ${formData.subject}`
    );
    setSending(false);
    if (result.ok) {
      setToastVisible(true);
      setFormData({ name: "", phone: "", email: "", subject: "", message: "" });
    } else {
      setErrorMsg(result.error || "Error al enviar");
    }
  };

  return (
    <>
      <Toast
        message="Mensaje enviado correctamente. Nos pondremos en contacto contigo pronto."
        visible={toastVisible}
        onClose={() => setToastVisible(false)}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Form */}
        <div className="bg-white rounded-lg shadow-md p-8 border border-transparent hover:border-gold/20 transition-colors">
          <h2 className="font-display text-2xl text-dark-text mb-6">
            Envíanos un mensaje
          </h2>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="name"
                className="block font-body text-sm text-dark-text mb-1"
              >
                Nombre completo *
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-md px-4 py-3 font-body text-sm text-dark-text focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent transition"
                placeholder="Tu nombre"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="phone"
                  className="block font-body text-sm text-dark-text mb-1"
                >
                  Teléfono *
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-md px-4 py-3 font-body text-sm text-dark-text focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent transition"
                  placeholder="612 345 678"
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="block font-body text-sm text-dark-text mb-1"
                >
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-md px-4 py-3 font-body text-sm text-dark-text focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent transition"
                  placeholder="tu@email.com"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="subject"
                className="block font-body text-sm text-dark-text mb-1"
              >
                Asunto *
              </label>
              <select
                id="subject"
                name="subject"
                required
                value={formData.subject}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-md px-4 py-3 font-body text-sm text-dark-text focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent transition bg-white"
              >
                <option value="">Selecciona un asunto</option>
                {subjectOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="message"
                className="block font-body text-sm text-dark-text mb-1"
              >
                Mensaje *
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                value={formData.message}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-md px-4 py-3 font-body text-sm text-dark-text focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent transition resize-none"
                placeholder="Cuéntanos en qué podemos ayudarte..."
              />
            </div>

            <label className="flex items-start gap-2 text-sm text-dark-text/70">
              <input type="checkbox" name="privacidad" required className="mt-1 accent-gold" />
              <span>He leído y acepto la <a href="/politica-privacidad" target="_blank" className="text-gold hover:underline">Política de Privacidad</a></span>
            </label>

            {errorMsg && <p className="text-red-600 text-sm">{errorMsg}</p>}
            <button
              type="submit"
              disabled={sending}
              className="w-full bg-gold hover:bg-gold-dark text-white font-body font-semibold text-sm px-6 py-4 rounded-md transition-colors duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {sending ? "Enviando..." : "Enviar mensaje"}
            </button>
          </form>
        </div>

        {/* Contact Info + WhatsApp */}
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="font-display text-2xl text-dark-text mb-6">
              Información de contacto
            </h2>
            <div className="font-body text-dark-text/80 space-y-4">
              <div className="flex items-start gap-3">
                <span className="text-gold text-lg mt-0.5">📞</span>
                <div>
                  <p className="font-semibold text-dark-text">Teléfonos</p>
                  <p>{CONTACT.phone1}</p>
                  <p>{CONTACT.phone2}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-gold text-lg mt-0.5">✉️</span>
                <div>
                  <p className="font-semibold text-dark-text">Email</p>
                  <a
                    href={`mailto:${CONTACT.email}`}
                    className="text-gold hover:text-gold-dark transition-colors"
                  >
                    {CONTACT.email}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* WhatsApp Button */}
          <Link
            href={`https://wa.me/${CONTACT.whatsapp}?text=Hola%2C%20me%20gustaría%20recibir%20información%20sobre%20sus%20servicios%20inmobiliarios.`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 w-full bg-[#25D366] hover:bg-[#1da851] text-white font-body font-semibold text-base px-6 py-4 rounded-md transition-colors duration-200 shadow-md"
          >
            <svg
              className="w-6 h-6 fill-current"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Escríbenos por WhatsApp
          </Link>

          {/* Office Cards */}
          {CONTACT.offices.map((office) => (
            <div
              key={office.name}
              className="bg-white rounded-lg shadow-md overflow-hidden"
            >
              <div className="p-6">
                <h3 className="font-display text-lg text-dark-text mb-2">
                  {office.name}
                </h3>
                <p className="font-body text-dark-text/70 text-sm">
                  {office.address}
                </p>
                <p className="font-body text-dark-text/70 text-sm">
                  {office.postalCode} {office.city}
                </p>
                <div className="mt-3 flex items-center gap-2">
                  <span className="text-gold">📞</span>
                  <span className="font-body text-sm text-dark-text/80">
                    {CONTACT.phone1} / {CONTACT.phone2}
                  </span>
                </div>
              </div>
              <div className="border-t border-gray-100 h-[200px]">
                <ConsentMap lat={office.lat} lng={office.lng} title={`Mapa - ${office.name}`} className="w-full h-full" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
