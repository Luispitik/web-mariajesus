import Link from "next/link";
import Image from "next/image";
import { CONTACT } from "@/lib/types";

export default function Footer() {
  return (
    <footer className="bg-dark-deep text-cream-dark/70">
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Image
                src="/images/logo.svg"
                alt="M.J. Gestión Inmobiliaria y Financiera"
                width={40}
                height={40}
                className="object-contain"
              />
              <div>
                <p className="text-cream font-display text-sm">M.J. Gestión</p>
                <p className="text-gold text-xs">Inmobiliaria y Financiera</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed mb-4">
              Más que agentes, tus asesores de confianza, expertos en hogares.
            </p>
            <div className="inline-flex items-center gap-2 bg-gold/10 border border-gold/30 rounded px-3 py-2">
              <span className="text-gold text-xs font-medium">Experto Inmobiliario Nº 2889</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-cream font-display text-lg mb-4">Navegación</h3>
            <ul className="space-y-2">
              {[
                { href: "/", label: "Inicio" },
                { href: "/propiedades", label: "Propiedades" },
                { href: "/servicios", label: "Servicios" },
                { href: "/blog", label: "Blog" },
                { href: "/sobre-nosotros", label: "Sobre nosotros" },
                { href: "/contacto", label: "Contacto" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm hover:text-gold transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-cream font-display text-lg mb-4">Contacto</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a href={`tel:+34${CONTACT.phone1.replace(/\s/g, "")}`} className="hover:text-gold transition-colors">
                  📞 {CONTACT.phone1}
                </a>
              </li>
              <li>
                <a href={`tel:+34${CONTACT.phone2.replace(/\s/g, "")}`} className="hover:text-gold transition-colors">
                  📞 {CONTACT.phone2}
                </a>
              </li>
              <li>
                <a href={`mailto:${CONTACT.email}`} className="hover:text-gold transition-colors">
                  ✉️ {CONTACT.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Offices */}
          <div>
            <h3 className="text-cream font-display text-lg mb-4">Oficinas</h3>
            <ul className="space-y-4 text-sm">
              {CONTACT.offices.map((office) => (
                <li key={office.name}>
                  <p className="text-cream font-medium">{office.name}</p>
                  <p>{office.address}</p>
                  <p>{office.postalCode} {office.city}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
          <p>&copy; 2026 M.J. Gestión Inmobiliaria y Financiera. Todos los derechos reservados.</p>
          <div className="flex gap-4">
            <Link href="/aviso-legal" className="hover:text-gold transition-colors">Aviso legal</Link>
            <Link href="/politica-privacidad" className="hover:text-gold transition-colors">Política de privacidad</Link>
            <Link href="/politica-cookies" className="hover:text-gold transition-colors">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
