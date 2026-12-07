"use client";

import { motion } from "motion/react";
import { PackageCheck, HeartHandshake, Truck } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: PackageCheck,
    title: "Elige tus favoritos",
    description: "Explora nuestras colecciones y encuentra las piezas que más te gusten.",
  },
  {
    number: "02",
    icon: HeartHandshake,
    title: "Preparamos tu pedido",
    description: "Cuidamos cada detalle para que tu compra llegue lista para disfrutar.",
  },
  {
    number: "03",
    icon: Truck,
    title: "Recibe la magia",
    description: "Tu pedido llega a casa para comenzar a transformar tus espacios.",
  },
];

const stars = [
  { left: "7%", top: "10%", size: 20 },
  { left: "24%", top: "76%", size: 15 },
  { left: "43%", top: "9%", size: 17 },
  { left: "63%", top: "86%", size: 19 },
  { left: "82%", top: "10%", size: 16 },
  { left: "93%", top: "76%", size: 14 },
];

const lights = [
  { left: "4%", top: "20%", size: 7 },
  { left: "12%", top: "58%", size: 5 },
  { left: "20%", top: "12%", size: 6 },
  { left: "29%", top: "82%", size: 5 },
  { left: "39%", top: "20%", size: 7 },
  { left: "48%", top: "88%", size: 5 },
  { left: "57%", top: "11%", size: 6 },
  { left: "67%", top: "79%", size: 7 },
  { left: "76%", top: "18%", size: 5 },
  { left: "86%", top: "65%", size: 6 },
  { left: "94%", top: "28%", size: 7 },
];

const ornaments = [
  { left: "16%", top: "22%", color: "#7A2631" },
  { left: "88%", top: "43%", color: "#C8A45D" },
  { left: "53%", top: "6%", color: "#F6F0E5" },
];

export default function Experience() {
  return (
    <section className="relative isolate overflow-hidden bg-[#12352B] px-6 py-16 text-[#F6F0E5] sm:px-8 sm:py-20 lg:px-10 lg:py-24">
      {/* FONDO ESTÁTICO */}

      <div className="pointer-events-none absolute -left-32 -top-32 -z-10 h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(31,90,71,0.45),transparent_70%)]" />
      <div className="pointer-events-none absolute -bottom-40 -right-32 -z-10 h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle,rgba(8,21,16,0.85),transparent_70%)]" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[450px] w-[650px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(200,164,93,0.10),transparent_70%)]" />
      <div className="pointer-events-none absolute -bottom-32 left-[25%] -z-10 h-[350px] w-[350px] rounded-full bg-[radial-gradient(circle,rgba(122,38,49,0.18),transparent_70%)]" />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.2]"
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
          <svg width={star.size} height={star.size} viewBox="0 0 24 24" fill="currentColor" stroke="none">
            <path d="M12 2l2.9 6.9L22 10l-5.5 4.8L18.2 22 12 18.3 5.8 22l1.7-7.2L2 10l7.1-1.1z" />
          </svg>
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
          className="pointer-events-none absolute z-0 flex flex-col items-center"
          style={{ left: o.left, top: o.top }}
        >
          <div className="h-7 w-px bg-[#C8A45D]/50" />
          <div
            className="h-6 w-6 rounded-full border border-[#F6F0E5]/50 shadow-[0_4px_15px_rgba(0,0,0,0.18)]"
            style={{ backgroundColor: o.color }}
          />
          <div className="mt-1 h-1.5 w-1.5 rounded-full bg-[#C8A45D]" />
        </div>
      ))}

      <div className="pointer-events-none absolute -right-10 -top-10 -z-10 h-28 w-64 rotate-[8deg] rounded-full border-t-[8px] border-[#C8A45D]/20" />

      {/* CONTENIDO (texto animado tal cual) */}

      <div className="relative z-10 mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mb-10 max-w-3xl text-center"
        >
          <motion.div
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          >
            <p className="mb-5 text-lg font-bold uppercase tracking-[0.28em] text-[#C8A45D] sm:text-xl lg:text-2xl">
              ✦ Así funciona ✦
            </p>
          </motion.div>

          <h2 className="text-4xl font-medium leading-[0.95] tracking-[-0.05em] text-[#F6F0E5] sm:text-5xl lg:text-6xl">
            Comprar Navidad debería ser{" "}
            <span className="relative inline-block">
              <motion.span
                className="inline-block text-[#C8A45D]"
                animate={{ y: [0, -3, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
              >
                simple.
              </motion.span>

              <motion.span
                initial={{ scaleX: 0, opacity: 0 }}
                whileInView={{ scaleX: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.65, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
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
            Un proceso sencillo para que solo tengas que preocuparte por disfrutar la Navidad.
          </motion.p>
        </motion.div>

        {/* PASOS: entran una sola vez en cascada */}

        <div className="grid gap-4 md:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ delay: index * 0.12, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -5 }}
                className="group relative overflow-hidden rounded-[1.35rem] border border-[#C8A45D]/25 bg-[#081510] px-6 py-5 shadow-[0_18px_50px_rgba(0,0,0,0.22)] transition-colors duration-300 hover:border-[#C8A45D]/45"
              >
                <span className="absolute right-5 top-5 text-[10px] font-semibold tracking-[0.2em] text-[#F6F0E5]/25">
                  {step.number}
                </span>

                <div className="relative mb-5 flex h-10 w-10 items-center justify-center rounded-full border border-[#C8A45D]/45 bg-[#12352B] text-[#C8A45D]">
                  <Icon size={17} strokeWidth={1.5} aria-hidden="true" />
                </div>

                <h3 className="relative text-xl font-medium leading-tight tracking-[-0.035em] text-[#F6F0E5]">
                  {step.title}
                </h3>

                <p className="relative mt-2 max-w-sm text-sm leading-5 text-[#F6F0E5]/55">
                  {step.description}
                </p>

                <div className="absolute bottom-0 left-6 h-px w-12 origin-left bg-[#C8A45D] shadow-[0_0_8px_rgba(200,164,93,0.45)]" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}