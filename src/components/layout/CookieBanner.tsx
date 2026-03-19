"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookie-consent");
    if (!consent) setVisible(true);
  }, []);

  const accept = () => {
    localStorage.setItem("cookie-consent", "accepted");
    window.dispatchEvent(new Event("storage"));
    setVisible(false);
  };

  const reject = () => {
    localStorage.setItem("cookie-consent", "rejected");
    window.dispatchEvent(new Event("storage"));
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-dark-deep/95 backdrop-blur-md border-t border-gold/20 p-4 md:p-6">
      <div className="container-custom flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-cream-dark/80 text-sm">
          Utilizamos cookies propias y de terceros para mejorar su experiencia. Puede aceptar, rechazar o{" "}
          <Link href="/politica-cookies" className="text-gold hover:underline">
            configurar sus preferencias
          </Link>.
        </p>
        <div className="flex gap-3 shrink-0">
          <button
            onClick={reject}
            className="px-4 py-2 text-sm border border-cream-dark/30 text-cream-dark/70 rounded hover:border-gold/50 transition-colors"
          >
            Rechazar
          </button>
          <button
            onClick={accept}
            className="px-4 py-2 text-sm bg-gold hover:bg-gold-dark text-white rounded transition-colors"
          >
            Aceptar
          </button>
        </div>
      </div>
    </div>
  );
}
