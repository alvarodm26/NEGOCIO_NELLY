"use client";

import { useMemo, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  Check,
  Heart,
  LoaderCircle,
  Mail,
  MessageSquare,
  Minus,
  Phone,
  Plus,
  Search,
  ShoppingBag,
  Star,
  Trash2,
  User,
  X,
  type LucideIcon,
} from "lucide-react";

import Navbar from "@/components/ui/Navbar";
import { products, type Product } from "@/data/products";

type Selected = { id: string; quantity: number };
type FormState = { name: string; email: string; phone: string; message: string };

const FORMSPREE_ENDPOINT = "https://formspree.io/f/mnpnavpa";
const EASE = [0.22, 1, 0.36, 1] as const;
const EMPTY_FORM: FormState = { name: "", email: "", phone: "", message: "" };

const inputClass =
  "w-full rounded-xl border border-[#12352B]/10 bg-[#F8F3E8] py-3 pl-11 pr-4 text-sm text-[#171714] outline-none transition placeholder:text-[#171714]/25 focus:border-[#12352B]/30 focus:ring-2 focus:ring-[#12352B]/5 disabled:opacity-60";

const FIELDS: {
  name: keyof FormState;
  label: string;
  placeholder: string;
  icon: LucideIcon;
  type?: string;
  autoComplete?: string;
  multiline?: boolean;
}[] = [
  { name: "name", label: "Nombre completo", placeholder: "Tu nombre", icon: User, autoComplete: "name" },
  { name: "email", label: "Correo electrónico", placeholder: "tu@email.com", icon: Mail, type: "email", autoComplete: "email" },
  { name: "phone", label: "Número / WhatsApp", placeholder: "Tu número de contacto", icon: Phone, type: "tel", autoComplete: "tel" },
  { name: "message", label: "Mensaje adicional (opcional)", placeholder: "¿Quieres dejarnos alguna indicación?", icon: MessageSquare, multiline: true },
];

const LIGHTS = [
  { left: "4%", top: "20%", size: 7 },
  { left: "22%", top: "70%", size: 5 },
  { left: "41%", top: "14%", size: 6 },
  { left: "62%", top: "84%", size: 5 },
  { left: "80%", top: "24%", size: 7 },
  { left: "94%", top: "62%", size: 5 },
];

/* FONDO ESTÁTICO (mismo diseño de las secciones, sin animaciones) */

function StaticBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute -left-40 -top-40 h-[600px] w-[600px] rounded-full bg-[radial-gradient(circle,rgba(18,53,43,0.14),transparent_70%)]" />
      <div className="absolute -bottom-48 -right-40 h-[650px] w-[650px] rounded-full bg-[radial-gradient(circle,rgba(122,38,49,0.13),transparent_70%)]" />
      <div className="absolute left-1/2 top-1/3 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(200,164,93,0.12),transparent_70%)]" />
      <div
        className="absolute inset-0 opacity-[0.3]"
        style={{
          backgroundImage: "radial-gradient(circle, #C8A45D 1.2px, transparent 1.8px)",
          backgroundSize: "36px 36px",
        }}
      />
      {LIGHTS.map((light, i) => (
        <div
          key={i}
          className="absolute rounded-full bg-[#C8A45D]"
          style={{
            left: light.left,
            top: light.top,
            width: light.size,
            height: light.size,
            boxShadow: "0 0 14px 4px rgba(200,164,93,0.30)",
          }}
        />
      ))}
      <Star className="absolute left-[7%] top-[10%] text-[#C8A45D] opacity-50" size={22} fill="currentColor" strokeWidth={1.3} />
      <Star className="absolute left-[82%] top-[12%] text-[#C8A45D] opacity-50" size={18} fill="currentColor" strokeWidth={1.3} />
      <Star className="absolute left-[43%] top-[78%] text-[#C8A45D] opacity-50" size={16} fill="currentColor" strokeWidth={1.3} />
    </div>
  );
}

/* TARJETA DE PRODUCTO */

function ProductCard({
  product,
  index,
  selected,
  onAdd,
}: {
  product: Product;
  index: number;
  selected: boolean;
  onAdd: () => void;
}) {
  const image = product.images?.[0] ?? product.image;

  return (
    <motion.article
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ delay: index * 0.05, duration: 0.65, ease: EASE }}
      whileHover={{ y: -5 }}
      className="group"
    >
      <div className="relative aspect-[0.88] overflow-hidden rounded-[1.7rem] bg-[#E7D8B8]/30 shadow-[0_15px_45px_rgba(18,53,43,0.08)]">
        <img
          src={image}
          alt={product.name}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
        />

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#081510]/55 via-transparent to-transparent" />

        <span className="absolute left-4 top-4 rounded-full bg-[#F6F0E5]/95 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.15em] text-[#12352B]">
          {product.category}
        </span>

        <button
          type="button"
          aria-label={`Añadir ${product.name} a favoritos`}
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-[#F6F0E5]/95 text-[#171714] transition-colors hover:text-[#7A2631]"
        >
          <Heart size={15} strokeWidth={1.7} aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={onAdd}
          className={`absolute bottom-4 left-4 right-4 z-10 flex items-center justify-center gap-2 rounded-full py-3 text-xs font-medium shadow-xl transition-all duration-300 lg:translate-y-2 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100 ${
            selected ? "bg-[#C8A45D] text-[#171714]" : "bg-[#12352B] text-[#F6F0E5]"
          }`}
        >
          {selected ? <Plus size={14} aria-hidden="true" /> : <ShoppingBag size={14} aria-hidden="true" />}
          {selected ? "Añadir otro" : "Añadir"}
        </button>

        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 + index * 0.08, duration: 0.9, ease: EASE }}
          className="absolute bottom-0 left-0 h-[3px] w-full origin-left bg-[#C8A45D]"
        />
      </div>

      <div className="mt-4 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h2 className="truncate text-[15px] font-medium tracking-[-0.025em]">{product.name}</h2>
          <p className="mt-1 line-clamp-2 max-w-[210px] text-xs leading-5 text-[#171714]/45">
            {product.description}
          </p>
        </div>
        <span className="shrink-0 text-sm font-semibold text-[#7A2631]">S/ {product.price}</span>
      </div>
    </motion.article>
  );
}

/* PÁGINA */

export default function CatalogoPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Todos");
  const [selected, setSelected] = useState<Selected[]>([]);
  const [selectionOpen, setSelectionOpen] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [submittedTotal, setSubmittedTotal] = useState(0);
  const [form, setForm] = useState<FormState>(EMPTY_FORM);

  const categories = useMemo(
    () => ["Todos", ...Array.from(new Set(products.map((p) => p.category)))],
    []
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter(
      (p) =>
        (category === "Todos" || p.category === category) &&
        (!q || [p.name, p.category, p.description].some((t) => t.toLowerCase().includes(q)))
    );
  }, [category, search]);

  const lines = useMemo(
    () =>
      selected
        .map((item) => ({ ...item, product: products.find((p) => p.id === item.id) }))
        .filter((l): l is Selected & { product: Product } => Boolean(l.product)),
    [selected]
  );

  const count = lines.reduce((t, l) => t + l.quantity, 0);
  const total = lines.reduce((t, l) => t + l.product.price * l.quantity, 0);

  const isSelected = (id: string) => selected.some((i) => i.id === id);

  const addProduct = (id: string) =>
    setSelected((cur) =>
      cur.some((i) => i.id === id)
        ? cur.map((i) => (i.id === id ? { ...i, quantity: i.quantity + 1 } : i))
        : [...cur, { id, quantity: 1 }]
    );

  const changeQuantity = (id: string, delta: number) =>
    setSelected((cur) =>
      cur
        .map((i) => (i.id === id ? { ...i, quantity: i.quantity + delta } : i))
        .filter((i) => i.quantity > 0)
    );

  const removeProduct = (id: string) =>
    setSelected((cur) => cur.filter((i) => i.id !== id));

  const updateField = (field: keyof FormState, value: string) =>
    setForm((cur) => ({ ...cur, [field]: value }));

  const openForm = () => {
    if (!lines.length) return;
    setError("");
    setSent(false);
    setFormOpen(true);
  };

  const closeForm = () => {
    if (sending) return;
    setFormOpen(false);
    setError("");
  };

  const closeSuccess = () => {
    setSent(false);
    setFormOpen(false);
    setSelectionOpen(false);
  };

  const buildProductsMessage = () =>
    lines
      .map(({ product, quantity }, index) =>
        [
          `${index + 1}. ${product.name}`,
          `   Categoría: ${product.category}`,
          `   Cantidad: ${quantity}`,
          `   Precio unitario: S/ ${product.price}`,
          `   Subtotal: S/ ${product.price * quantity}`,
        ].join("\n")
      )
      .join("\n\n");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    const validation = !form.name.trim()
      ? "Por favor, ingresa tu nombre."
      : !form.email.trim()
        ? "Por favor, ingresa tu correo electrónico."
        : !form.phone.trim()
          ? "Por favor, ingresa tu número de contacto."
          : !lines.length
            ? "No hay productos seleccionados."
            : "";

    if (validation) {
      setError(validation);
      return;
    }

    setSending(true);

    try {
      const data = new FormData();
      data.append("_subject", `Nueva solicitud de productos — ${form.name}`);
      data.append("_replyto", form.email.trim());
      data.append("Nombre", form.name.trim());
      data.append("Correo electrónico", form.email.trim());
      data.append("Teléfono / WhatsApp", form.phone.trim());
      data.append("Productos seleccionados", buildProductsMessage());
      data.append("Total referencial", `S/ ${total}`);
      data.append("Cantidad total de productos", String(count));
      data.append("Mensaje adicional", form.message.trim() || "Sin mensaje adicional.");

      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });

      if (!response.ok) throw new Error("No se pudo enviar la solicitud.");

      setSubmittedTotal(total);
      setSent(true);
      setSelected([]);
      setForm(EMPTY_FORM);
    } catch {
      setError("No pudimos enviar tu solicitud. Inténtalo nuevamente.");
    } finally {
      setSending(false);
    }
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#F6F0E5] text-[#171714]">
      <StaticBackground />

      <Navbar />

      {/* CABECERA */}

      <section className="relative z-10 px-6 pb-12 pt-32 sm:px-8 lg:px-10 lg:pb-14">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.9, ease: EASE }}
            className="flex flex-col items-center gap-10 text-center lg:flex-row lg:items-center lg:justify-between lg:gap-14 lg:text-left"
          >
            <div className="w-full max-w-2xl lg:flex-1">
              <motion.p
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="mb-4 text-lg font-bold uppercase tracking-[0.28em] text-[#7A2631] sm:text-xl"
              >
                ✦ Navidad ✦
              </motion.p>

              <h1 className="text-4xl font-medium leading-[0.95] tracking-[-0.05em] text-[#12352B] sm:text-5xl lg:text-6xl">
                Todos nuestros{" "}
                <span className="relative inline-block">
                  <motion.span
                    className="inline-block text-[#7A2631]"
                    animate={{ y: [0, -3, 0] }}
                    transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                  >
                    productos.
                  </motion.span>
                  <motion.span
                    initial={{ scaleX: 0, opacity: 0 }}
                    animate={{ scaleX: 1, opacity: 1 }}
                    transition={{ delay: 0.7, duration: 0.8, ease: EASE }}
                    className="absolute -bottom-2 left-1/2 h-[3px] w-[78%] origin-center -translate-x-1/2 rounded-full bg-[#C8A45D] shadow-[0_0_10px_rgba(200,164,93,0.4)]"
                  />
                </span>
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.7 }}
                className="mx-auto mt-6 max-w-xl text-sm leading-6 text-[#171714]/60 sm:text-base lg:mx-0"
              >
                Encuentra adornos, personajes, peluches y detalles para hacer especial tu Navidad.
              </motion.p>
            </div>

            {/* BUSCADOR */}

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.25, duration: 0.7 }}
              className="w-full lg:max-w-md lg:shrink-0"
            >
              <div className="flex h-[4.25rem] w-full items-center gap-3 rounded-[1.4rem] border border-[#12352B]/10 bg-[#F8F3E8] px-3 shadow-[0_14px_45px_rgba(18,53,43,0.08)] transition-colors focus-within:border-[#12352B]/25">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#12352B]/5 text-[#12352B]/70">
                  <Search size={19} strokeWidth={1.8} aria-hidden="true" />
                </div>

                <div className="flex min-w-0 flex-1 flex-col justify-center text-left">
                  <label htmlFor="buscador" className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#7A2631]">
                    Buscar
                  </label>
                  <input
                    id="buscador"
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Nombre, categoría o detalle..."
                    className="w-full bg-transparent text-[15px] text-[#171714] outline-none placeholder:text-[#171714]/30"
                  />
                </div>

                {search && (
                  <button
                    type="button"
                    onClick={() => setSearch("")}
                    aria-label="Limpiar búsqueda"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#171714]/35 transition-colors hover:text-[#7A2631]"
                  >
                    <X size={15} aria-hidden="true" />
                  </button>
                )}

                <span className="hidden shrink-0 rounded-full bg-[#12352B] px-3 py-1.5 text-[10px] font-semibold text-[#F6F0E5] sm:block">
                  {filtered.length}
                </span>
              </div>

              <p className="mt-3 text-[11px] text-[#171714]/40 lg:text-right">
                Mostrando {filtered.length} de {products.length} productos
                {category !== "Todos" && ` · ${category}`}
              </p>
            </motion.div>
          </motion.div>

          {/* FILTROS */}

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.6 }}
            className="mt-10 flex gap-2 overflow-x-auto pb-1"
          >
            {categories.map((item) => {
              const active = category === item;
              return (
                <motion.button
                  key={item}
                  type="button"
                  onClick={() => setCategory(item)}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  className={`shrink-0 rounded-full px-4 py-2.5 text-xs font-medium transition-colors duration-300 ${
                    active
                      ? "bg-[#12352B] text-[#F6F0E5] shadow-[0_8px_20px_rgba(18,53,43,0.15)]"
                      : "bg-[#12352B]/5 text-[#12352B]/55 hover:bg-[#12352B]/10 hover:text-[#12352B]"
                  }`}
                >
                  {item}
                </motion.button>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* PRODUCTOS */}

      <section className="relative z-10 px-6 pb-32 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-7xl">
          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
              {filtered.map((product, index) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  index={index}
                  selected={isSelected(product.id)}
                  onAdd={() => {
                    addProduct(product.id);
                    setSelectionOpen(true);
                  }}
                />
              ))}
            </div>
          ) : (
            <div className="flex min-h-[320px] flex-col items-center justify-center rounded-[2rem] border border-[#12352B]/10 bg-[#F8F3E8] text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#12352B]/5 text-[#12352B]/35">
                <Search size={22} aria-hidden="true" />
              </div>
              <h2 className="mt-5 text-lg font-medium text-[#12352B]">No encontramos productos</h2>
              <p className="mt-2 text-sm text-[#171714]/40">Prueba con otra búsqueda o categoría.</p>
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setCategory("Todos");
                }}
                className="mt-6 rounded-full bg-[#12352B] px-5 py-2.5 text-xs font-medium text-[#F6F0E5]"
              >
                Ver todos
              </button>
            </div>
          )}
        </div>
      </section>

      {/* BARRA FLOTANTE */}

      <AnimatePresence>
        {count > 0 && !selectionOpen && !formOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            transition={{ duration: 0.25, ease: EASE }}
            className="fixed bottom-5 left-1/2 z-50 w-[calc(100%-2rem)] max-w-xl -translate-x-1/2"
          >
            <div className="flex items-center justify-between gap-4 rounded-[1.25rem] bg-[#12352B] px-4 py-3 text-[#F6F0E5] shadow-[0_20px_60px_rgba(8,21,16,0.35)] sm:px-5">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#C8A45D] text-[#171714]">
                  <ShoppingBag size={16} aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold">Mi selección</p>
                  <p className="text-[11px] text-[#F6F0E5]/50">
                    {count} {count === 1 ? "producto" : "productos"} · S/ {total}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectionOpen(true)}
                className="shrink-0 rounded-full bg-[#F6F0E5] px-4 py-2.5 text-xs font-semibold text-[#12352B] transition-colors hover:bg-[#C8A45D]"
              >
                Ver selección
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* PANEL DE SELECCIÓN */}

      <AnimatePresence>
        {selectionOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setSelectionOpen(false)}
              className="fixed inset-0 z-[60] bg-[#081510]/55"
            />

            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.35, ease: EASE }}
              className="fixed right-0 top-0 z-[70] flex h-full w-full max-w-md flex-col bg-[#F6F0E5] shadow-[-20px_0_60px_rgba(8,21,16,0.2)]"
            >
              <div className="flex items-center justify-between border-b border-[#12352B]/10 px-6 py-5">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#7A2631]">
                    Tu selección
                  </p>
                  <h2 className="mt-1 text-xl font-medium tracking-[-0.04em] text-[#12352B]">
                    Productos elegidos
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectionOpen(false)}
                  aria-label="Cerrar selección"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#12352B]/10 text-[#12352B] transition-colors hover:bg-[#12352B]/5"
                >
                  <X size={18} aria-hidden="true" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-6 py-6">
                {lines.length > 0 ? (
                  <div className="space-y-4">
                    {lines.map(({ product, quantity }) => (
                      <div key={product.id} className="flex gap-4 rounded-2xl border border-[#12352B]/10 bg-[#F8F3E8] p-3">
                        <img
                          src={product.images?.[0] ?? product.image}
                          alt={product.name}
                          loading="lazy"
                          decoding="async"
                          className="h-20 w-20 shrink-0 rounded-xl object-cover"
                        />

                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <h3 className="truncate text-sm font-medium">{product.name}</h3>
                              <p className="mt-0.5 text-[10px] uppercase tracking-[0.12em] text-[#7A2631]">
                                {product.category}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeProduct(product.id)}
                              aria-label={`Eliminar ${product.name}`}
                              className="text-[#171714]/25 transition-colors hover:text-[#7A2631]"
                            >
                              <Trash2 size={15} aria-hidden="true" />
                            </button>
                          </div>

                          <div className="mt-3 flex items-center justify-between">
                            <div className="flex items-center gap-1 rounded-full border border-[#12352B]/10 bg-[#F6F0E5] p-1">
                              <button
                                type="button"
                                onClick={() => changeQuantity(product.id, -1)}
                                aria-label={`Disminuir cantidad de ${product.name}`}
                                className="flex h-6 w-6 items-center justify-center rounded-full text-[#12352B]/60 hover:bg-[#12352B]/5"
                              >
                                <Minus size={12} aria-hidden="true" />
                              </button>
                              <span className="w-5 text-center text-xs font-medium">{quantity}</span>
                              <button
                                type="button"
                                onClick={() => changeQuantity(product.id, 1)}
                                aria-label={`Aumentar cantidad de ${product.name}`}
                                className="flex h-6 w-6 items-center justify-center rounded-full text-[#12352B]/60 hover:bg-[#12352B]/5"
                              >
                                <Plus size={12} aria-hidden="true" />
                              </button>
                            </div>
                            <span className="text-sm font-semibold text-[#7A2631]">
                              S/ {product.price * quantity}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="flex h-full min-h-[350px] flex-col items-center justify-center text-center">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#12352B]/5 text-[#12352B]/40">
                      <ShoppingBag size={22} aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 text-lg font-medium">Tu selección está vacía</h3>
                    <p className="mt-2 max-w-xs text-sm leading-5 text-[#171714]/40">
                      Explora el catálogo y añade los productos que te interesen.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSelectionOpen(false)}
                      className="mt-6 rounded-full bg-[#12352B] px-5 py-3 text-xs font-medium text-[#F6F0E5]"
                    >
                      Explorar productos
                    </button>
                  </div>
                )}
              </div>

              {lines.length > 0 && (
                <div className="border-t border-[#12352B]/10 bg-[#F8F3E8] px-6 py-5">
                  <div className="mb-4 flex items-end justify-between">
                    <div>
                      <p className="text-xs text-[#171714]/40">Total referencial</p>
                      <p className="mt-1 text-2xl font-medium tracking-[-0.04em] text-[#12352B]">S/ {total}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelected([])}
                      className="text-xs text-[#171714]/35 transition-colors hover:text-[#7A2631]"
                    >
                      Vaciar selección
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={openForm}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-[#7A2631] px-6 py-3.5 text-sm font-medium text-[#F6F0E5] shadow-[0_10px_30px_rgba(122,38,49,0.18)] transition hover:opacity-90"
                  >
                    Solicitar productos <ArrowRight size={16} aria-hidden="true" />
                  </button>
                </div>
              )}
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* MODAL DE FORMULARIO */}

      <AnimatePresence>
        {formOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#081510]/70 p-4"
          >
            <motion.div
              initial={{ opacity: 0, y: 25, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 15, scale: 0.98 }}
              transition={{ duration: 0.3, ease: EASE }}
              className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-[2rem] bg-[#F6F0E5] shadow-[0_30px_80px_rgba(0,0,0,0.3)]"
            >
              {sent ? (
                <div className="flex min-h-[480px] flex-col items-center justify-center px-8 py-12 text-center">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#12352B] text-[#C8A45D]">
                    <Check size={36} strokeWidth={2} aria-hidden="true" />
                  </div>
                  <p className="mt-7 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#7A2631]">
                    Solicitud enviada
                  </p>
                  <h2 className="mt-3 max-w-md text-3xl font-medium leading-tight tracking-[-0.05em] text-[#12352B]">
                    ¡Recibimos tu solicitud!
                  </h2>
                  <p className="mt-4 max-w-md text-sm leading-6 text-[#171714]/50">
                    Hemos recibido correctamente tu selección de productos y tus datos de contacto.
                  </p>
                  <div className="mt-8 rounded-2xl border border-[#12352B]/10 bg-[#F8F3E8] px-6 py-4">
                    <p className="text-xs text-[#171714]/40">Total de tu solicitud</p>
                    <p className="mt-1 text-xl font-semibold text-[#7A2631]">S/ {submittedTotal}</p>
                  </div>
                  <button
                    type="button"
                    onClick={closeSuccess}
                    className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#12352B] px-6 py-3.5 text-sm font-medium text-[#F6F0E5]"
                  >
                    Volver al catálogo <ArrowRight size={16} aria-hidden="true" />
                  </button>
                </div>
              ) : (
                <>
                  <div className="flex items-start justify-between border-b border-[#12352B]/10 px-6 py-5 sm:px-8">
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#7A2631]">Solicitud</p>
                      <h2 className="mt-1 text-xl font-medium tracking-[-0.04em] text-[#12352B]">Completa tus datos</h2>
                      <p className="mt-1 text-xs text-[#171714]/40">Te contactaremos para confirmar tu solicitud.</p>
                    </div>
                    <button
                      type="button"
                      onClick={closeForm}
                      disabled={sending}
                      aria-label="Cerrar formulario"
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#12352B]/10 text-[#12352B] transition-colors hover:bg-[#12352B]/5 disabled:opacity-40"
                    >
                      <X size={18} aria-hidden="true" />
                    </button>
                  </div>

                  <form onSubmit={handleSubmit} className="overflow-y-auto">
                    <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[1fr_0.85fr]">
                      <div className="space-y-4">
                        {FIELDS.map(({ name, label, placeholder, icon: Icon, type = "text", autoComplete, multiline }) => (
                          <div key={name}>
                            <label htmlFor={`f-${name}`} className="mb-2 block text-xs font-medium text-[#12352B]">
                              {label}
                            </label>
                            <div className="relative">
                              <Icon
                                size={16}
                                aria-hidden="true"
                                className={`pointer-events-none absolute left-4 z-10 text-[#12352B]/35 ${
                                  multiline ? "top-4" : "top-1/2 -translate-y-1/2"
                                }`}
                              />
                              {multiline ? (
                                <textarea
                                  id={`f-${name}`}
                                  name={name}
                                  rows={4}
                                  value={form[name]}
                                  onChange={(e) => updateField(name, e.target.value)}
                                  placeholder={placeholder}
                                  disabled={sending}
                                  className={`${inputClass} resize-none`}
                                />
                              ) : (
                                <input
                                  id={`f-${name}`}
                                  name={name}
                                  type={type}
                                  autoComplete={autoComplete}
                                  value={form[name]}
                                  onChange={(e) => updateField(name, e.target.value)}
                                  placeholder={placeholder}
                                  disabled={sending}
                                  className={`${inputClass} h-12`}
                                />
                              )}
                            </div>
                          </div>
                        ))}

                        {error && (
                          <p role="alert" className="rounded-xl border border-[#7A2631]/15 bg-[#7A2631]/5 px-4 py-3 text-xs leading-5 text-[#7A2631]">
                            {error}
                          </p>
                        )}
                      </div>

                      <aside>
                        <div className="rounded-2xl border border-[#12352B]/10 bg-[#F8F3E8] p-5">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#7A2631]">Resumen</p>
                              <h3 className="mt-1 text-base font-medium text-[#12352B]">Tu selección</h3>
                            </div>
                            <span className="rounded-full bg-[#12352B] px-2.5 py-1 text-[10px] font-semibold text-[#F6F0E5]">
                              {count}
                            </span>
                          </div>

                          <div className="my-5 h-px bg-[#12352B]/10" />

                          <div className="space-y-3">
                            {lines.map(({ product, quantity }) => (
                              <div key={product.id} className="flex items-start justify-between gap-3">
                                <div className="min-w-0">
                                  <p className="truncate text-xs font-medium">{product.name}</p>
                                  <p className="mt-0.5 text-[10px] text-[#171714]/40">
                                    {quantity} × S/ {product.price}
                                  </p>
                                </div>
                                <span className="shrink-0 text-xs font-semibold text-[#7A2631]">
                                  S/ {product.price * quantity}
                                </span>
                              </div>
                            ))}
                          </div>

                          <div className="my-5 h-px bg-[#12352B]/10" />

                          <div className="flex items-end justify-between">
                            <div>
                              <p className="text-[10px] text-[#171714]/40">Total referencial</p>
                              <p className="mt-1 text-xl font-semibold tracking-[-0.03em] text-[#12352B]">S/ {total}</p>
                            </div>
                            <span className="text-[10px] text-[#171714]/30">{count} unidades</span>
                          </div>
                        </div>

                        <p className="mt-4 text-[10px] leading-4 text-[#171714]/35">
                          Los precios mostrados son referenciales. La disponibilidad y los detalles finales se confirmarán posteriormente.
                        </p>
                      </aside>
                    </div>

                    <div className="border-t border-[#12352B]/10 bg-[#F8F3E8] px-6 py-4 sm:px-8">
                      <button
                        type="submit"
                        disabled={sending}
                        className="flex w-full items-center justify-center gap-2.5 rounded-full bg-[#7A2631] px-6 py-3.5 text-sm font-semibold text-[#F6F0E5] shadow-[0_10px_30px_rgba(122,38,49,0.18)] transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        {sending ? (
                          <>
                            <LoaderCircle size={17} className="animate-spin" aria-hidden="true" />
                            Enviando solicitud...
                          </>
                        ) : (
                          <>
                            Enviar solicitud <ArrowRight size={16} aria-hidden="true" />
                          </>
                        )}
                      </button>
                      <p className="mt-3 text-center text-[10px] text-[#171714]/30">
                        Tus datos se utilizarán únicamente para gestionar esta solicitud.
                      </p>
                    </div>
                  </form>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}