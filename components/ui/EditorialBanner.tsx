"use client";

import { motion } from "motion/react";
import { ArrowUpRight, Star } from "lucide-react";

const stars = [
  { left: "7%", top: "12%", size: 20 },
  { left: "22%", top: "76%", size: 15 },
  { left: "43%", top: "10%", size: 17 },
  { left: "64%", top: "84%", size: 19 },
  { left: "82%", top: "12%", size: 16 },
  { left: "94%", top: "72%", size: 14 },
];

const lights = [
  { left: "4%", top: "23%", size: 7 },
  { left: "13%", top: "58%", size: 5 },
  { left: "21%", top: "15%", size: 6 },
  { left: "30%", top: "82%", size: 5 },
  { left: "40%", top: "20%", size: 7 },
  { left: "49%", top: "87%", size: 5 },
  { left: "58%", top: "13%", size: 6 },
  { left: "68%", top: "79%", size: 7 },
  { left: "77%", top: "18%", size: 5 },
  { left: "87%", top: "64%", size: 6 },
  { left: "95%", top: "28%", size: 7 },
];

const ornaments = [
  { left: "15%", top: "18%", color: "#7A2631" },
  { left: "88%", top: "45%", color: "#C8A45D" },
  { left: "53%", top: "7%", color: "#F6F0E5" },
];

export default function EditorialBanner() {
  return (
    <section className="relative isolate overflow-hidden bg-[#12352B] px-6 py-8 text-[#F6F0E5] sm:px-8 lg:px-10 lg:py-10">
      {/* FONDO ESTÁTICO */}

      <div className="pointer-events-none absolute -left-40 -top-40 -z-10 h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle,rgba(31,90,71,0.45),transparent_70%)]" />
      <div className="pointer-events-none absolute -bottom-44 -right-40 -z-10 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(10,36,27,0.85),transparent_70%)]" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[500px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(200,164,93,0.10),transparent_70%)]" />
      <div className="pointer-events-none absolute -bottom-32 left-[28%] -z-10 h-[320px] w-[320px] rounded-full bg-[radial-gradient(circle,rgba(122,38,49,0.18),transparent_70%)]" />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.22]"
        style={{
          backgroundImage: "radial-gradient(circle, #C8A45D 1px, transparent 1.5px)",
          backgroundSize: "38px 38px",
        }}
      />

      {stars.map((star, i) => (
        <div
          key={`star-${i}`}
          aria-hidden="true"
          className="pointer-events-none absolute z-0 text-[#C8A45D] opacity-60"
          style={{ left: star.left, top: star.top }}
        >
          <Star size={star.size} strokeWidth={1.3} fill="currentColor" />
        </div>
      ))}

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
            boxShadow: "0 0 18px 5px rgba(200,164,93,0.35)",
          }}
        />
      ))}

      {ornaments.map((o, i) => (
        <div
          key={`ornament-${i}`}
          aria-hidden="true"
          className="pointer-events-none absolute z-0"
          style={{ left: o.left, top: o.top }}
        >
          <div className="mx-auto h-10 w-px bg-[#C8A45D]/35" />
          <div
            className="relative h-5 w-5 rounded-full border border-[#F6F0E5]/30"
            style={{ backgroundColor: o.color, boxShadow: "0 0 18px rgba(200,164,93,0.18)" }}
          >
            <div className="absolute -top-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#C8A45D]" />
          </div>
        </div>
      ))}

      <div className="pointer-events-none absolute -bottom-24 -right-20 h-[280px] w-[280px] rounded-full border border-[#F6F0E5]/[0.08]" />
      <div className="pointer-events-none absolute -right-10 -top-16 h-[190px] w-[190px] rounded-full border border-[#C8A45D]/15" />

      {/* CONTENIDO (texto animado tal cual) */}

      <div className="relative z-10 mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="flex min-h-[300px] flex-col items-center justify-center px-6 py-12 text-center sm:min-h-[320px] sm:px-10"
        >
          <motion.div
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          >
            <p className="mb-5 text-lg font-bold uppercase tracking-[0.28em] text-[#C8A45D] sm:text-xl lg:text-2xl">
              ✦ Para regalar ✦
            </p>
          </motion.div>

          <h2 className="text-4xl font-medium leading-[0.95] tracking-[-0.05em] text-[#F6F0E5] sm:text-5xl lg:text-6xl">
            Hecho para <br />
            <span className="relative inline-block">
              <motion.span
                className="inline-block text-[#C8A45D]"
                animate={{ y: [0, -3, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
              >
                regalar.
              </motion.span>

              <motion.span
                initial={{ scaleX: 0, opacity: 0 }}
                whileInView={{ scaleX: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.65, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="absolute -bottom-2 left-1/2 h-[3px] w-[78%] -translate-x-1/2 origin-center rounded-full bg-[#C8A45D] shadow-[0_0_12px_rgba(200,164,93,0.65)]"
              />
            </span>
          </h2>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.35, duration: 0.7 }}
            className="mx-auto mt-6 max-w-xl text-sm leading-6 text-[#F6F0E5]/75 sm:text-base"
          >
            Porque algunos regalos no se envuelven solamente. Se convierten en recuerdos.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.7 }}
            className="mt-7"
          >
            <motion.a
              href="#productos"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#F6F0E5] px-6 py-3 text-sm font-semibold text-[#12352B] shadow-[0_10px_30px_rgba(0,0,0,0.25)] transition-colors duration-300 hover:bg-white"
            >
              Descubrir regalos
              <ArrowUpRight
                size={16}
                strokeWidth={2}
                className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}