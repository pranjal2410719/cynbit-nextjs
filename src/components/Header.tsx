"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Icon, Link } from "@/components/ui";
import { cn } from "@/utils/cn";

type MenuItem = { label: string; desc: string; icon: string; to: string };
type MenuGroup = { label: string; badge?: string; items: MenuItem[] };

const menus: Record<string, MenuGroup> = {
  company: {
    label: "Company",
    items: [
      { label: "Our Story", desc: "The vision behind Cynbit.", icon: "history_edu", to: "/story" },
      { label: "Our Team", desc: "Meet the architects.", icon: "groups", to: "/team" },
      { label: "Careers", desc: "Join the revolution.", icon: "work", to: "/careers" },
      { label: "Social Impact", desc: "Our global footprint.", icon: "public", to: "/impact" },
    ],
  },
  expertise: {
    label: "Expertise",
    items: [
      { label: "Services Hub", desc: "Tailored tech solutions.", icon: "terminal", to: "/services" },
      { label: "Product Suite", desc: "Next-gen toolkits.", icon: "inventory_2", to: "/products" },
      { label: "Case Studies", desc: "Real-world results.", icon: "auto_graph", to: "/case-studies" },
      { label: "Navigation Map", desc: "Every page, one directory.", icon: "account_tree", to: "/navigation" },
    ],
  },
  bitelevate: {
    label: "BitElevate",
    badge: "Cohort open",
    items: [
      { label: "The Ecosystem", desc: "Unstructured learning.", icon: "school", to: "/bitelevate" },
      { label: "Learning Paths", desc: "Architect your future.", icon: "route", to: "/bitelevate/paths" },
      { label: "Student Diaries", desc: "Real stories. Raw journeys.", icon: "auto_stories", to: "/diaries" },
      { label: "Verify Credential", desc: "Check a certificate.", icon: "verified", to: "/verify" },
    ],
  },
};

export default function Header() {
  const path = usePathname() || "/";
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [mobileSection, setMobileSection] = useState<string | null>("company");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(h > 0 ? (window.scrollY / h) * 100 : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenMenu(null);
  }, [path]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isActive = (to: string) => (to === "/" ? path === "/" : path === to || path.startsWith(to + "/"));

  return (
    <>
      <div className="fixed inset-x-0 top-0 z-[110] h-[3px] bg-transparent">
        <div className="h-full bg-gradient-to-r from-limepop via-limedeep to-skyblue transition-[width] duration-150" style={{ width: `${progress}%` }} />
      </div>
      <header className="fixed inset-x-0 top-0 z-[100]">
        <div className="mx-auto max-w-[1440px] px-2 pt-2.5 sm:px-3 sm:pt-3">
          <nav
            onMouseLeave={() => setOpenMenu(null)}
            className={cn(
              "glass-nav relative flex items-center justify-between gap-2 rounded-full border py-2 pl-4 pr-2 transition-shadow duration-300 sm:pl-5",
              scrolled ? "border-ink/10 shadow-[0_16px_50px_-24px_rgba(18,20,14,0.4)]" : "border-white/60 shadow-[0_10px_36px_-24px_rgba(18,20,14,0.35)]"
            )}
          >
            <Link to="/" className="flex shrink-0 items-center transition-transform hover:scale-[1.03]" aria-label="Cynbit Technologies home">
              <Image src="/logo.svg" alt="Cynbit Technologies" width={120} height={32} priority className="h-7 w-auto sm:h-8" />
            </Link>

            <div className="hidden items-center gap-0.5 lg:flex">
              {Object.entries(menus).map(([key, menu]) => (
                <div key={key} className="relative" onMouseEnter={() => setOpenMenu(key)}>
                  <button
                    onClick={() => setOpenMenu(openMenu === key ? null : key)}
                    aria-expanded={openMenu === key}
                    className={cn(
                      "flex items-center gap-1 rounded-full px-3.5 py-2.5 text-[10px] font-extrabold uppercase tracking-[0.14em] transition-colors",
                      openMenu === key ? "bg-ink text-white" : "text-ink/60 hover:bg-ink/5 hover:text-ink"
                    )}
                  >
                    {menu.label}
                    <Icon name="expand_more" className={cn("text-sm transition-transform duration-300", openMenu === key && "rotate-180")} />
                  </button>
                  <div
                    className={cn(
                      "absolute left-1/2 top-full w-[21rem] -translate-x-1/2 pt-3 transition-all duration-200",
                      openMenu === key ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"
                    )}
                  >
                    <div className="overflow-hidden rounded-[1.5rem] border border-ink/10 bg-white p-2 shadow-[0_30px_70px_-28px_rgba(18,20,14,0.4)]">
                      <div className="flex items-center justify-between px-4 pb-1.5 pt-2">
                        <span className="text-[8px] font-extrabold uppercase tracking-[0.24em] text-ink/40">{menu.label}</span>
                        {menu.badge && <span className="rounded-full bg-limepop px-2 py-0.5 text-[7.5px] font-extrabold uppercase tracking-widest text-ink">{menu.badge}</span>}
                      </div>
                      {menu.items.map((item) => (
                        <Link
                          key={item.to}
                          to={item.to}
                          className="group/link flex items-center gap-3 rounded-2xl p-2.5 transition-colors hover:bg-surface"
                        >
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-surface text-ink transition-colors group-hover/link:bg-ink group-hover/link:text-limepop">
                            <Icon name={item.icon} className="text-lg" />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block text-[12.5px] font-bold text-ink">{item.label}</span>
                            <span className="block truncate text-[10px] font-medium text-ink/45">{item.desc}</span>
                          </span>
                          <Icon name="arrow_outward" className="text-sm text-ink/15 transition group-hover/link:text-ink" />
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
              <Link to="/blog" className={cn("rounded-full px-3.5 py-2.5 text-[10px] font-extrabold uppercase tracking-[0.14em] transition-colors", isActive("/blog") ? "bg-ink text-white" : "text-ink/60 hover:bg-ink/5 hover:text-ink")}>Blog</Link>
              <Link to="/contact" className={cn("rounded-full px-3.5 py-2.5 text-[10px] font-extrabold uppercase tracking-[0.14em] transition-colors", isActive("/contact") ? "bg-ink text-white" : "text-ink/60 hover:bg-ink/5 hover:text-ink")}>Contact</Link>
            </div>

            <div className="flex items-center gap-2">
              <Link to="/contact" className="group hidden items-center gap-2 rounded-full bg-limepop py-1.5 pl-5 pr-1.5 text-[10px] font-extrabold uppercase tracking-[0.14em] text-ink shadow-md transition-all hover:-translate-y-0.5 hover:shadow-lg sm:inline-flex">
                Get started
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ink text-limepop transition-transform group-hover:rotate-45"><Icon name="arrow_forward" className="text-sm" /></span>
              </Link>
              <button
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileOpen}
                onClick={() => setMobileOpen((v) => !v)}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-ink text-white transition hover:bg-skydeep lg:hidden"
              >
                <Icon name={mobileOpen ? "close" : "menu"} className="text-xl" />
              </button>
            </div>
          </nav>

          {/* mobile panel */}
          <div className={cn("overflow-hidden transition-all duration-300 lg:hidden", mobileOpen ? "mt-2 max-h-[calc(100vh-120px)] opacity-100" : "max-h-0 opacity-0")}>
            <div className="max-h-[calc(100vh-120px)] overflow-y-auto rounded-[1.75rem] border border-ink/10 bg-white/95 p-3 shadow-2xl backdrop-blur-xl">
              {Object.entries(menus).map(([key, menu]) => {
                const isOpen = mobileSection === key;
                return (
                  <div key={key} className="overflow-hidden rounded-2xl">
                    <button onClick={() => setMobileSection(isOpen ? null : key)} className={cn("flex w-full items-center justify-between rounded-2xl px-4 py-3.5 text-left transition", isOpen ? "bg-ink text-white" : "hover:bg-surface")}>
                      <span className="flex items-center gap-2 font-headline text-[15px] font-bold">
                        {menu.label}
                        {menu.badge && <span className="rounded-full bg-limepop px-2 py-0.5 text-[7px] font-extrabold uppercase tracking-widest text-ink">{menu.badge}</span>}
                      </span>
                      <Icon name={isOpen ? "remove" : "add"} className="text-lg" />
                    </button>
                    <div className={cn("grid transition-all duration-300", isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
                      <div className="overflow-hidden">
                        <div className="space-y-0.5 px-1.5 py-2">
                          {menu.items.map((item) => (
                            <Link key={item.to} to={item.to} className="flex items-center gap-3 rounded-xl px-2.5 py-2.5 transition hover:bg-surface">
                              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-surface text-ink"><Icon name={item.icon} className="text-base" /></span>
                              <span className="text-[13px] font-bold">{item.label}</span>
                              <Icon name="arrow_forward" className="ml-auto text-sm text-ink/20" />
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
              <div className="grid grid-cols-2 gap-2 px-1 pb-1 pt-2">
                <Link to="/blog" className="flex items-center justify-center gap-2 rounded-2xl bg-surface px-4 py-3.5 font-headline text-[13px] font-bold"><Icon name="auto_stories" className="text-base" /> Blog</Link>
                <Link to="/contact" className="flex items-center justify-center gap-2 rounded-2xl bg-surface px-4 py-3.5 font-headline text-[13px] font-bold"><Icon name="alternate_email" className="text-base" /> Contact</Link>
              </div>
              <Link to="/contact" className="mt-2 flex w-full items-center justify-center gap-2 rounded-2xl bg-limepop px-6 py-4 text-[11px] font-extrabold uppercase tracking-[0.16em] text-ink">
                Get started now <Icon name="arrow_forward" className="text-base" />
              </Link>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
