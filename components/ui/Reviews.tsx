"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, Quote, Star } from "lucide-react";
import { useEffect, useState } from "react";

const reviews = [
  {
    id: 1,
    name: "María Fernanda",
    location: "Arequipa, Perú",
    image: "/images/reviews/maria.jpg",
    productImage: "/images/adornos2.jpg",
    text: "Los adornos quedaron preciosos. Se nota muchísimo el cuidado en los detalles y la calidad. Mi sala quedó completamente diferente esta Navidad.",
    product: "Decoración navideña",
    date: "Diciembre 2025",
  },
  {
    id: 2,
    name: "Carlos Mendoza",
    location: "Arequipa, Perú",
    image: "/images/reviews/carlos.jpg",
    productImage: "/images/adornos3.jpg",
    text: "Muy buena atención y los productos llegaron en perfecto estado. Los detalles artesanales hacen que todo se vea mucho más especial.",
    product: "Adornos artesanales",
    date: "Diciembre 2025",
  },
  {
    id: 3,
    name: "Lucía Ramírez",
    location: "Lima, Perú",
    image: "/images/reviews/lucia.jpg",
    productImage: "/images/adornos4.jpg",
    text: "Encontré justo lo que buscaba para decorar mi casa. Todo tiene un acabado muy bonito y diferente a lo que normalmente encuentras.",
    product: "Colección Navidad",
    date: "Noviembre 2025",
  },
  {
    id: 4,
    name: "Andrea Salazar",
    location: "Cusco, Perú",
    image: "/images/reviews/andrea.jpg",
    productImage: "/images/adornos2.jpg",
    text: "Los peluches y personajes navideños están hermosos. La presentación también está muy cuidada. Definitivamente volvería a comprar.",
    product: "Peluches navideños",
    date: "Diciembre 2025",
  },
];

const EASE = [0.22, 1, 0.36, 1] as const;

const imageVariants = {
  enter: (d: number) => ({ opacity: 0, x: d * 30 }),
  center: { opacity: 1, x: 0 },
  exit: (d: number) => ({ opacity: 0, x: d * -30 }),
};

const textVariants = {
  enter: (d: number) => ({ opacity: 0, x: d * 24 }),
  center: { opacity: 1, x: 0 },
  exit: (d: number) => ({ opacity: 0, x: d * -24 }),
};

export default function Reviews() {
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(1);

  const goTo = (index: number) => {
    setDirection(index > active ? 1 : -1);
    setActive(index);
  };

  const next = () => {
    setDirection(1);
    setActive((p) => (p + 1) % reviews.length);
  };

  const prev = () => {
    setDirection(-1);
    setActive((p) => (p - 1 + reviews.length) % reviews.length);
  };

  // Avance automático cada 7 s, pausado cuando la pestaña no está visible.
  useEffect(() => {
    const id = setInterval(() => {
      if (document.hidden) return;
      setDirection(1);
      setActive((p) => (p + 1) % reviews.length);
    }, 7000);
    return () => clearInterval(id);
  }, []);

  const review = reviews[active];

  return (
    <section
      id="reseñas"
      className="relative isolate overflow-hidden bg-[#12352B] px-6 py-14 text-[#F6F0E5] sm:px-8 sm:py-16 lg:px-10 lg:py-20"
    >
      {/* Fondo estático: sin blur ni animación */}
      <div className="pointer-events-none absolute -left-24 -top-24 -z-10 h-[320px] w-[320px] rounded-full bg-[radial-gradient(circle,rgba(31,90,71,0.45),transparent_70%)]" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 -z-10 h-[320px] w-[320px] rounded-full bg-[radial-gradient(circle,rgba(8,21,16,0.8),transparent_70%)]" />
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.2]"
        style={{
          backgroundImage: "radial-gradient(circle, #C8A45D 1px, transparent 1.5px)",
          backgroundSize: "38px 38px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-5xl">
        {/* ENCABEZADO: entra una sola vez */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: EASE }}
          className="mx-auto mb-9 max-w-3xl text-center"
        >
          <p className="mb-5 text-lg font-bold uppercase tracking-[0.28em] text-[#C8A45D] sm:text-xl lg:text-2xl">
            ✦ Experiencias reales ✦
          </p>

          <h2 className="text-4xl font-medium leading-[0.95] tracking-[-0.05em] text-[#F6F0E5] sm:text-5xl lg:text-6xl">
            La Navidad también se recuerda{" "}
            <span className="relative inline-block text-[#C8A45D]">
              por los detalles.
              <span className="absolute -bottom-2 left-1/2 h-[3px] w-[78%] -translate-x-1/2 rounded-full bg-[#C8A45D]" />
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-6 text-[#F6F0E5]/65 sm:text-base">
            Historias de personas que encontraron ese detalle especial para hacer su Navidad diferente.
          </p>
        </motion.div>

        {/* RESEÑA PRINCIPAL: entra una sola vez */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="mx-auto max-w-4xl overflow-hidden rounded-[1.5rem] border border-[#C8A45D]/25 bg-[#081510] shadow-[0_18px_50px_rgba(0,0,0,0.22)]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-[40%_60%]">
            {/* IMAGEN */}
            <div className="relative h-[200px] overflow-hidden bg-[#081510] sm:h-[230px] lg:h-auto lg:min-h-[300px]">
              <AnimatePresence initial={false} mode="popLayout" custom={direction}>
                <motion.img
                  key={review.id}
                  custom={direction}
                  src={review.productImage}
                  alt={review.product}
                  loading="lazy"
                  decoding="async"
                  variants={imageVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.4, ease: EASE }}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </AnimatePresence>

              <div className="absolute inset-0 bg-gradient-to-t from-[#081510]/80 via-[#081510]/10 to-transparent" />

              <span className="absolute bottom-4 left-4 rounded-full border border-[#C8A45D]/30 bg-[#081510]/90 px-3 py-1.5 text-[11px] text-[#F6F0E5]">
                {review.product}
              </span>
            </div>

            {/* INFORMACIÓN */}
            <div className="relative flex flex-col justify-between p-6 sm:p-7 lg:p-8">
              <Quote
                size={64}
                strokeWidth={0.8}
                aria-hidden="true"
                className="pointer-events-none absolute right-5 top-4 text-[#C8A45D]/15"
              />

              {/* PERFIL */}
              <div className="relative mb-5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="h-11 w-11 shrink-0 overflow-hidden rounded-full border border-[#C8A45D]/40 bg-[#7A2631]">
                    <img
                      src={review.image}
                      alt={review.name}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-[#F6F0E5]">{review.name}</h3>
                    <p className="mt-0.5 text-xs text-[#F6F0E5]/50">{review.location}</p>
                  </div>
                </div>

                <div className="hidden items-center gap-1 sm:flex" aria-label="5 estrellas">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={14} fill="currentColor" className="text-[#C8A45D]" aria-hidden="true" />
                  ))}
                </div>
              </div>

              {/* TEXTO */}
              <div className="min-h-[170px] flex-1 sm:min-h-[150px]">
                <AnimatePresence mode="wait" initial={false} custom={direction}>
                  <motion.div
                    key={review.id}
                    custom={direction}
                    variants={textVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.3, ease: EASE }}
                  >
                    <p className="max-w-xl text-base leading-7 tracking-[-0.01em] text-[#F6F0E5] sm:text-lg">
                      “{review.text}”
                    </p>

                    <div className="mt-5 flex flex-col gap-2 border-t border-[#F6F0E5]/10 pt-4 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#C8A45D]">
                          {review.product}
                        </p>
                        <p className="mt-1 text-xs text-[#F6F0E5]/45">{review.date}</p>
                      </div>
                      <span className="w-fit rounded-full border border-[#F6F0E5]/15 bg-[#F6F0E5]/5 px-3 py-1.5 text-[11px] text-[#F6F0E5]/60">
                        Compra verificada
                      </span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* CONTROLES */}
              <div className="mt-5 flex items-center justify-between border-t border-[#F6F0E5]/10 pt-4">
                <div className="flex items-center gap-1.5">
                  {reviews.map((r, index) => (
                    <button
                      key={r.id}
                      type="button"
                      aria-label={`Ver reseña ${index + 1}`}
                      onClick={() => goTo(index)}
                      className="p-1"
                    >
                      <span
                        className={`block h-1.5 rounded-full transition-[width,background-color] duration-300 ${
                          index === active ? "w-7 bg-[#C8A45D]" : "w-1.5 bg-[#F6F0E5]/25"
                        }`}
                      />
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={prev}
                    aria-label="Reseña anterior"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F6F0E5]/20 text-[#F6F0E5] transition-colors hover:border-[#C8A45D]/60 hover:text-[#C8A45D]"
                  >
                    <ArrowLeft size={15} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    aria-label="Siguiente reseña"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F6F0E5]/20 text-[#F6F0E5] transition-colors hover:border-[#C8A45D]/60 hover:text-[#C8A45D]"
                  >
                    <ArrowRight size={15} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* MINI RESEÑAS */}
        <div className="mx-auto mt-4 grid max-w-4xl grid-cols-3 gap-3">
          {reviews.slice(0, 3).map((r, index) => (
            <button
              key={r.id}
              type="button"
              onClick={() => goTo(index)}
              aria-pressed={active === index}
              className={`rounded-xl border p-2.5 text-left transition-colors ${
                active === index
                  ? "border-[#C8A45D]/60 bg-[#081510]"
                  : "border-[#F6F0E5]/10 bg-[#081510]/60 hover:border-[#C8A45D]/30"
              }`}
            >
              <div className="flex items-center gap-2.5">
                <div className="h-8 w-8 shrink-0 overflow-hidden rounded-full bg-[#7A2631]">
                  <img src={r.image} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-xs font-medium text-[#F6F0E5]">{r.name}</p>
                  <div className="mt-0.5 flex gap-0.5" aria-hidden="true">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} size={8} fill="currentColor" className="text-[#C8A45D]" />
                    ))}
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}