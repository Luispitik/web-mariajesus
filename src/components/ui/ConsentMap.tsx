"use client";

import { useState, useEffect } from "react";

interface ConsentMapProps {
  lat: number;
  lng: number;
  title: string;
  className?: string;
}

export default function ConsentMap({ lat, lng, title, className = "w-full h-full" }: ConsentMapProps) {
  const [consent, setConsent] = useState(false);

  useEffect(() => {
    const check = () => {
      setConsent(localStorage.getItem("cookie-consent") === "accepted");
    };
    check();
    // Listen for storage changes (when user accepts cookies)
    window.addEventListener("storage", check);
    // Also poll briefly in case CookieBanner updates same-tab
    const interval = setInterval(check, 1000);
    return () => {
      window.removeEventListener("storage", check);
      clearInterval(interval);
    };
  }, []);

  if (!consent) {
    return (
      <div className={`${className} bg-gray-200 flex flex-col items-center justify-center p-6 text-center`}>
        <p className="text-dark-text/70 text-sm mb-3">
          Para ver el mapa, debe aceptar las cookies de terceros.
        </p>
        <a
          href={`https://www.google.com/maps?q=${lat},${lng}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-gold hover:text-gold-dark text-sm font-medium underline"
        >
          Ver en Google Maps
        </a>
      </div>
    );
  }

  return (
    <iframe
      title={title}
      src={`https://www.google.com/maps?q=${lat},${lng}&z=16&output=embed`}
      className={`${className} border-0`}
      loading="lazy"
      referrerPolicy="no-referrer"
      sandbox="allow-scripts allow-same-origin"
    />
  );
}
