import { ArrowUp, Mail, MapPin } from "lucide-react";
import { FaFacebookF, FaInstagram } from "react-icons/fa";

const EXPLORAR = [
  { label: "Colecciones", href: "#colecciones" },
  { label: "Productos", href: "#productos" },
  { label: "Nosotros", href: "#nosotros" },
];

const AYUDA = [
  { label: "Envíos", href: "#" },
  { label: "Preguntas frecuentes", href: "#" },
  { label: "Contacto", href: "#" },
];

const SOCIAL = [
  { label: "Instagram", href: "#", Icon: FaInstagram, size: 14 },
  { label: "Facebook", href: "#", Icon: FaFacebookF, size: 13 },
];

function FooterColumn({ title, items }: { title: string; items: { label: string; href: string }[] }) {
  return (
    <div>
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#C8A45D]">
        {title}
      </p>
      <ul className="flex flex-col gap-2">
        {items.map((item) => (
          <li key={item.label}>
            <a
              href={item.href}
              className="text-sm text-[#F6F0E5]/80 transition-colors hover:text-[#F6F0E5]"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-[#081510] px-6 pb-4 pt-8 text-[#F6F0E5] sm:px-8 lg:px-10 lg:pt-10">
      {/* Fondo: imagen estática, sin animación */}
      <img
        src="/images/fondo4.webp"
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover"
      />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[#081510]/60" />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid gap-8 border-b border-[#F6F0E5]/20 pb-8 lg:grid-cols-[1.8fr_0.9fr_0.9fr] lg:gap-12">
          {/* MARCA Y CONTACTO */}
          <div>
            <p className="text-2xl font-semibold tracking-[-0.05em] sm:text-[27px]">
              NAVIDAD <span className="text-[#C8A45D]">✦</span>
            </p>

            <p className="mt-3 max-w-md text-sm leading-6 text-[#F6F0E5]/80 sm:text-[15px]">
              Detalles que hacen especial la Navidad. Adornos, personajes y regalos para crear espacios llenos de magia.
            </p>

            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
              <a
                href="mailto:hola@navidad.com"
                className="inline-flex w-fit items-center gap-2 text-sm font-medium text-[#F6F0E5]/90 transition-colors hover:text-[#C8A45D]"
              >
                <Mail size={15} strokeWidth={1.8} aria-hidden="true" />
                hola@navidad.com
              </a>

              <a
                href="#ubicacion"
                className="inline-flex w-fit items-center gap-2 text-sm text-[#F6F0E5]/80 transition-colors hover:text-[#F6F0E5]"
              >
                <MapPin size={15} strokeWidth={1.8} aria-hidden="true" />
                Arequipa, Perú
              </a>
            </div>
          </div>

          <FooterColumn title="Explorar" items={EXPLORAR} />
          <FooterColumn title="Ayuda" items={AYUDA} />
        </div>

        {/* PIE */}
        <div className="flex flex-col items-center justify-between gap-4 py-4 sm:flex-row">
          <p className="text-[11px] tracking-wide text-[#F6F0E5]/65">
            © 2026 Navidad. Todos los derechos reservados.
          </p>

          <div className="flex items-center gap-2">
            {SOCIAL.map(({ label, href, Icon, size }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F6F0E5]/30 text-[#F6F0E5]/85 transition-colors hover:border-[#C8A45D]/70 hover:text-[#C8A45D]"
              >
                <Icon size={size} aria-hidden="true" />
              </a>
            ))}

            <a
              href="#"
              aria-label="Volver arriba"
              className="ml-1 flex h-9 w-9 items-center justify-center rounded-full bg-[#C8A45D] text-[#171714] transition-colors hover:bg-[#D8B976]"
            >
              <ArrowUp size={15} strokeWidth={2} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}