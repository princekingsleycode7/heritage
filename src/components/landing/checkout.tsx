"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Bitcoin,
  Check,
  ChevronDown,
  CreditCard,
  Loader2,
  Lock,
  Package,
  ShieldCheck,
  ShoppingBag,
  Wallet,
  X,
} from "lucide-react";
import { bagSubtotal, useBag } from "@/lib/bag-store";
import { Eyebrow, Reveal, Sparkle } from "./ui";

const EASE = [0.22, 1, 0.36, 1] as const;

const LABEL =
  "mb-2 block text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground";

const fieldCls = (error?: string) =>
  `h-12 w-full border bg-cosmic-soft px-4 text-[15px] text-cream placeholder:text-muted-foreground/50 outline-none transition-colors focus:border-gold/70 ${
    error ? "border-[#c65b41]" : "border-cosmic-line"
  }`;

type PayMethod = "card" | "crypto";
type Coin = "USDT" | "BTC" | "ETH";

type PlacedOrder = {
  number: string;
  email: string;
  method: PayMethod;
  coin: Coin | null;
  total: number;
  pieces: number;
};

const COUNTRIES = [
  "Nigeria",
  "United States",
  "United Kingdom",
  "Canada",
  "Ghana",
  "South Africa",
  "Germany",
  "France",
  "United Arab Emirates",
  "Kenya",
];

/* ── formatting ── */
const fmtCard = (v: string) =>
  v
    .replace(/\D/g, "")
    .slice(0, 16)
    .replace(/(\d{4})(?=\d)/g, "$1 ");
const fmtExpiry = (v: string) => {
  const d = v.replace(/\D/g, "").slice(0, 4);
  return d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d;
};

/* ── small building blocks ── */

function SectionHead({ n, title }: { n: string; title: string }) {
  return (
    <div className="mb-6 flex items-baseline gap-4 border-b border-cosmic-line pb-4">
      <span className="font-serif text-sm italic text-gold/80">{n}</span>
      <h2 className="text-[12px] font-bold uppercase tracking-[0.35em] text-cream">
        {title}
      </h2>
    </div>
  );
}

function Field({
  label,
  htmlFor,
  error,
  children,
  className = "",
}: {
  label: string;
  htmlFor: string;
  error?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className={LABEL}>
        {label}
      </label>
      {children}
      {error && (
        <p
          role="alert"
          className="mt-1.5 flex items-center gap-1.5 text-[11px] text-[#e07856]"
        >
          <AlertCircle className="size-3 shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}

function PayOption({
  active,
  onClick,
  icon: Icon,
  title,
  sub,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ElementType;
  title: string;
  sub: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`flex flex-col items-start gap-2 border p-4 text-left transition-all duration-300 ${
        active
          ? "border-gold bg-gold/10"
          : "border-cosmic-line bg-cosmic-soft hover:border-gold/40"
      }`}
    >
      <Icon
        className={`size-5 ${active ? "text-gold" : "text-cream/60"}`}
        strokeWidth={1.5}
      />
      <span
        className={`text-[12px] font-bold uppercase tracking-[0.25em] ${
          active ? "text-gold" : "text-cream"
        }`}
      >
        {title}
      </span>
      <span className="text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
        {sub}
      </span>
    </button>
  );
}

/* ── success — hardcoded confirmation ── */

function Success({ order }: { order: PlacedOrder }) {
  const steps = [
    {
      n: "01",
      title: "Confirmation & certificate",
      body: `A receipt and your certificate of origin are on their way to ${order.email}.`,
    },
    {
      n: "02",
      title: "Prepared in the atelier",
      body: "Your crown is cleaned, inspected, and seated in its lined presentation case in Okrika, Rivers State.",
    },
    {
      n: "03",
      title: "Insured courier, door to door",
      body: "Tracked delivery in 5–9 days — Atlanta, London, Toronto and beyond. Someone 25+ signs for it.",
    },
  ];

  return (
    <section className="relative flex min-h-svh items-center overflow-hidden px-6 pb-24 pt-36 sm:pt-44">
      <div aria-hidden className="gold-halo absolute inset-0" />
      <div className="relative mx-auto w-full max-w-2xl text-center">
        <motion.div
          initial={{ scale: 0.4, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 18 }}
          className="mx-auto flex size-20 items-center justify-center rounded-full bg-gold shadow-[0_0_70px_rgba(212,177,106,0.4)]"
        >
          <Check className="size-9 text-ink" strokeWidth={3} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: EASE }}
        >
          <p className="mt-10 flex items-center justify-center gap-3 text-[11px] font-bold uppercase tracking-[0.4em] text-gold">
            <Sparkle className="size-3" />
            Order {order.number} — confirmed
            <Sparkle className="size-3" />
          </p>
          <h1 className="mt-6 font-serif text-[clamp(2.6rem,6.5vw,4.8rem)] font-medium leading-[0.95] text-cream">
            The crown is <span className="italic text-gold">yours</span>
          </h1>
          <p className="mx-auto mt-6 max-w-md text-[15px] leading-relaxed text-cream/75">
            {order.pieces} piece{order.pieces === 1 ? "" : "s"} · ${order.total}{" "}
            paid via{" "}
            {order.method === "card"
              ? "card"
              : `crypto — ${order.coin}`}
            . A confirmation is on its way to{" "}
            <span className="text-gold">{order.email}</span>.
          </p>
        </motion.div>

        <div className="mt-12 border-t border-cosmic-line text-left">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={0.2 + i * 0.1}>
              <div className="flex gap-5 border-b border-cosmic-line py-6">
                <span className="font-serif text-sm italic text-gold/80">
                  {s.n}
                </span>
                <div>
                  <h3 className="font-serif text-lg text-cream">{s.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {s.body}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: EASE }}
          className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Link
            href="/"
            className="flex items-center gap-3 bg-gold px-8 py-4 text-[12px] font-bold uppercase tracking-[0.3em] text-ink transition-colors hover:bg-gold-bright"
          >
            <ArrowLeft className="size-4" />
            Back to the house
          </Link>
          <Link
            href="/shop"
            className="group flex items-center gap-3 border border-gold/40 px-8 py-4 text-[12px] font-bold uppercase tracking-[0.3em] text-gold transition-colors hover:bg-gold/10"
          >
            Explore the collection
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

/* ── empty bag ── */

function Empty() {
  return (
    <section className="flex min-h-svh flex-col items-center justify-center px-6 pb-24 pt-36 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, ease: EASE }}
      >
        <div className="mx-auto flex size-20 items-center justify-center border border-cosmic-line bg-cosmic-soft">
          <ShoppingBag className="size-8 text-gold/50" strokeWidth={1.25} />
        </div>
        <h1 className="mt-8 font-serif text-[clamp(2.2rem,5vw,3.6rem)] font-medium leading-[1] text-cream">
          Your bag is <span className="italic text-gold">empty</span>
        </h1>
        <p className="mx-auto mt-5 max-w-sm text-[15px] leading-relaxed text-muted-foreground">
          The rack, however, is full — five one-of-one crowns, one of each.
          When a piece finds its owner, it never returns.
        </p>
        <Link
          href="/shop"
          className="group mx-auto mt-10 flex w-fit items-center gap-3 bg-gold px-8 py-4 text-[12px] font-bold uppercase tracking-[0.3em] text-ink transition-colors hover:bg-gold-bright"
        >
          Explore the collection
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </motion.div>
    </section>
  );
}

/* ── main checkout ── */

export function CheckoutContent() {
  const items = useBag((s) => s.items);
  const removeFromBag = useBag((s) => s.removeFromBag);
  const clearBag = useBag((s) => s.clearBag);

  const subtotal = bagSubtotal(items);

  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [country, setCountry] = useState("");
  const [pay, setPay] = useState<PayMethod>("card");
  const [coin, setCoin] = useState<Coin>("USDT");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvc, setCvc] = useState("");
  const [cardName, setCardName] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [placing, setPlacing] = useState(false);
  const [placedOrder, setPlacedOrder] = useState<PlacedOrder | null>(null);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
      e.email = "Enter a valid email — the confirmation needs it.";
    if (name.trim().length < 2) e.name = "The name the courier should ask for.";
    if (phone.replace(/\D/g, "").length < 7)
      e.phone = "Enter a reachable phone number.";
    if (address.trim().length < 4) e.address = "Where should the crown land?";
    if (city.trim().length < 2) e.city = "Required for the courier.";
    if (!country) e.country = "Select a country.";
    if (pay === "card") {
      if (cardNumber.replace(/\s/g, "").length < 12)
        e.cardNumber = "Enter the full card number.";
      if (!/^\d{2}\/\d{2}$/.test(expiry)) e.expiry = "Use MM/YY.";
      if (cvc.length < 3) e.cvc = "3–4 digits.";
      if (cardName.trim().length < 2) e.cardName = "Name on the card.";
    }
    return e;
  };

  const submit = (ev: React.FormEvent) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length > 0) return;
    setPlacing(true);
    // Demo checkout — no processor wired up yet, so we confirm after a beat
    window.setTimeout(() => {
      setPlacedOrder({
        number: "IT-2026-0042",
        email: email.trim(),
        method: pay,
        coin: pay === "crypto" ? coin : null,
        total: subtotal,
        pieces: items.length,
      });
      clearBag();
      setPlacing(false);
      window.scrollTo({ top: 0 });
    }, 1200);
  };

  if (placedOrder) return <Success order={placedOrder} />;
  if (items.length === 0) return <Empty />;

  return (
    <section className="relative overflow-hidden px-6 pb-24 pt-36 sm:px-10 sm:pt-44">
      <span
        aria-hidden
        className="text-ghost-faint pointer-events-none absolute -top-8 right-4 hidden select-none font-serif text-[15rem] font-bold leading-none lg:block"
      >
        IT
      </span>

      <div className="mx-auto max-w-[1200px]">
        {/* Header */}
        <Reveal>
          <Eyebrow index="IT" label="The Checkout" />
          <h1 className="mt-6 max-w-3xl font-serif text-[clamp(2.8rem,6.5vw,5.2rem)] font-medium leading-[0.95] text-cream">
            Seal the <span className="italic text-gold">order</span>
          </h1>
          <p className="mt-7 max-w-xl text-[15px] leading-relaxed text-cream/75">
            White-glove from here — insured courier, lined presentation case,
            certificate of origin. One-of-ones are reserved the moment your
            order is placed.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-14 lg:grid-cols-[1fr_400px] lg:gap-16">
          {/* ── Form ── */}
          <form id="checkout-form" onSubmit={submit} noValidate className="min-w-0">
            {/* 01 — Contact */}
            <Reveal>
              <SectionHead n="01" title="Contact" />
              <Field
                label="Email address"
                htmlFor="co-email"
                error={errors.email}
              >
                <input
                  id="co-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setErrors((p) => ({ ...p, email: "" }));
                  }}
                  placeholder="you@example.com"
                  className={fieldCls(errors.email)}
                />
              </Field>
            </Reveal>

            {/* 02 — Delivery */}
            <Reveal delay={0.05} className="mt-14">
              <SectionHead n="02" title="Delivery" />
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Full name" htmlFor="co-name" error={errors.name}>
                  <input
                    id="co-name"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      setErrors((p) => ({ ...p, name: "" }));
                    }}
                    placeholder="Adebayo Johnson"
                    className={fieldCls(errors.name)}
                  />
                </Field>
                <Field
                  label="Phone number"
                  htmlFor="co-phone"
                  error={errors.phone}
                >
                  <input
                    id="co-phone"
                    type="tel"
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      setErrors((p) => ({ ...p, phone: "" }));
                    }}
                    placeholder="+1 404 000 0000"
                    className={fieldCls(errors.phone)}
                  />
                </Field>
                <Field
                  label="Street address"
                  htmlFor="co-address"
                  error={errors.address}
                  className="sm:col-span-2"
                >
                  <input
                    id="co-address"
                    autoComplete="street-address"
                    value={address}
                    onChange={(e) => {
                      setAddress(e.target.value);
                      setErrors((p) => ({ ...p, address: "" }));
                    }}
                    placeholder="2210 Peachtree Rd NW, Apt 4"
                    className={fieldCls(errors.address)}
                  />
                </Field>
                <Field label="City" htmlFor="co-city" error={errors.city}>
                  <input
                    id="co-city"
                    autoComplete="address-level2"
                    value={city}
                    onChange={(e) => {
                      setCity(e.target.value);
                      setErrors((p) => ({ ...p, city: "" }));
                    }}
                    placeholder="Atlanta"
                    className={fieldCls(errors.city)}
                  />
                </Field>
                <Field
                  label="Country"
                  htmlFor="co-country"
                  error={errors.country}
                >
                  <div className="relative">
                    <select
                      id="co-country"
                      autoComplete="country-name"
                      value={country}
                      onChange={(e) => {
                        setCountry(e.target.value);
                        setErrors((p) => ({ ...p, country: "" }));
                      }}
                      className={`${fieldCls(errors.country)} appearance-none pr-10 ${
                        country ? "text-cream" : "text-muted-foreground/50"
                      }`}
                    >
                      <option value="" disabled>
                        Select country
                      </option>
                      {COUNTRIES.map((c) => (
                        <option key={c} value={c} className="bg-cosmic">
                          {c}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-gold/70" />
                  </div>
                </Field>
              </div>
            </Reveal>

            {/* 03 — Payment */}
            <Reveal delay={0.1} className="mt-14">
              <SectionHead n="03" title="Payment" />
              <div className="grid grid-cols-2 gap-3">
                <PayOption
                  active={pay === "card"}
                  onClick={() => setPay("card")}
                  icon={CreditCard}
                  title="Card"
                  sub="Visa · Mastercard · Amex"
                />
                <PayOption
                  active={pay === "crypto"}
                  onClick={() => setPay("crypto")}
                  icon={Bitcoin}
                  title="Crypto"
                  sub="USDT · BTC · ETH"
                />
              </div>

              <div className="mt-6">
                <AnimatePresence mode="wait" initial={false}>
                  {pay === "card" ? (
                    <motion.div
                      key="card"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.35, ease: EASE }}
                      className="grid gap-5"
                    >
                      <Field
                        label="Card number"
                        htmlFor="co-card"
                        error={errors.cardNumber}
                      >
                        <input
                          id="co-card"
                          inputMode="numeric"
                          autoComplete="cc-number"
                          value={cardNumber}
                          onChange={(e) => {
                            setCardNumber(fmtCard(e.target.value));
                            setErrors((p) => ({ ...p, cardNumber: "" }));
                          }}
                          placeholder="4242 4242 4242 4242"
                          className={fieldCls(errors.cardNumber)}
                        />
                      </Field>
                      <div className="grid grid-cols-2 gap-5">
                        <Field
                          label="Expiry"
                          htmlFor="co-expiry"
                          error={errors.expiry}
                        >
                          <input
                            id="co-expiry"
                            inputMode="numeric"
                            autoComplete="cc-exp"
                            value={expiry}
                            onChange={(e) => {
                              setExpiry(fmtExpiry(e.target.value));
                              setErrors((p) => ({ ...p, expiry: "" }));
                            }}
                            placeholder="MM/YY"
                            className={fieldCls(errors.expiry)}
                          />
                        </Field>
                        <Field
                          label="CVC"
                          htmlFor="co-cvc"
                          error={errors.cvc}
                        >
                          <input
                            id="co-cvc"
                            inputMode="numeric"
                            autoComplete="cc-csc"
                            value={cvc}
                            onChange={(e) => {
                              setCvc(e.target.value.replace(/\D/g, "").slice(0, 4));
                              setErrors((p) => ({ ...p, cvc: "" }));
                            }}
                            placeholder="•••"
                            className={fieldCls(errors.cvc)}
                          />
                        </Field>
                      </div>
                      <Field
                        label="Name on card"
                        htmlFor="co-cardname"
                        error={errors.cardName}
                      >
                        <input
                          id="co-cardname"
                          autoComplete="cc-name"
                          value={cardName}
                          onChange={(e) => {
                            setCardName(e.target.value);
                            setErrors((p) => ({ ...p, cardName: "" }));
                          }}
                          placeholder="As printed on the card"
                          className={fieldCls(errors.cardName)}
                        />
                      </Field>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="crypto"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.35, ease: EASE }}
                    >
                      <p className={LABEL}>Select coin</p>
                      <div className="flex flex-wrap gap-2">
                        {(["USDT", "BTC", "ETH"] as Coin[]).map((c) => (
                          <button
                            key={c}
                            type="button"
                            onClick={() => setCoin(c)}
                            aria-pressed={coin === c}
                            className={`border px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.25em] transition-colors ${
                              coin === c
                                ? "border-gold bg-gold text-ink"
                                : "border-cosmic-line text-cream/70 hover:border-gold/40"
                            }`}
                          >
                            {c}
                          </button>
                        ))}
                      </div>
                      <div className="mt-5 flex gap-3 border border-gold/30 bg-gold/5 p-4 text-[13px] leading-relaxed text-cream/75">
                        <Wallet
                          className="mt-0.5 size-4 shrink-0 text-gold"
                          strokeWidth={1.5}
                        />
                        <p>
                          Place the order and we&apos;ll email a payment
                          request for{" "}
                          <span className="text-gold">${subtotal}</span> to{" "}
                          <span className="text-gold">
                            {email.trim() || "your inbox"}
                          </span>
                          . Pay from any wallet — the crown is reserved for 45
                          minutes.
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>

            {/* mobile pay button — the aside button is hidden below lg */}
            <div className="mt-10 lg:hidden">
              <PayButton
                placing={placing}
                subtotal={subtotal}
              />
              <p className="mt-4 flex items-center justify-center gap-2 text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                <ShieldCheck className="size-3.5 text-gold/70" />
                Demo checkout — nothing is charged
              </p>
            </div>
          </form>

          {/* ── Order summary ── */}
          <aside className="h-fit min-w-0 lg:sticky lg:top-28">
            <div className="border border-cosmic-line bg-cosmic-soft/60 p-6 sm:p-8">
              <p className="flex items-baseline justify-between">
                <span className="text-[11px] font-bold uppercase tracking-[0.35em] text-gold">
                  Your crowns
                </span>
                <span className="text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
                  {items.length} piece{items.length === 1 ? "" : "s"}
                </span>
              </p>

              <ul className="mt-6">
                <AnimatePresence initial={false}>
                  {items.map((item) => (
                    <motion.li
                      key={item.id}
                      layout
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{
                        opacity: 0,
                        x: 24,
                        transition: { duration: 0.25 },
                      }}
                      transition={{ duration: 0.35, ease: EASE }}
                      className="flex gap-4 border-b border-cosmic-line/70 py-5 first:pt-0 last:border-0 last:pb-0"
                    >
                      <div className="relative aspect-[4/5] w-16 shrink-0 overflow-hidden border border-cosmic-line bg-cosmic">
                        <Image
                          src={item.img}
                          alt={item.name}
                          fill
                          sizes="64px"
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-serif text-[15px] text-cream">
                          {item.name}
                        </p>
                        <p className="mt-1 truncate text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
                          {item.lineage}
                        </p>
                        <button
                          type="button"
                          onClick={() => removeFromBag(item.id)}
                          className="mt-2 inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-[#e07856]"
                        >
                          <X className="size-3" />
                          Remove
                        </button>
                      </div>
                      <p className="font-serif text-[15px] text-gold">
                        ${item.price}
                      </p>
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>

              <dl className="mt-8 space-y-3 border-t border-cosmic-line pt-6 text-sm">
                <div className="flex items-baseline justify-between">
                  <dt className="text-muted-foreground">Subtotal</dt>
                  <dd className="text-cream">${subtotal}</dd>
                </div>
                <div className="flex items-baseline justify-between">
                  <dt className="text-muted-foreground">
                    Shipping — insured, worldwide
                  </dt>
                  <dd className="font-serif italic text-gold">
                    Complimentary
                  </dd>
                </div>
                <div className="flex items-baseline justify-between border-t border-cosmic-line pt-4">
                  <dt className="text-[11px] font-bold uppercase tracking-[0.3em] text-cream">
                    Total
                  </dt>
                  <dd className="font-serif text-2xl text-gold">${subtotal}</dd>
                </div>
              </dl>

              <div className="mt-8 hidden lg:block">
                <PayButton placing={placing} subtotal={subtotal} />
                <p className="mt-4 flex items-center justify-center gap-2 text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                  <ShieldCheck className="size-3.5 text-gold/70" />
                  Demo checkout — nothing is charged
                </p>
              </div>

              <ul className="mt-6 space-y-2.5 border-t border-cosmic-line pt-6">
                <li className="flex items-center gap-3 text-[11px] text-cream/70">
                  <Package className="size-3.5 shrink-0 text-gold/70" strokeWidth={1.5} />
                  Presentation case + certificate of origin
                </li>
                <li className="flex items-center gap-3 text-[11px] text-cream/70">
                  <ShieldCheck className="size-3.5 shrink-0 text-gold/70" strokeWidth={1.5} />
                  Insured door-to-door courier
                </li>
                <li className="flex items-center gap-3 text-[11px] text-cream/70">
                  <Lock className="size-3.5 shrink-0 text-gold/70" strokeWidth={1.5} />
                  Card &amp; crypto accepted
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

function PayButton({
  placing,
  subtotal,
}: {
  placing: boolean;
  subtotal: number;
}) {
  return (
    <button
      type="submit"
      form="checkout-form"
      disabled={placing}
      className="flex w-full items-center justify-center gap-3 bg-gold py-4 text-[12px] font-bold uppercase tracking-[0.3em] text-ink transition-colors hover:bg-gold-bright disabled:cursor-wait disabled:opacity-80"
    >
      {placing ? (
        <>
          <Loader2 className="size-4 animate-spin" />
          Sealing your order…
        </>
      ) : (
        <>
          <Lock className="size-3.5" />
          Complete the order — ${subtotal}
        </>
      )}
    </button>
  );
}
