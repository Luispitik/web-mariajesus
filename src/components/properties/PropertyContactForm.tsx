"use client";

import { useState, useCallback } from "react";
import Toast from "@/components/ui/Toast";
import { submitForm } from "@/lib/formsubmit";

interface PropertyContactFormProps {
  propertyRef: string;
  propertyTitle: string;
}

export default function PropertyContactForm({
  propertyRef,
  propertyTitle,
}: PropertyContactFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState(
    `Hola, estoy interesado/a en la propiedad "${propertyTitle}" (Ref: ${propertyRef}). Me gustaría recibir más información.`
  );
  const [toastVisible, setToastVisible] = useState(false);
  const [sending, setSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setErrorMsg("");
    const result = await submitForm(
      {
        Nombre: name,
        Teléfono: phone,
        Email: email,
        Mensaje: message,
        "Referencia propiedad": propertyRef,
        Propiedad: propertyTitle,
      },
      `Consulta propiedad - ${propertyRef}`
    );
    setSending(false);
    if (result.ok) {
      setToastVisible(true);
      setName("");
      setPhone("");
      setEmail("");
      setMessage(
        `Hola, estoy interesado/a en la propiedad "${propertyTitle}" (Ref: ${propertyRef}). Me gustaría recibir más información.`
      );
    } else {
      setErrorMsg(result.error || "Error al enviar");
    }
  };

  const handleToastClose = useCallback(() => setToastVisible(false), []);

  const inputClasses =
    "w-full bg-white border border-gray-200 rounded-lg px-4 py-3 text-sm text-dark-text font-body focus:outline-none focus:ring-2 focus:ring-gold/40 focus:border-gold transition-colors";
  const labelClasses =
    "block text-sm font-medium text-dark-text/80 mb-1.5 font-body";

  return (
    <>
      <Toast
        message="Mensaje enviado correctamente. Nos pondremos en contacto pronto."
        visible={toastVisible}
        onClose={handleToastClose}
      />

      <form onSubmit={handleSubmit} className="space-y-4">
        <h3 className="font-display text-xl text-dark-text mb-2">
          Solicitar información
        </h3>
        <p className="text-dark-text/50 text-sm font-body mb-4">
          Ref: {propertyRef}
        </p>

        <div>
          <label htmlFor="contact-name" className={labelClasses}>
            Nombre *
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Tu nombre completo"
            className={inputClasses}
          />
        </div>

        <div>
          <label htmlFor="contact-phone" className={labelClasses}>
            Teléfono *
          </label>
          <input
            id="contact-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Ej: 600 123 456"
            className={inputClasses}
          />
        </div>

        <div>
          <label htmlFor="contact-email" className={labelClasses}>
            Email *
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="tu@email.com"
            className={inputClasses}
          />
        </div>

        <div>
          <label htmlFor="contact-message" className={labelClasses}>
            Mensaje
          </label>
          <textarea
            id="contact-message"
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className={inputClasses}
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
          className="w-full bg-gold text-white font-body font-medium py-3 rounded-lg hover:bg-gold/90 transition-colors text-sm disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {sending ? "Enviando..." : "Enviar consulta"}
        </button>
      </form>
    </>
  );
}
