"use client";

import React, { createContext, useContext, useEffect, useRef, useState } from "react";
import NextLink from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { cn } from "@/utils/cn";

export const SKY_URL = "/images/sky-hero.jpg";

const normalize = (raw: string) => {
  let path = raw.replace(/^#/, "");
  if (!path.startsWith("/")) path = "/" + path;
  if (path.length > 1) path = path.replace(/\/+$/, "");
  return path === "" ? "/" : path;
};

type LinkProps = Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  to: string;
  children: React.ReactNode;
};

export function Link({ to, children, className, onClick, ...rest }: LinkProps) {
  const pathname = usePathname();
  const external = /^(https?:|mailto:|tel:)/.test(to);
  if (external) {
    return (
      <a
        href={to}
        className={className}
        target={to.startsWith("http") ? "_blank" : undefined}
        rel="noopener noreferrer"
        onClick={onClick}
        {...rest}
      >
        {children}
      </a>
    );
  }
  const href = normalize(to);
  return (
    <NextLink
      href={href}
      className={className}
      onClick={(e) => {
        onClick?.(e);
        if (href === pathname) {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      }}
      {...rest}
    >
      {children}
    </NextLink>
  );
}

/* --------------------------------- helpers -------------------------------- */

export function Icon({ name, className, fill }: { name: string; className?: string; fill?: boolean }) {
  return (
    <span aria-hidden="true" className={cn("material-symbols-outlined", fill && "icon-fill", className)}>
      {name}
    </span>
  );
}

export function Stars({ className, count = 5 }: { className?: string; count?: number }) {
  return (
    <span className={cn("flex items-center gap-0.5 text-amber-400", className)} aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, i) => (
        <Icon key={i} name="star" fill className="text-[13px]" />
      ))}
    </span>
  );
}

export function Chip({ icon, tone = "blue", className }: { icon: string; tone?: "blue" | "lime" | "dark"; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "mx-1 inline-flex h-[0.82em] w-[1.5em] translate-y-[0.08em] items-center justify-center rounded-full align-baseline",
        tone === "blue" && "bg-skyblue text-white",
        tone === "lime" && "bg-limepop text-ink",
        tone === "dark" && "bg-ink text-limepop",
        className
      )}
    >
      <Icon name={icon} className="text-[0.52em]" fill />
    </span>
  );
}

export function Reveal({
  children,
  delay = 0,
  className,
  as: Tag = "div",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  as?: React.ElementType;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return (
    <Tag
      ref={ref}
      className={cn("reveal", visible && "is-visible", className)}
      style={{ transitionDelay: `${Math.min(delay, 500)}ms` }}
    >
      {children}
    </Tag>
  );
}

export function Counter({ value, suffix = "", className }: { value: string; suffix?: string; className?: string }) {
  const numeric = Number(value);
  const isNumber = Number.isFinite(numeric);
  const [display, setDisplay] = useState(isNumber ? 0 : value);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (!isNumber) return;
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        const start = performance.now();
        const duration = 1300;
        const tick = (t: number) => {
          const p = Math.min((t - start) / duration, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          setDisplay(Math.round(numeric * eased));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
        obs.disconnect();
      },
      { threshold: 0.4 }
    );
    obs.observe(el);
    return () => {
      obs.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [numeric, isNumber]);
  return (
    <span ref={ref} className={className}>
      {display}
      {suffix}
    </span>
  );
}

/* ------------------------------- sky surface ------------------------------- */

export function SkyPanel({
  children,
  className,
  rounded = "rounded-[2rem] sm:rounded-[2.5rem]",
  priority = false,
}: {
  children: React.ReactNode;
  className?: string;
  rounded?: string;
  priority?: boolean;
}) {
  return (
    <div className={cn("relative overflow-hidden bg-skydeep", rounded, className)}>
      <Image
        src={SKY_URL}
        alt=""
        aria-hidden="true"
        fill
        priority={priority}
        sizes="(max-width: 1440px) 100vw, 1440px"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-skydeep/70 via-skyblue/35 to-skydeep/55" />
      <div className="animate-drift pointer-events-none absolute -left-24 top-10 h-40 w-[34rem] rounded-full bg-white/25 blur-3xl" />
      <div className="animate-drift-slow pointer-events-none absolute -right-24 bottom-6 h-48 w-[38rem] rounded-full bg-white/20 blur-3xl" />
      <div className="relative z-10">{children}</div>
    </div>
  );
}

/* ---------------------------------- chrome -------------------------------- */

export function SectionHead({
  eyebrow,
  title,
  description,
  align = "center",
  light = false,
  className,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center";
  light?: boolean;
  className?: string;
}) {
  const centered = align === "center";
  return (
    <div className={cn("max-w-3xl", centered ? "mx-auto text-center" : "text-left", className)}>
      {eyebrow && (
        <div className={cn("mb-5 flex items-center gap-2", centered && "justify-center")}>
          <span className={cn("eyebrow", light && "eyebrow-light")}>{eyebrow}</span>
        </div>
      )}
      <h2 className={cn("font-headline text-3xl font-bold leading-[1.08] tracking-tight sm:text-4xl lg:text-[2.9rem]", light ? "text-white" : "text-ink")}>{title}</h2>
      {description && <p className={cn("mt-5 max-w-2xl text-[14px] font-medium leading-relaxed sm:text-[15px]", centered && "mx-auto", light ? "text-white/70" : "text-on-surface-variant")}>{description}</p>}
    </div>
  );
}

export function PageHero({
  kicker,
  title,
  description,
  children,
  meta,
  accent = "sky",
}: {
  kicker: string;
  title: React.ReactNode;
  description: React.ReactNode;
  children?: React.ReactNode;
  meta?: { label: string; value: string }[];
  accent?: "sky" | "light" | "dark";
}) {
  const inner = (
    <div className="mx-auto max-w-4xl px-5 py-14 text-center sm:px-10 sm:py-16 lg:py-20">
      <Reveal>
        <nav aria-label="Breadcrumb" className="flex items-center justify-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em]">
          <Link to="/" className={cn("rounded-full px-3 py-1.5 transition", accent === "light" ? "bg-ink/[0.06] text-on-surface-variant hover:bg-ink hover:text-white" : "bg-white/15 text-white/85 backdrop-blur hover:bg-white/25")}>Home</Link>
          <Icon name="chevron_right" className={cn("text-sm", accent === "light" ? "text-on-surface-variant/40" : "text-white/40")} />
          <span className="rounded-full bg-limepop px-3 py-1.5 text-ink">{kicker}</span>
        </nav>
      </Reveal>
      <Reveal delay={80}>
        <h1 className={cn("mx-auto mt-6 max-w-3xl font-headline text-4xl font-bold leading-[1.04] tracking-tight sm:text-5xl lg:text-6xl", accent === "light" ? "text-ink" : "text-white")}>{title}</h1>
      </Reveal>
      <Reveal delay={150}>
        <p className={cn("mx-auto mt-5 max-w-2xl text-[14px] font-medium leading-relaxed sm:text-base", accent === "light" ? "text-on-surface-variant" : "text-white/80")}>{description}</p>
      </Reveal>
      {meta && (
        <Reveal delay={210}>
          <dl className="mx-auto mt-8 flex max-w-2xl flex-wrap items-stretch justify-center gap-2">
            {meta.map((m) => (
              <div key={m.label} className={cn("min-w-[9rem] flex-1 rounded-2xl px-4 py-3", accent === "light" ? "bg-ink/[0.05]" : "border border-white/20 bg-white/10 backdrop-blur")}>
                <dt className={cn("text-[8px] font-extrabold uppercase tracking-[0.2em]", accent === "light" ? "text-on-surface-variant/60" : "text-white/55")}>{m.label}</dt>
                <dd className={cn("mt-1 font-headline text-[15px] font-bold", accent === "light" ? "text-ink" : "text-white")}>{m.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      )}
      {children && <Reveal delay={260}><div className="mt-8 flex flex-wrap items-center justify-center gap-3">{children}</div></Reveal>}
    </div>
  );

  if (accent === "sky") {
    return (
      <section className="px-2 pt-24 sm:px-3 sm:pt-28">
        <div className="mx-auto max-w-[1440px]">
          <SkyPanel priority>{inner}</SkyPanel>
        </div>
      </section>
    );
  }
  if (accent === "dark") {
    return (
      <section className="px-2 pt-24 sm:px-3 sm:pt-28">
        <div className="mx-auto max-w-[1440px]">
          <div className="relative overflow-hidden rounded-[2rem] bg-ink sm:rounded-[2.5rem]">
            <div className="pointer-events-none absolute inset-0 dot-grid opacity-40" />
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-limepop/15 blur-[90px]" />
            <div className="pointer-events-none absolute -left-24 -bottom-24 h-72 w-72 rounded-full bg-skyblue/20 blur-[90px]" />
            <div className="relative z-10">{inner}</div>
          </div>
        </div>
      </section>
    );
  }
  return (
    <section className="px-2 pt-24 sm:px-3 sm:pt-28">
      <div className="mx-auto max-w-[1440px]">
        <div className="relative overflow-hidden rounded-[2rem] border border-[#e5e5d9] bg-white sm:rounded-[2.5rem]">
          <div className="pointer-events-none absolute inset-0 dot-grid-dark opacity-60 [mask-image:radial-gradient(ellipse_at_top,black,transparent_75%)]" />
          <div className="relative z-10">{inner}</div>
        </div>
      </div>
    </section>
  );
}

export function CTASection({
  eyebrow = "Let's build together",
  title = (
    <>
      Ready to build your <span className="italic">digital future?</span>
    </>
  ),
  text = "Let's discuss how our AI automation and custom software development expertise can transform your business vision into a reality.",
  primary = { label: "Get started", to: "/contact" },
  secondary = { label: "View work", to: "/case-studies" },
}: {
  eyebrow?: string;
  title?: React.ReactNode;
  text?: string;
  primary?: { label: string; to: string };
  secondary?: { label: string; to: string };
}) {
  return (
    <section className="px-2 pb-3 pt-4 sm:px-3">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <SkyPanel className="px-5 py-14 text-center sm:px-10 sm:py-16">
            <div className="mx-auto max-w-2xl">
              <span className="eyebrow eyebrow-light justify-center">{eyebrow}</span>
              <h2 className="mt-4 font-headline text-3xl font-bold leading-[1.06] tracking-tight text-white sm:text-4xl lg:text-5xl">{title}</h2>
              <p className="mx-auto mt-4 max-w-xl text-[13px] font-medium leading-relaxed text-white/75 sm:text-sm">{text}</p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <Link to={primary.to} className="group inline-flex items-center gap-2 rounded-full bg-limepop py-2 pl-7 pr-2 text-[11px] font-extrabold uppercase tracking-[0.14em] text-ink shadow-xl transition-all hover:-translate-y-0.5 hover:bg-white active:scale-95">
                  {primary.label}
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-limepop transition-transform group-hover:rotate-45"><Icon name="arrow_forward" className="text-base" /></span>
                </Link>
                <Link to={secondary.to} className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-7 py-3.5 text-[11px] font-extrabold uppercase tracking-[0.14em] text-white backdrop-blur transition-all hover:-translate-y-0.5 hover:bg-white/20">
                  {secondary.label}
                </Link>
              </div>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[9px] font-bold uppercase tracking-[0.18em] text-white/60">
                <span className="flex items-center gap-1.5"><Icon name="verified" className="text-sm text-limepop" /> ISO-standard credentialing</span>
                <span className="flex items-center gap-1.5"><Icon name="schedule" className="text-sm text-limepop" /> 24h response sync</span>
                <span className="flex items-center gap-1.5"><Icon name="public" className="text-sm text-limepop" /> Jaipur · Global delivery</span>
              </div>
            </div>
          </SkyPanel>
        </Reveal>
      </div>
    </section>
  );
}

/* --------------------------------- overlays -------------------------------- */

export function Modal({
  open,
  onClose,
  children,
  title,
  wide,
}: {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
  title?: string;
  wide?: boolean;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[300] flex items-end justify-center p-2 sm:items-center" role="dialog" aria-modal="true" aria-label={title}>
      <button aria-label="Close dialog" className="absolute inset-0 bg-ink/55 backdrop-blur-sm" onClick={onClose} />
      <div className={cn("relative z-10 max-h-[92vh] w-full overflow-y-auto rounded-[1.75rem] bg-white shadow-2xl", wide ? "sm:max-w-3xl" : "sm:max-w-lg")}>
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 bg-white/95 px-6 py-4 backdrop-blur">
          <span className="font-headline text-base font-bold tracking-tight text-ink">{title}</span>
          <button onClick={onClose} aria-label="Close" className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-white transition hover:rotate-90">
            <Icon name="close" className="text-lg" />
          </button>
        </div>
        <div className="px-6 pb-7 sm:px-7">{children}</div>
      </div>
    </div>
  );
}

export function Accordion({ items, defaultOpen = 0 }: { items: { q: string; a: string }[]; defaultOpen?: number }) {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  return (
    <div className="space-y-2.5">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q} className={cn("overflow-hidden rounded-2xl border bg-white transition-all", isOpen ? "border-ink/60 shadow-lg" : "border-[#e5e5d9]")}>
            <button onClick={() => setOpen(isOpen ? null : i)} aria-expanded={isOpen} className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left">
              <span className="font-headline text-[14px] font-bold text-ink sm:text-[15px]">{item.q}</span>
              <span className={cn("flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300", isOpen ? "rotate-45 bg-ink text-limepop" : "bg-surface-container text-ink")}>
                <Icon name="add" className="text-lg" />
              </span>
            </button>
            <div className={cn("grid transition-all duration-300", isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}>
              <div className="overflow-hidden">
                <p className="max-w-3xl px-5 pb-5 text-[13px] leading-relaxed text-on-surface-variant">{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ------------------------------- toast system ------------------------------ */

const ToastCtx = createContext<(message: string) => void>(() => {});
export const useToast = () => useContext(ToastCtx);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toast, setToast] = useState<{ id: number; message: string } | null>(null);
  const show = (message: string) => {
    setToast({ id: Date.now(), message });
    window.setTimeout(() => setToast((t) => (t && Date.now() - t.id > 2600 ? null : t)), 3400);
  };
  return (
    <ToastCtx.Provider value={show}>
      {children}
      <div className="pointer-events-none fixed bottom-24 left-1/2 z-[400] w-[calc(100%-2rem)] max-w-sm -translate-x-1/2">
        {toast && (
          <div key={toast.id} className="pointer-events-auto flex items-center gap-3 rounded-2xl bg-ink px-5 py-4 text-[13px] font-semibold text-white shadow-2xl">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-limepop text-ink"><Icon name="check" className="text-base" /></span>
            {toast.message}
          </div>
        )}
      </div>
    </ToastCtx.Provider>
  );
}

/* --------------------------------- inputs --------------------------------- */

export function Field({
  label,
  children,
  hint,
  error,
}: {
  label: string;
  children: React.ReactNode;
  hint?: string;
  error?: string;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-[9px] font-extrabold uppercase tracking-[0.2em] text-on-surface-variant/70">{label}</span>
      {children}
      {error ? <span className="mt-1.5 block text-[11px] font-semibold text-red-600">{error}</span> : hint ? <span className="mt-1.5 block text-[11px] text-on-surface-variant/50">{hint}</span> : null}
    </label>
  );
}

export const inputClass =
  "w-full rounded-2xl border border-[#d9d9ce] bg-white px-4 py-3.5 text-sm font-medium text-ink outline-none transition placeholder:text-on-surface-variant/40 focus:border-skyblue/60 focus:ring-4 focus:ring-skyblue/10";
