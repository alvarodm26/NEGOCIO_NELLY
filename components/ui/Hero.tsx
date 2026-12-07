"use client";

import { useEffect, useRef } from "react";
import { ArrowDownRight, Sparkles } from "lucide-react";

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);

  // El video solo se carga en escritorio y sin movimiento reducido.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const isDesktop = window.matchMedia("(min-width: 768px)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isDesktop || reducedMotion) return;

    const timer = window.setTimeout(() => {
      video.src = "/images/video11-optimizado.mp4";
      video.load();
      video.play().catch(() => {});
    }, 1400);

    return () => {
      window.clearTimeout(timer);
      video.pause();
    };
  }, []);

  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-[#081510] text-[#F6F0E5]"
    >
      <video
        ref={videoRef}
        poster="/images/hero-poster.webp"
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        tabIndex={-1}
        className="pointer-events-none absolute inset-0 -z-20 hidden h-full w-full object-cover md:block"
      />

      {/* Capas de contraste */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-[#081510]/40 via-[#081510]/55 to-[#081510]/90" />

      {/* Resplandor estático (gradiente, sin blur) */}
      <div className="pointer-events-none absolute -right-32 -top-32 -z-10 h-[400px] w-[400px] rounded-full bg-[radial-gradient(circle,rgba(200,164,93,0.14),transparent_70%)]" />

      <div className="mx-auto flex min-h-screen w-full max-w-7xl items-center justify-center px-6 pb-20 pt-28 text-center sm:px-8 lg:px-10">
        <div className="relative z-10 flex max-w-4xl flex-col items-center">
          <div className="mb-7 flex h-10 w-10 items-center justify-center rounded-full border border-[#C8A45D]/40 bg-[#081510] text-[#C8A45D]">
            <Sparkles size={17} aria-hidden="true" />
          </div>

          <h1
            id="hero-title"
            className="max-w-4xl text-[clamp(2.8rem,5.5vw,5rem)] font-medium leading-[0.95] tracking-[-0.06em]"
          >
            Una Navidad
            <br />
            <span className="text-[#E7D8B8]">para recordar.</span>
          </h1>

          <p className="mt-7 max-w-xl text-sm leading-6 text-[#F6F0E5]/80 sm:text-base sm:leading-7">
            Adornos, personajes y detalles especiales para crear espacios llenos de magia, calidez y ese espíritu que solo aparece una vez al año.
          </p>

          <a
            href="#productos"
            className="group mt-8 inline-flex items-center gap-3 rounded-full bg-[#C8A45D] px-6 py-3.5 text-sm font-semibold text-[#171714] transition-colors duration-200 hover:bg-[#D8B976] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E7D8B8]"
          >
            Explorar colección
            <ArrowDownRight
              size={17}
              className="transition-transform duration-200 group-hover:translate-x-1 group-hover:translate-y-1"
              aria-hidden="true"
            />
          </a>

          <div className="mt-9 flex items-center gap-4 text-[9px] uppercase tracking-[0.25em] text-[#F6F0E5]/50">
            <span className="h-px w-8 bg-[#F6F0E5]/25" />
            Momentos para recordar
            <span className="h-px w-8 bg-[#F6F0E5]/25" />
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 items-center gap-3 text-[9px] uppercase tracking-[0.25em] text-[#F6F0E5]/40 lg:flex"
      >
        <span className="h-7 w-px bg-[#F6F0E5]/25" />
        Descubre
      </div>
    </section>
  );
}