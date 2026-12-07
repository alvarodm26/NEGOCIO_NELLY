"use client";

import { motion } from "motion/react";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { categories } from "@/data/categories";

const EASE = [0.22, 1, 0.36, 1] as const;

const categoryImages = [
  "/images/reno1_3.jpeg",
  "/images/duende1_4.jpeg",
  "/images/gnomoa1_6.jpeg",
  "/images/tiara1.jpeg",
];

const lights = [
  { left: "3%", top: "18%", size: 10 },
  { left: "11%", top: "62%", size: 7 },
  { left: "20%", top: "10%", size: 9 },
  { left: "29%", top: "84%", size: 8 },
  { left: "39%", top: "22%", size: 11 },
  { left: "48%", top: "88%", size: 8 },
  { left: "57%", top: "12%", size: 10 },
  { left: "67%", top: "80%", size: 11 },
  { left: "76%", top: "17%", size: 8 },
  { left: "86%", top: "65%", size: 10 },
  { left: "94%", top: "27%", size: 11 },
];

const ornaments = [
  { left: "16%", top: "22%", color: "#7A2631", size: 28 },
  { left: "88%", top: "43%", color: "#12352B", size: 32 },
  { left: "53%", top: "6%", color: "#C8A45D", size: 26 },
  { left: "5%", top: "70%", color: "#C8A45D", size: 22 },
];

export default function Categories() {
  return (
    <section
      id="colecciones"
      className="relative isolate overflow-hidden bg-[#F6F0E5] px-6 py-20 text-[#171714] sm:px-8 sm:py-22 lg:px-10 lg:py-24"
    >
      {/* FONDO ESTÁTICO */}

      <div className="pointer-events-none absolute -left-40 -top-40 -z-10 h-[600px] w-[600px] rounded-full bg-[radial-gradient(circle,rgba(18,53,43,0.14),transparent_70%)]" />
      <div className="pointer-events-none absolute -bottom-48 -right-40 -z-10 h-[650px] w-[650px] rounded-full bg-[radial-gradient(circle,rgba(122,38,49,0.13),transparent_70%)]" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[600px] w-[850px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(200,164,93,0.12),transparent_70%)]" />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.3]"
        style={{
          backgroundImage: "radial-gradient(circle, #C8A45D 1.2px, transparent 1.8px)",
          backgroundSize: "36px 36px",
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
            boxShadow: "0 0 18px 5px rgba(200,164,93,0.30)",
          }}
        />
      ))}

      {ornaments.map((o, i) => (
        <div
          key={`ornament-${i}`}
          aria-hidden="true"
          className="pointer-events-none absolute z-0 hidden flex-col items-center lg:flex"
          style={{ left: o.left, top: o.top }}
        >
          <div className="h-10 w-[2px] bg-[#C8A45D]/60" />
          <div className="h-2 w-4 rounded-sm bg-[#C8A45D]" />
          <div
            className="rounded-full border-2 border-[#F6F0E5]"
            style={{
              width: o.size,
              height: o.size,
              backgroundColor: o.color,
              boxShadow: "0 0 20px rgba(200,164,93,0.25)",
            }}
          />
          <div className="mt-1 h-2 w-2 rounded-full bg-[#C8A45D]" />
        </div>
      ))}

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* ENCABEZADO (texto animado igual que las demás secciones) */}

        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: EASE }}
          className="mx-auto mb-12 max-w-3xl text-center"
        >
          <motion.div
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          >
            <p className="mb-5 text-lg font-bold uppercase tracking-[0.28em] text-[#7A2631] sm:text-xl lg:text-2xl">
              ✦ Colecciones ✦
            </p>
          </motion.div>

          <h2 className="text-4xl font-medium leading-[0.95] tracking-[-0.05em] sm:text-5xl lg:text-6xl">
            Encuentra algo{" "}
            <span className="relative inline-block">
              <motion.span
                className="inline-block text-[#7A2631]"
                animate={{ y: [0, -3, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
              >
                especial.
              </motion.span>

              <motion.span
                initial={{ scaleX: 0, opacity: 0 }}
                whileInView={{ scaleX: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.65, duration: 0.8, ease: EASE }}
                className="absolute -bottom-2 left-1/2 h-[3px] w-[78%] -translate-x-1/2 origin-center rounded-full bg-[#C8A45D] shadow-[0_0_10px_rgba(200,164,93,0.4)]"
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
            Una selección pensada para decorar, regalar y crear esos pequeños momentos que hacen diferente la Navidad.
          </motion.p>
        </motion.div>

        {/* TARJETAS: entran en cascada una sola vez */}

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category, index) => (
            <motion.a
              key={category.id}
              href="#productos"
              initial={{ opacity: 0, y: 60, scale: 0.92 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ delay: index * 0.1, duration: 0.7, ease: EASE }}
              whileHover={{ y: -10 }}
              className="group relative overflow-hidden rounded-[2rem] bg-[#12352B] shadow-[0_18px_50px_rgba(18,53,43,0.18)] transition-shadow duration-500 hover:shadow-[0_30px_70px_rgba(18,53,43,0.30)]"
            >
              <div className="relative aspect-[0.82] overflow-hidden">
                <motion.img
                  src={categoryImages[index]}
                  alt={category.name}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover"
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                />

                {/* Degradados estáticos */}

                <div className="absolute inset-0 bg-gradient-to-b from-[#081510]/10 via-transparent to-[#081510]/95" />
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#081510]/90 via-[#081510]/35 to-transparent" />

                <span className="absolute left-6 top-6 text-xs font-semibold tracking-[0.2em] text-[#F6F0E5]/75">
                  0{index + 1}
                </span>

                <div className="absolute right-6 top-6 text-[#E7D8B8]">
                  <Sparkles size={20} aria-hidden="true" />
                </div>

                <div className="absolute inset-x-0 bottom-0 z-10 p-6">
                  <motion.div
                    className="mb-5 flex h-11 w-11 items-center justify-center rounded-full border border-[#E7D8B8]/40 bg-[#081510]/60 text-[#E7D8B8]"
                    whileHover={{ rotate: 45, scale: 1.1, backgroundColor: "#C8A45D", color: "#081510" }}
                    transition={{ type: "spring", stiffness: 300, damping: 18 }}
                  >
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </motion.div>

                  <h3 className="text-2xl font-medium tracking-[-0.04em] text-[#F6F0E5]">
                    {category.name}
                  </h3>

                  <p className="mt-2 max-w-[220px] text-sm leading-5 text-[#F6F0E5]/75">
                    {category.description}
                  </p>
                </div>

                {/* Línea dorada inferior: entra una sola vez */}

                <motion.div
                  className="absolute bottom-0 left-0 h-[3px] w-full origin-left bg-[#C8A45D] shadow-[0_0_15px_3px_rgba(200,164,93,0.5)]"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + index * 0.15, duration: 0.9, ease: EASE }}
                />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}