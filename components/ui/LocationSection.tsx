"use client";

import { motion } from "motion/react";
import { MapPin, Navigation, ExternalLink, Sparkles } from "lucide-react";

const GOOGLE_MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Arequipa%2C%20Per%C3%BA";

const GOOGLE_MAPS_EMBED =
  "https://www.google.com/maps?q=Arequipa%2C%20Per%C3%BA&output=embed";

const EASE = [0.22, 1, 0.36, 1] as const;

const lights = [
  { left: "6%", top: "22%", size: 6 },
  { left: "22%", top: "70%", size: 5 },
  { left: "41%", top: "14%", size: 6 },
  { left: "60%", top: "84%", size: 5 },
  { left: "80%", top: "24%", size: 6 },
  { left: "93%", top: "66%", size: 5 },
];

const ornaments = [
  { left: "14%", top: "18%", color: "#7A2631" },
  { left: "86%", top: "42%", color: "#C8A45D" },
];

export default function LocationSection() {
  return (
    <section
      id="ubicacion"
      className="relative isolate overflow-hidden bg-[#12352B] px-6 py-16 text-[#F6F0E5] sm:px-8 sm:py-20 lg:px-10 lg:py-24"
    >
      {/* FONDO ESTÁTICO */}

      <div className="pointer-events-none absolute -left-24 -top-24 -z-10 h-[320px] w-[320px] rounded-full bg-[radial-gradient(circle,rgba(31,90,71,0.45),transparent_70%)]" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 -z-10 h-[340px] w-[340px] rounded-full bg-[radial-gradient(circle,rgba(8,21,16,0.8),transparent_70%)]" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[300px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(200,164,93,0.10),transparent_70%)]" />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.15]"
        style={{
          backgroundImage: "radial-gradient(circle, #C8A45D 1px, transparent 1.5px)",
          backgroundSize: "38px 38px",
        }}
      />

      {lights.map((light, i) => (
        <div
          key={`light-${i}`}
          aria-hidden="true"
          className="pointer-events-none absolute z-0 rounded-full bg-[#C8A45D]"
          style={{
            left: light.left,
            top: light.top,
            width: light.size,
            height: light.size,
            boxShadow: "0 0 14px 4px rgba(200,164,93,0.30)",
          }}
        />
      ))}

      {ornaments.map((o, i) => (
        <div
          key={`ornament-${i}`}
          aria-hidden="true"
          className="pointer-events-none absolute z-0 hidden flex-col items-center sm:flex"
          style={{ left: o.left, top: o.top }}
        >
          <div className="h-7 w-px bg-[#C8A45D]/50" />
          <div
            className="h-6 w-6 rounded-full border border-[#F6F0E5]/50"
            style={{ backgroundColor: o.color }}
          />
          <div className="mt-1 h-1.5 w-1.5 rounded-full bg-[#C8A45D]" />
        </div>
      ))}

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* ENCABEZADO (texto animado igual que las demás secciones) */}

        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: EASE }}
          className="mx-auto mb-10 max-w-3xl text-center"
        >
          <motion.div
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          >
            <p className="mb-5 text-lg font-bold uppercase tracking-[0.28em] text-[#C8A45D] sm:text-xl lg:text-2xl">
              ✦ Encuéntranos ✦
            </p>
          </motion.div>

          <h2 className="text-4xl font-medium leading-[0.95] tracking-[-0.05em] text-[#F6F0E5] sm:text-5xl lg:text-6xl">
            Estamos más cerca de{" "}
            <span className="relative inline-block">
              <motion.span
                className="inline-block text-[#C8A45D]"
                animate={{ y: [0, -3, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
              >
                lo que imaginas.
              </motion.span>

              <motion.span
                initial={{ scaleX: 0, opacity: 0 }}
                whileInView={{ scaleX: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.65, duration: 0.8, ease: EASE }}
                className="absolute -bottom-2 left-1/2 h-[3px] w-[78%] -translate-x-1/2 origin-center rounded-full bg-[#C8A45D] shadow-[0_0_12px_rgba(200,164,93,0.55)]"
              />
            </span>
          </h2>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.35, duration: 0.7 }}
            className="mx-auto mt-6 max-w-xl text-sm leading-6 text-[#F6F0E5]/65 sm:text-base"
          >
            Visítanos y descubre personalmente todo lo que hemos preparado para esta Navidad.
          </motion.p>
        </motion.div>

        {/* MAPA (entra una sola vez) */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="relative overflow-hidden rounded-[1.5rem] border border-[#C8A45D]/25 bg-[#081510] p-1 shadow-[0_18px_50px_rgba(0,0,0,0.22)]"
        >
          <div className="relative overflow-hidden rounded-[1.25rem] bg-[#F6F0E5]">
            <div className="relative h-[260px] w-full sm:h-[300px] lg:h-[340px]">
              <iframe
                src={GOOGLE_MAPS_EMBED}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                title="Ubicación en Google Maps"
                className="absolute inset-0 h-full w-full"
              />

              <div className="pointer-events-none absolute right-5 top-5 text-[#C8A45D]">
                <Sparkles size={23} strokeWidth={1.2} aria-hidden="true" />
              </div>

              {/* TARJETA FLOTANTE */}

              <div className="absolute bottom-4 left-4 max-w-[calc(100%-2rem)] sm:bottom-5 sm:left-5 sm:max-w-xs">
                <div className="relative overflow-hidden rounded-[1.2rem] border border-[#C8A45D]/25 bg-[#F6F0E5] p-4 shadow-[0_10px_30px_rgba(0,0,0,0.2)] sm:p-5">
                  <div className="absolute left-0 top-0 h-full w-1 bg-[#7A2631]" />

                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#7A2631] text-[#F6F0E5]">
                      <MapPin size={19} strokeWidth={1.8} aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#7A2631]">
                        Nuestra ubicación
                      </p>
                      <h3 className="mt-0.5 text-xl font-semibold tracking-[-0.03em] text-[#171714]">
                        Arequipa, Perú
                      </h3>
                    </div>
                  </div>

                  <p className="mt-3 text-xs leading-5 text-[#171714]/60">
                    Encuéntranos y vive la experiencia navideña de cerca.
                  </p>

                  <a
                    href={GOOGLE_MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#12352B] px-4 py-2.5 text-xs font-semibold text-[#F6F0E5] transition-colors hover:bg-[#7A2631]"
                  >
                    <Navigation size={15} strokeWidth={2} aria-hidden="true" />
                    Cómo llegar
                    <ExternalLink size={13} strokeWidth={1.8} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* INFO INFERIOR (entra una sola vez) */}

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mt-4 flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left"
        >
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-full border border-[#C8A45D]/40 bg-[#C8A45D]/10 text-[#C8A45D]">
              <MapPin size={15} strokeWidth={1.8} aria-hidden="true" />
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#F6F0E5]/45">
                Ubicación
              </p>
              <p className="text-xs font-medium text-[#F6F0E5]">Arequipa, Perú</p>
            </div>
          </div>

          <a
            href={GOOGLE_MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-xs font-semibold text-[#C8A45D] transition-colors hover:text-[#F6F0E5]"
          >
            Abrir en Google Maps
            <ExternalLink size={14} aria-hidden="true" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}