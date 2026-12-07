"use client";

import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, MessageCircle, Sparkles } from "lucide-react";

const WHATSAPP_URL =
  "https://wa.me/51958032002?text=" +
  encodeURIComponent(
    "🎄 Hola, quisiera conocer más detalles sobre sus productos y la colección de Navidad."
  );

// Segundos del video que se reproducen una sola vez.
const CLIP_SECONDS = 2.5;

const entrance = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
};

export default function FinalCTA() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Con movimiento reducido no se carga el video.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const onTimeUpdate = () => {
      if (video.currentTime >= CLIP_SECONDS) video.pause();
    };
    video.addEventListener("timeupdate", onTimeUpdate);

    // Descarga y reproduce solo cuando la sección aparece en pantalla.
    let started = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || started) return;
        started = true;
        observer.disconnect();
        video.src = "/images/video10.mp4";
        video.load();
        video.play().catch(() => {});
      },
      { threshold: 0.2 }
    );
    observer.observe(video);

    return () => {
      observer.disconnect();
      video.removeEventListener("timeupdate", onTimeUpdate);
      video.pause();
    };
  }, []);

  return (
    <section
      id="contacto"
      className="relative isolate overflow-hidden bg-[#12352B] px-6 pb-5 pt-2 sm:px-8 lg:px-10"
    >
      {/* VIDEO DE FONDO: se carga al entrar en pantalla y se reproduce una vez */}
      <video
        ref={videoRef}
        muted
        playsInline
        preload="none"
        aria-hidden="true"
        tabIndex={-1}
        className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover brightness-[1.08] saturate-[1.08]"
      />

      {/* Capas de contraste (estáticas) */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-white/[0.04]" />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-white/[0.02] via-transparent to-[#081510]/15" />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,transparent_45%,rgba(8,21,16,0.12)_100%)]" />

      {/* Resplandor dorado estático */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[280px] w-[280px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(200,164,93,0.12),transparent_70%)]" />

      <div className="relative mx-auto flex min-h-[250px] max-w-7xl items-center justify-center px-6 py-8 text-center sm:min-h-[270px] sm:px-10 sm:py-10 lg:min-h-[285px] lg:py-11">
        {/* Decoraciones estáticas */}
        <div aria-hidden="true" className="pointer-events-none absolute right-[8%] top-[12%] text-[#C8A45D] opacity-70">
          <Sparkles size={22} />
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute bottom-[15%] left-[10%] text-[#7A2631]/70">
          <Sparkles size={14} />
        </div>

        <div className="relative z-10">
          <motion.div
            {...entrance}
            className="mx-auto mb-5 flex h-9 w-9 items-center justify-center rounded-full border border-[#12352B]/25 bg-white/80 text-[#C8A45D]"
          >
            <Sparkles size={15} aria-hidden="true" />
          </motion.div>

          <motion.p
            {...entrance}
            className="mb-5 text-lg font-bold uppercase tracking-[0.28em] text-[#12352B] sm:text-xl lg:text-2xl"
          >
            ✦ Esta Navidad ✦
          </motion.p>

          <motion.h2
            {...entrance}
            className="mx-auto max-w-2xl text-4xl font-medium leading-[0.95] tracking-[-0.05em] text-[#12352B] sm:text-5xl lg:text-6xl"
          >
            Haz que tu espacio
            <br />
            <span className="relative inline-block text-[#7A2631]">
              se sienta especial.
              <motion.span
                initial={{ scaleX: 0, opacity: 0 }}
                whileInView={{ scaleX: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="absolute -bottom-2 left-1/2 h-[3px] w-[78%] -translate-x-1/2 origin-center rounded-full bg-[#C8A45D]"
              />
            </span>
          </motion.h2>

          <motion.p
            {...entrance}
            className="mx-auto mt-6 max-w-lg text-sm font-medium leading-6 text-[#12352B]/80 sm:text-base"
          >
            ¿Tienes alguna duda o buscas algo especial?
            <br className="hidden sm:block" />
            Chatea con nosotros y te ayudamos con todos los detalles.
          </motion.p>

          <motion.a
            {...entrance}
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-7 inline-flex items-center gap-2.5 rounded-full bg-[#12352B] px-6 py-3 text-sm font-semibold text-[#F6F0E5] shadow-[0_12px_35px_rgba(18,53,43,0.25)] transition-colors duration-200 hover:bg-[#1F5A47]"
          >
            <MessageCircle size={16} aria-hidden="true" />
            Chatea con nosotros
            <ArrowUpRight
              size={16}
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </motion.a>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="mt-4 text-[10px] font-medium text-[#12352B]/65 sm:text-xs"
          >
            Te ayudamos a encontrar el detalle perfecto para esta Navidad.
          </motion.p>
        </div>
      </div>
    </section>
  );
}