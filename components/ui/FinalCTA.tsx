"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight, MessageCircle, Sparkles } from "lucide-react";

const WHATSAPP_URL =
  "https://wa.me/51958032002?text=" +
  encodeURIComponent(
    "🎄 Hola, quisiera conocer más detalles sobre sus productos y la colección de Navidad."
  );

// Segundos del video que se muestran antes de detenerse.
const CLIP_SECONDS = 2.5;

export default function FinalCTA() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // En celular y con movimiento reducido no se descarga el video:
    // se muestra solo el poster.
    const isDesktop = window.matchMedia("(min-width: 768px)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isDesktop || reducedMotion) return;

    let started = false;

    // timeupdate se dispara unas 4 veces por segundo, muy poco costo.
    const onTimeUpdate = () => {
      if (video.currentTime >= CLIP_SECONDS) video.pause();
    };

    // Solo descarga y reproduce cuando la sección aparece en pantalla.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          started = true;
          video.src = "/images/video10-optimizado.mp4";
          video.load();
          video.play().catch(() => {});
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    video.addEventListener("timeupdate", onTimeUpdate);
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
      className="relative isolate overflow-hidden px-6 pb-5 pt-2 sm:px-8 lg:px-10"
    >
      {/* Video de fondo: sin src al inicio, así no se descarga en celular */}
      <video
        ref={videoRef}
        poster="/images/fondo4.jpg"
        muted
        playsInline
        preload="none"
        aria-hidden="true"
        tabIndex={-1}
        className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover"
      />

      {/* Capa suave para contraste */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-white/[0.06]" />

      <div className="relative mx-auto flex min-h-[250px] max-w-7xl items-center justify-center px-6 py-8 text-center sm:min-h-[270px] sm:px-10 sm:py-10 lg:min-h-[285px] lg:py-11">
        {/* Decoraciones estáticas */}
        <div aria-hidden="true" className="pointer-events-none absolute right-[8%] top-[12%] text-[#C8A45D]">
          <Sparkles size={22} />
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute bottom-[15%] left-[10%] text-[#7A2631]/70">
          <Sparkles size={14} />
        </div>

        <div className="relative z-10">
          <div className="mx-auto mb-5 flex h-9 w-9 items-center justify-center rounded-full border border-[#12352B]/25 bg-white/80 text-[#C8A45D]">
            <Sparkles size={15} aria-hidden="true" />
          </div>

          <p className="mb-5 text-lg font-bold uppercase tracking-[0.28em] text-[#12352B] sm:text-xl lg:text-2xl">
            ✦ Esta Navidad ✦
          </p>

          <h2 className="mx-auto max-w-2xl text-4xl font-medium leading-[0.95] tracking-[-0.05em] text-[#12352B] sm:text-5xl lg:text-6xl">
            Haz que tu espacio
            <br />
            <span className="relative inline-block text-[#7A2631]">
              se sienta especial.
              <span className="absolute -bottom-2 left-1/2 h-[3px] w-[78%] -translate-x-1/2 rounded-full bg-[#C8A45D]" />
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-lg text-sm font-medium leading-6 text-[#12352B]/80 sm:text-base">
            ¿Tienes alguna duda o buscas algo especial?
            <br className="hidden sm:block" />
            Chatea con nosotros y te ayudamos con todos los detalles.
          </p>

          <a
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
          </a>

          <p className="mt-4 text-[10px] font-medium text-[#12352B]/65 sm:text-xs">
            Te ayudamos a encontrar el detalle perfecto para esta Navidad.
          </p>
        </div>
      </div>
    </section>
  );
}