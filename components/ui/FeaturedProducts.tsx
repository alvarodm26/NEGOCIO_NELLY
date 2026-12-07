
"use client";

import { useMemo, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight, Check, Mail, MessageSquare, Minus, Phone,
  Plus, ShoppingBag, Trash2, User, X, LoaderCircle,
} from "lucide-react";
import { products, type Product } from "@/data/products";

type SelectedProduct = { id: string; quantity: number };
type FormDataState = {
  name: string;
  email: string;
  phone: string;
  message: string;
};

const FORMSPREE_ENDPOINT = "https://formspree.io/f/mnpnavpa";

const initialForm: FormDataState = {
  name: "",
  email: "",
  phone: "",
  message: "",
};

const styles = {
  panel: "rounded-2xl border border-[#12352B]/10 bg-[#F8F3E8]",
  input: "w-full rounded-xl border border-[#12352B]/10 bg-[#F8F3E8] px-4 py-3 text-sm outline-none focus:border-[#12352B]/40 focus:ring-2 focus:ring-[#12352B]/5 disabled:opacity-60",
  button: "flex items-center justify-center gap-2 rounded-full bg-[#7A2631] px-6 py-3.5 text-sm font-semibold text-[#F6F0E5] transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50",
};

export default function FeaturedProducts() {
  const featured = useMemo(
    () => products.filter((product) => product.featured).slice(0, 3),
    []
  );

  const [selected, setSelected] = useState<SelectedProduct[]>([]);
  const [selectionOpen, setSelectionOpen] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [submittedTotal, setSubmittedTotal] = useState(0);
  const [formData, setFormData] = useState<FormDataState>(initialForm);

  const selectedProducts = useMemo(
    () =>
      selected
        .map((item) => ({
          ...item,
          product: products.find((product) => product.id === item.id),
        }))
        .filter(
          (item): item is SelectedProduct & { product: Product } =>
            Boolean(item.product)
        ),
    [selected]
  );

  const selectedCount = selected.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const selectedTotal = selectedProducts.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0
  );

  const isSelected = (id: string) =>
    selected.some((item) => item.id === id);

  const addProduct = (id: string) => {
    setSelected((current) => {
      const exists = current.some((item) => item.id === id);

      return exists
        ? current.map((item) =>
            item.id === id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        : [...current, { id, quantity: 1 }];
    });
  };

  const decreaseProduct = (id: string) => {
    setSelected((current) =>
      current
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeProduct = (id: string) =>
    setSelected((current) => current.filter((item) => item.id !== id));

  const updateField = (field: keyof FormDataState, value: string) =>
    setFormData((current) => ({ ...current, [field]: value }));

  const openForm = () => {
    if (!selected.length) return;
    setError("");
    setSent(false);
    setFormOpen(true);
  };

  const buildProductsMessage = () =>
    selectedProducts
      .map(({ product, quantity }, index) =>
        [
          `${index + 1}. ${product.name}`,
          `Categoría: ${product.category}`,
          `Cantidad: ${quantity}`,
          `Precio unitario: S/ ${product.price}`,
          `Subtotal: S/ ${product.price * quantity}`,
        ].join("\n")
      )
      .join("\n\n");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    if (!selected.length) {
      setError("No hay productos seleccionados.");
      return;
    }

    setSending(true);

    try {
      const data = new FormData();
      data.append("_subject", `Nueva solicitud de productos — ${formData.name}`);
      data.append("_replyto", formData.email.trim());
      data.append("Nombre", formData.name.trim());
      data.append("Correo electrónico", formData.email.trim());
      data.append("Teléfono / WhatsApp", formData.phone.trim());
      data.append("Productos seleccionados", buildProductsMessage());
      data.append("Total referencial", `S/ ${selectedTotal}`);
      data.append("Cantidad total", String(selectedCount));
      data.append("Mensaje adicional", formData.message.trim() || "Sin mensaje adicional.");

      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });

      if (!response.ok) throw new Error("No se pudo enviar la solicitud.");

      setSubmittedTotal(selectedTotal);
      setSent(true);
      setSelected([]);
      setFormData(initialForm);
    } catch {
      setError("No pudimos enviar tu solicitud. Inténtalo nuevamente.");
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      {/* PRODUCTOS DESTACADOS */}
      <section
        id="productos"
        aria-labelledby="featured-title"
        className="relative overflow-hidden bg-[#F6F0E5] px-6 py-20 text-[#171714] sm:px-8 lg:px-10 lg:py-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            backgroundImage: "radial-gradient(circle, #C8A45D 1px, transparent 1.8px)",
            backgroundSize: "36px 36px",
          }}
        />
        <div className="pointer-events-none absolute -left-40 -top-40 h-96 w-96 rounded-full bg-[#12352B]/10 blur-[100px]" />
        <div className="pointer-events-none absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-[#7A2631]/10 blur-[100px]" />

        <div className="relative z-10 mx-auto max-w-7xl">
          <header className="mx-auto mb-12 max-w-3xl text-center">
            <p className="mb-5 text-sm font-bold uppercase tracking-[0.25em] text-[#7A2631] sm:text-base">
              ✦ Favoritos de Navidad ✦
            </p>
            <h2
              id="featured-title"
              className="text-4xl font-medium leading-tight tracking-[-0.05em] sm:text-5xl lg:text-6xl"
            >
              Lo que hace especial{" "}
              <span className="text-[#7A2631]">esta Navidad.</span>
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-sm leading-6 text-[#171714]/60 sm:text-base">
              Una selección de piezas para decorar, regalar y llenar cada
              espacio de espíritu navideño.
            </p>
            <a
              href="/catalogo"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#12352B] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#F6F0E5] transition hover:bg-[#1b493b]"
            >
              Ver toda la colección <ArrowRight size={14} />
            </a>
          </header>

          <div className="grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                index={index}
                isSelected={isSelected(product.id)}
                onAdd={() => {
                  addProduct(product.id);
                  setSelectionOpen(true);
                }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* BARRA DE SELECCIÓN */}
      <AnimatePresence>
        {selectedCount > 0 && !selectionOpen && !formOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-5 left-1/2 z-50 w-[calc(100%-2rem)] max-w-xl -translate-x-1/2"
          >
            <div className="flex items-center justify-between gap-4 rounded-2xl bg-[#12352B] px-4 py-3 text-[#F6F0E5] shadow-xl sm:px-5">
              <div className="flex items-center gap-3">
                <ShoppingBag className="text-[#C8A45D]" size={20} />
                <div>
                  <p className="text-xs font-semibold">Mi selección</p>
                  <p className="text-[11px] text-white/60">
                    {selectedCount} productos · S/ {selectedTotal}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectionOpen(true)}
                className="rounded-full bg-[#F6F0E5] px-4 py-2.5 text-xs font-semibold text-[#12352B]"
              >
                Ver selección
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* PANEL LATERAL */}
      <AnimatePresence>
        {selectionOpen && (
          <>
            <motion.button
              type="button"
              aria-label="Cerrar selección"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectionOpen(false)}
              className="fixed inset-0 z-[60] cursor-default bg-[#081510]/55 backdrop-blur-sm"
            />
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-labelledby="selection-title"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.3 }}
              className="fixed right-0 top-0 z-[70] flex h-full w-full max-w-md flex-col bg-[#F6F0E5] shadow-2xl"
            >
              <header className="flex items-center justify-between border-b border-[#12352B]/10 px-6 py-5">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-widest text-[#7A2631]">
                    Tu selección
                  </p>
                  <h2 id="selection-title" className="mt-1 text-xl font-medium text-[#12352B]">
                    Productos elegidos
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectionOpen(false)}
                  aria-label="Cerrar selección"
                  className="rounded-full border border-[#12352B]/10 p-3"
                >
                  <X size={18} />
                </button>
              </header>

              <div className="flex-1 overflow-y-auto px-6 py-6">
                {selectedProducts.length ? (
                  <div className="space-y-4">
                    {selectedProducts.map(({ product, quantity }) => (
                      <article key={product.id} className={`${styles.panel} flex gap-4 p-3`}>
                        <img
                          src={product.image}
                          alt={product.name}
                          width={80}
                          height={80}
                          loading="lazy"
                          className="h-20 w-20 rounded-xl object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex justify-between gap-2">
                            <div>
                              <h3 className="truncate text-sm font-medium">{product.name}</h3>
                              <p className="mt-1 text-[10px] uppercase text-[#7A2631]">
                                {product.category}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeProduct(product.id)}
                              aria-label={`Eliminar ${product.name}`}
                              className="text-[#7A2631]"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                          <div className="mt-3 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <button
                                type="button"
                                onClick={() => decreaseProduct(product.id)}
                                aria-label={`Disminuir cantidad de ${product.name}`}
                              >
                                <Minus size={15} />
                              </button>
                              <span className="text-sm">{quantity}</span>
                              <button
                                type="button"
                                onClick={() => addProduct(product.id)}
                                aria-label={`Aumentar cantidad de ${product.name}`}
                              >
                                <Plus size={15} />
                              </button>
                            </div>
                            <strong className="text-sm text-[#7A2631]">
                              S/ {product.price * quantity}
                            </strong>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                ) : (
                  <div className="flex h-full flex-col items-center justify-center text-center">
                    <ShoppingBag size={30} className="text-[#12352B]/40" />
                    <h3 className="mt-5 text-lg font-medium">Tu selección está vacía</h3>
                    <p className="mt-2 text-sm text-[#171714]/50">
                      Añade alguno de nuestros productos para comenzar.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSelectionOpen(false)}
                      className="mt-6 rounded-full bg-[#12352B] px-5 py-3 text-xs text-white"
                    >
                      Volver
                    </button>
                  </div>
                )}
              </div>

              {selectedProducts.length > 0 && (
                <footer className="border-t border-[#12352B]/10 bg-[#F8F3E8] px-6 py-5">
                  <div className="mb-4 flex items-end justify-between">
                    <div>
                      <p className="text-xs text-[#171714]/50">Total referencial</p>
                      <p className="mt-1 text-2xl font-medium text-[#12352B]">
                        S/ {selectedTotal}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelected([])}
                      className="text-xs text-[#7A2631]"
                    >
                      Vaciar selección
                    </button>
                  </div>
                  <button type="button" onClick={openForm} className={`${styles.button} w-full`}>
                    Solicitar productos <ArrowRight size={16} />
                  </button>
                </footer>
              )}
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* FORMULARIO DE SOLICITUD */}
      <AnimatePresence>
        {formOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#081510]/70 p-4 backdrop-blur-sm"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="request-title"
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10 }}
              className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-[2rem] bg-[#F6F0E5] shadow-2xl"
            >
              {sent ? (
                <div className="flex min-h-[480px] flex-col items-center justify-center px-8 py-12 text-center">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#12352B] text-[#C8A45D]">
                    <Check size={36} />
                  </div>
                  <p className="mt-7 text-xs font-semibold uppercase tracking-widest text-[#7A2631]">
                    Solicitud enviada
                  </p>
                  <h2 className="mt-3 text-3xl font-medium text-[#12352B]">
                    ¡Recibimos tu solicitud!
                  </h2>
                  <p className="mt-4 max-w-md text-sm leading-6 text-[#171714]/60">
                    Hemos recibido tu selección de productos y tus datos de contacto.
                  </p>
                  <div className={`${styles.panel} mt-8 px-8 py-4`}>
                    <p className="text-xs text-[#171714]/50">Total de tu solicitud</p>
                    <p className="mt-1 text-xl font-semibold text-[#7A2631]">
                      S/ {submittedTotal}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSent(false);
                      setFormOpen(false);
                      setSelectionOpen(false);
                    }}
                    className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#12352B] px-6 py-3.5 text-sm text-white"
                  >
                    Volver al catálogo <ArrowRight size={16} />
                  </button>
                </div>
              ) : (
                <>
                  <header className="flex items-start justify-between border-b border-[#12352B]/10 px-6 py-5 sm:px-8">
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-widest text-[#7A2631]">
                        Solicitud
                      </p>
                      <h2 id="request-title" className="mt-1 text-xl font-medium text-[#12352B]">
                        Completa tus datos
                      </h2>
                      <p className="mt-1 text-xs text-[#171714]/50">
                        Te contactaremos para confirmar tu solicitud.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => !sending && setFormOpen(false)}
                      disabled={sending}
                      aria-label="Cerrar formulario"
                      className="rounded-full border border-[#12352B]/10 p-3 disabled:opacity-40"
                    >
                      <X size={18} />
                    </button>
                  </header>

                  <form onSubmit={handleSubmit} className="overflow-y-auto">
                    <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[1fr_0.85fr]">
                      <div className="space-y-4">
                        <FormField
                          id="featured-name"
                          label="Nombre completo"
                          icon={<User size={16} />}
                        >
                          <input
                            id="featured-name"
                            name="name"
                            autoComplete="name"
                            required
                            value={formData.name}
                            onChange={(e) => updateField("name", e.target.value)}
                            placeholder="Tu nombre"
                            disabled={sending}
                            className={styles.input}
                          />
                        </FormField>

                        <FormField
                          id="featured-email"
                          label="Correo electrónico"
                          icon={<Mail size={16} />}
                        >
                          <input
                            id="featured-email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            required
                            value={formData.email}
                            onChange={(e) => updateField("email", e.target.value)}
                            placeholder="tu@email.com"
                            disabled={sending}
                            className={styles.input}
                          />
                        </FormField>

                        <FormField
                          id="featured-phone"
                          label="Número / WhatsApp"
                          icon={<Phone size={16} />}
                        >
                          <input
                            id="featured-phone"
                            name="phone"
                            type="tel"
                            autoComplete="tel"
                            required
                            value={formData.phone}
                            onChange={(e) => updateField("phone", e.target.value)}
                            placeholder="Tu número de contacto"
                            disabled={sending}
                            className={styles.input}
                          />
                        </FormField>

                        <FormField
                          id="featured-message"
                          label="Mensaje adicional (opcional)"
                          icon={<MessageSquare size={16} />}
                        >
                          <textarea
                            id="featured-message"
                            name="message"
                            rows={4}
                            value={formData.message}
                            onChange={(e) => updateField("message", e.target.value)}
                            placeholder="¿Quieres dejarnos alguna indicación?"
                            disabled={sending}
                            className={`${styles.input} resize-none`}
                          />
                        </FormField>

                        {error && (
                          <p role="alert" className="rounded-xl bg-[#7A2631]/5 px-4 py-3 text-xs text-[#7A2631]">
                            {error}
                          </p>
                        )}
                      </div>

                      <div>
                        <div className={`${styles.panel} p-5`}>
                          <p className="text-[10px] font-semibold uppercase tracking-widest text-[#7A2631]">
                            Resumen
                          </p>
                          <h3 className="mt-1 font-medium text-[#12352B]">Tu selección</h3>
                          <div className="my-5 h-px bg-[#12352B]/10" />
                          <div className="space-y-3">
                            {selectedProducts.map(({ product, quantity }) => (
                              <div key={product.id} className="flex justify-between gap-3 text-xs">
                                <div>
                                  <p className="font-medium">{product.name}</p>
                                  <p className="mt-1 text-[#171714]/50">
                                    {quantity} × S/ {product.price}
                                  </p>
                                </div>
                                <strong className="text-[#7A2631]">
                                  S/ {product.price * quantity}
                                </strong>
                              </div>
                            ))}
                          </div>
                          <div className="my-5 h-px bg-[#12352B]/10" />
                          <div className="flex items-end justify-between">
                            <div>
                              <p className="text-[10px] text-[#171714]/50">Total referencial</p>
                              <p className="mt-1 text-xl font-semibold text-[#12352B]">
                                S/ {selectedTotal}
                              </p>
                            </div>
                            <span className="text-[10px] text-[#171714]/40">
                              {selectedCount} unidades
                            </span>
                          </div>
                        </div>
                        <p className="mt-4 text-[10px] leading-4 text-[#171714]/40">
                          Los precios son referenciales. La disponibilidad y los detalles finales se confirmarán posteriormente.
                        </p>
                      </div>
                    </div>

                    <footer className="border-t border-[#12352B]/10 bg-[#F8F3E8] px-6 py-4 sm:px-8">
                      <button type="submit" disabled={sending} className={`${styles.button} w-full`}>
                        {sending ? (
                          <>
                            <LoaderCircle size={17} className="animate-spin" />
                            Enviando solicitud...
                          </>
                        ) : (
                          <>
                            Enviar solicitud <ArrowRight size={16} />
                          </>
                        )}
                      </button>
                      <p className="mt-3 text-center text-[10px] text-[#171714]/40">
                        Tus datos se utilizarán únicamente para gestionar esta solicitud.
                      </p>
                    </footer>
                  </form>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function FormField({
  id,
  label,
  icon,
  children,
}: {
  id: string;
  label: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-xs font-medium text-[#12352B]">
        {label}
      </label>
      <div className="relative">
        <span className="pointer-events-none absolute left-4 top-4 text-[#12352B]/35">
          {icon}
        </span>
        <div className="[&_input]:pl-11 [&_textarea]:pl-11">
          {children}
        </div>
      </div>
    </div>
  );
}

function ProductCard({
  product,
  index,
  isSelected,
  onAdd,
}: {
  product: Product;
  index: number;
  isSelected: boolean;
  onAdd: () => void;
}) {
  const images = product.images?.length ? product.images : [product.image];
  const [currentImage, setCurrentImage] = useState(0);

  return (
    <motion.article
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.35, delay: index * 0.06 }}
      className="group"
    >
      <div
        className="relative aspect-[0.92] overflow-hidden rounded-[1.5rem] bg-[#081510] ring-1 ring-[#C8A45D]/15"
        onMouseEnter={() => images.length > 1 && setCurrentImage(1)}
        onMouseLeave={() => setCurrentImage(0)}
      >
        <img
          src={images[currentImage]}
          alt={`${product.name} - ${product.category}`}
          width={600}
          height={650}
          loading={index === 0 ? "eager" : "lazy"}
          fetchPriority={index === 0 ? "high" : "auto"}
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />

        <span className="absolute left-4 top-4 rounded-full bg-[#F6F0E5]/90 px-3 py-1 text-[9px] font-semibold uppercase tracking-wider text-[#12352B]">
          {product.category}
        </span>

        {images.length > 1 && (
          <div className="absolute bottom-20 left-1/2 flex -translate-x-1/2 gap-1.5">
            {images.map((image, i) => (
              <button
                key={`${image}-${i}`}
                type="button"
                onClick={() => setCurrentImage(i)}
                aria-label={`Ver imagen ${i + 1} de ${product.name}`}
                aria-pressed={currentImage === i}
                className={`h-1.5 rounded-full transition-all ${
                  currentImage === i ? "w-5 bg-white" : "w-1.5 bg-white/50"
                }`}
              />
            ))}
          </div>
        )}

        <button
          type="button"
          onClick={onAdd}
          className={`absolute bottom-4 left-4 right-4 flex items-center justify-center gap-2 rounded-full py-3 text-xs font-medium shadow-lg transition-colors ${
            isSelected
              ? "bg-[#C8A45D] text-[#171714]"
              : "bg-[#12352B] text-[#F6F0E5]"
          }`}
        >
          <ShoppingBag size={14} />
          {isSelected ? "Añadir otro" : "Añadir al carrito"}
        </button>
      </div>

      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <h3 className="text-base font-medium tracking-tight text-[#171714]">
            {product.name}
          </h3>
          <p className="mt-1 max-w-[230px] text-xs leading-5 text-[#171714]/55">
            {product.description}
          </p>
        </div>
        <strong className="shrink-0 text-xs text-[#7A2631]">
          S/ {product.price}
        </strong>
      </div>
    </motion.article>
  );
}
