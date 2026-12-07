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

const stars = [
  { left: "7%", top: "10%", size: 18 },
  { left: "24%", top: "80%", size: 14 },
  { left: "43%", top: "8%", size: 16 },
  { left: "63%", top: "88%", size: 17 },
  { left: "82%", top: "10%", size: 15 },
  { left: "93%", top: "76%", size: 13 },
];

const lights = [
  { left: "4%", top: "20%", size: 6 },
  { left: "20%", top: "12%", size: 5 },
  { left: "39%", top: "22%", size: 6 },
  { left: "57%", top: "11%", size: 5 },
  { left: "76%", top: "18%", size: 6 },
  { left: "94%", top: "28%", size: 5 },
];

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
      className="relative isolate overflow-hidden bg-[#F6F0E5] px-6 py-14 text-[#171714] sm:px-8 sm:py-16 lg:px-10 lg:py-20"
    >
      {/* FONDO ESTÁTICO (mismo diseño que las secciones verdes, en crema) */}

      <div className="pointer-events-none absolute -left-24 -top-24 -z-10 h-[340px] w-[340px] rounded-full bg-[radial-gradient(circle,rgba(18,53,43,0.14),transparent_70%)]" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 -z-10 h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,rgba(122,38,49,0.12),transparent_70%)]" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[400px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(200,164,93,0.12),transparent_70%)]" />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.3]"
        style={{
          backgroundImage: "radial-gradient(circle, #C8A45D 1px, transparent 1.5px)",
          backgroundSize: "38px 38px",
        }}
      />

      {stars.map((s, i) => (
        <div
          key={`star-${i}`}
          aria-hidden="true"
          className="pointer-events-none absolute z-0 text-[#C8A45D] opacity-50"
          style={{ left: s.left, top: s.top }}
        >
          <Star size={s.size} strokeWidth={1.3} fill="currentColor" />
        </div>
      ))}

      {lights.map((l, i) => (
        <div
          key={`light-${i}`}
          aria-hidden="true"
          className="pointer-events-none absolute z-0 rounded-full bg-[#C8A45D]"
          style={{
            left: l.left,
            top: l.top,
            width: l.size,
            height: l.size,
            boxShadow: "0 0 14px 4px rgba(200,164,93,0.30)",
          }}
        />
      ))}

      <div className="relative z-10 mx-auto max-w-5xl">
        {/* ENCABEZADO (texto animado igual que EditorialBanner) */}

        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: EASE }}
          className="mx-auto mb-9 max-w-3xl text-center"
        >
          <motion.div
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          >
            <p className="mb-5 text-lg font-bold uppercase tracking-[0.28em] text-[#7A2631] sm:text-xl lg:text-2xl">
              ✦ Experiencias reales ✦
            </p>
          </motion.div>

          <h2 className="text-4xl font-medium leading-[0.95] tracking-[-0.05em] text-[#171714] sm:text-5xl lg:text-6xl">
            La Navidad también se recuerda{" "}
            <span className="relative inline-block">
              <motion.span
                className="inline-block text-[#7A2631]"
                animate={{ y: [0, -3, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
              >
                por los detalles.
              </motion.span>

              <motion.span
                initial={{ scaleX: 0, opacity: 0 }}
                whileInView={{ scaleX: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.65, duration: 0.8, ease: EASE }}
                className="absolute -bottom-2 left-1/2 h-[3px] w-[78%] -translate-x-1/2 origin-center rounded-full bg-[#C8A45D] shadow-[0_0_10px_rgba(200,164,93,0.55)]"
              />
            </span>
          </h2>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.35, duration: 0.7 }}
            className="mx-auto mt-6 max-w-xl text-sm leading-6 text-[#171714]/60 sm:text-base"
          >
            Historias de personas que encontraron ese detalle especial para hacer su Navidad diferente.
          </motion.p>
        </motion.div>

        {/* RESEÑA PRINCIPAL */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="mx-auto max-w-4xl overflow-hidden rounded-[1.5rem] border border-[#12352B]/10 bg-white shadow-[0_18px_50px_rgba(23,23,20,0.08)]"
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

              <span className="absolute bottom-4 left-4 rounded-full bg-[#081510]/90 px-3 py-1.5 text-[11px] text-[#F6F0E5]">
                {review.product}
              </span>
            </div>

            {/* INFORMACIÓN */}

            <div className="relative flex flex-col justify-between p-6 sm:p-7 lg:p-8">
              <Quote
                size={64}
                strokeWidth={0.8}
                aria-hidden="true"
                className="pointer-events-none absolute right-5 top-4 text-[#C8A45D]/20"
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
                    <h3 className="text-sm font-medium text-[#171714]">{review.name}</h3>
                    <p className="mt-0.5 text-xs text-[#171714]/50">{review.location}</p>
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
                    <p className="max-w-xl text-base leading-7 tracking-[-0.01em] text-[#171714] sm:text-lg">
                      “{review.text}”
                    </p>

                    <div className="mt-5 flex flex-col gap-2 border-t border-[#171714]/10 pt-4 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#7A2631]">
                          {review.product}
                        </p>
                        <p className="mt-1 text-xs text-[#171714]/45">{review.date}</p>
                      </div>
                      <span className="w-fit rounded-full border border-[#12352B]/10 bg-[#12352B]/[0.03] px-3 py-1.5 text-[11px] text-[#171714]/55">
                        Compra verificada
                      </span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* CONTROLES */}

              <div className="mt-5 flex items-center justify-between border-t border-[#171714]/10 pt-4">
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
                          index === active ? "w-7 bg-[#C8A45D]" : "w-1.5 bg-[#12352B]/20"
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
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#12352B]/15 text-[#12352B] transition-colors hover:border-[#C8A45D]/60 hover:text-[#7A2631]"
                  >
                    <ArrowLeft size={15} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    aria-label="Siguiente reseña"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#12352B]/15 text-[#12352B] transition-colors hover:border-[#C8A45D]/60 hover:text-[#7A2631]"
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
                  ? "border-[#C8A45D]/60 bg-white shadow-sm"
                  : "border-[#12352B]/10 bg-white/60 hover:border-[#C8A45D]/30"
              }`}
            >
              <div className="flex items-center gap-2.5">
                <div className="h-8 w-8 shrink-0 overflow-hidden rounded-full bg-[#7A2631]">
                  <img src={r.image} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-xs font-medium text-[#171714]">{r.name}</p>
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