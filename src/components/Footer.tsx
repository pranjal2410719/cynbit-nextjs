"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { footerColumns } from "@/data";
import { Icon, Link, useToast } from "@/components/ui";
import { cn } from "@/utils/cn";

function Social({ name }: { name: "linkedin" | "instagram" | "facebook" | "x" }) {
  const paths: Record<string, string> = {
    linkedin: "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm6 0h3.8v1.7h.05c.53-.95 1.83-1.95 3.77-1.95 4.03 0 4.78 2.5 4.78 5.76V21h-4v-5.6c0-1.34-.02-3.06-1.9-3.06-1.9 0-2.19 1.46-2.19 2.97V21H9V9Z",
    instagram: "M12 2.2c3.2 0 3.58.01 4.85.07 1.17.05 1.96.24 2.65.51.71.28 1.31.65 1.91 1.25.6.6.97 1.2 1.25 1.91.27.69.46 1.48.51 2.65.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.24 1.96-.51 2.65-.28.71-.65 1.31-1.25 1.91-.6.6-1.2.97-1.91 1.25-.69.27-1.48.46-2.65.51-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.96-.24-2.65-.51a5.3 5.3 0 0 1-1.91-1.25 5.3 5.3 0 0 1-1.25-1.91c-.27-.69-.46-1.48-.51-2.65C2.21 15.58 2.2 15.2 2.2 12s.01-3.58.07-4.85c.05-1.17.24-1.96.51-2.65.28-.71.65-1.31 1.25-1.91.6-.6 1.2-.97 1.91-1.25.69-.27 1.48-.46 2.65-.51C8.42 2.21 8.8 2.2 12 2.2Zm0 1.8c-3.15 0-3.48.01-4.7.07-.94.04-1.45.2-1.79.33-.45.17-.77.38-1.11.72-.34.34-.55.66-.72 1.11-.13.34-.29.85-.33 1.79-.06 1.22-.07 1.55-.07 4.7s.01 3.48.07 4.7c.04.94.2 1.45.33 1.79.17.45.38.77.72 1.11.34.34.66.55 1.11.72.34.13.85.29 1.79.33 1.22.06 1.55.07 4.7.07s3.48-.01 4.7-.07c.94-.04 1.45-.2 1.79-.33.45-.17.77-.38 1.11-.72.34-.34.55-.66.72-1.11.13-.34.29-.85.33-1.79.06-1.22.07-1.55.07-4.7s-.01-3.48-.07-4.7c-.04-.94-.2-1.45-.33-1.79a2.98 2.98 0 0 0-.72-1.11 2.98 2.98 0 0 0-1.11-.72c-.34-.13-.85-.29-1.79-.33-1.22-.06-1.55-.07-4.7-.07Zm0 3.06a4.94 4.94 0 1 1 0 9.88 4.94 4.94 0 0 1 0-9.88Zm0 1.8a3.14 3.14 0 1 0 0 6.28 3.14 3.14 0 0 0 0-6.28Zm5.14-3.24a1.15 1.15 0 1 1 0 2.3 1.15 1.15 0 0 1 0-2.3Z",
    facebook: "M14 9h3V5.5h-3c-2.49 0-4.5 2.01-4.5 4.5v2H7V16h2.5v6H14v-6h3l.5-4H14V9.7c0-.4.3-.7.7-.7H14Z",
    x: "M18.9 2H22l-7.2 8.2L23.3 22h-6.6l-5.2-6.8L5.6 22H2.5l7.7-8.8L2 2h6.8l4.7 6.2L18.9 2Zm-1.1 18h1.7L7.1 3.8H5.3L17.8 20Z",
  };
  const hrefs = {
    linkedin: "https://www.linkedin.com/company/cynbit-in/",
    instagram: "https://www.instagram.com/cynbit.in/",
    facebook: "https://www.facebook.com/people/Cynbit-Technologies/61557066036732/",
    x: "https://x.com/Cynbit_in",
  };
  return (
    <a href={hrefs[name]} target="_blank" rel="noopener noreferrer" aria-label={name} className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white/70 transition-all hover:-translate-y-1 hover:bg-limepop hover:text-ink">
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true"><path d={paths[name]} /></svg>
    </a>
  );
}

export function CookieSettings() {
  return (
    <button onClick={() => window.dispatchEvent(new Event("cynbit:cookie-settings"))} className="transition hover:text-limepop">
      Cookie Settings
    </button>
  );
}

export function Footer() {
  const toast = useToast();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const subscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      setError("Enter a valid email address.");
      return;
    }
    setError("");
    setDone(true);
    toast("You're on the weekly briefing list.");
    setEmail("");
  };

  return (
    <footer className="px-2 pb-2 pt-2 sm:px-3 sm:pb-3">
      <div className="relative mx-auto max-w-[1440px] overflow-hidden rounded-[2rem] bg-ink px-5 pb-6 pt-10 text-white sm:rounded-[2.5rem] sm:px-8 sm:pt-12">
        <div className="pointer-events-none absolute inset-0 dot-grid opacity-30" />
        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-limepop/10 blur-[90px]" />
        <div className="relative z-10">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Link to="/" className="inline-flex items-center rounded-full bg-white px-4 py-2.5 transition-transform hover:scale-[1.03]">
                <Image src="/logo.svg" alt="Cynbit Technologies" width={120} height={28} className="h-7 w-auto" />
              </Link>
              <p className="mt-5 max-w-xs text-[13px] font-medium leading-relaxed text-white/55">
                Architecting the digital future with autonomous AI agents, custom software, and scalable business platforms.
              </p>
              <div className="mt-6 flex items-center gap-2">
                <Social name="linkedin" /><Social name="instagram" /><Social name="facebook" /><Social name="x" />
              </div>
              <div className="mt-6 space-y-2 text-[12px] font-semibold text-white/70">
                <a href="mailto:opportunities@cynbit.in" className="flex items-center gap-2.5 transition hover:text-limepop"><span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/10"><Icon name="mail" className="text-sm" /></span>opportunities@cynbit.in</a>
                <a href="tel:+918947962667" className="flex items-center gap-2.5 transition hover:text-limepop"><span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/10"><Icon name="call" className="text-sm" /></span>+91 89479 62667</a>
                <div className="flex items-center gap-2.5 text-white/55"><span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/10"><Icon name="location_on" className="text-sm" /></span>32/115 Pratap Nagar, Jaipur 302033</div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-5">
              {footerColumns.map((col) => (
                <div key={col.title}>
                  <h3 className="text-[9px] font-extrabold uppercase tracking-[0.24em] text-limepop/70">{col.title}</h3>
                  <ul className="mt-4 space-y-2.5">
                    {col.links.map((l) => (
                      <li key={l.href}><Link to={l.href} className="text-[12.5px] font-semibold text-white/60 transition hover:text-limepop">{l.label}</Link></li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="lg:col-span-3">
              <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.05] p-5">
                <div className="flex items-center gap-2 text-[9px] font-extrabold uppercase tracking-[0.22em] text-limepop"><Icon name="send" className="text-sm" /> Weekly briefing</div>
                <h3 className="mt-2.5 font-headline text-lg font-bold leading-tight">Join 25k+ architects of the future.</h3>
                {done ? (
                  <div className="mt-4 flex items-center gap-2 rounded-xl bg-limepop/15 px-4 py-3 text-[12px] font-bold text-limepop"><Icon name="check_circle" fill className="text-base" /> Subscribed. See you Friday.</div>
                ) : (
                  <form onSubmit={subscribe} className="mt-4" noValidate>
                    <div className="flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] p-1.5 pl-4">
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => { setEmail(e.target.value); setError(""); }}
                        placeholder="you@company.com"
                        aria-label="Email address"
                        className="w-full bg-transparent text-[12px] font-semibold text-white outline-none placeholder:text-white/30"
                      />
                      <button type="submit" aria-label="Subscribe" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-limepop text-ink transition hover:bg-white"><Icon name="arrow_forward" className="text-base" /></button>
                    </div>
                    {error && <p className="mt-1.5 text-[10px] font-semibold text-red-300">{error}</p>}
                  </form>
                )}
                <p className="mt-3 text-[9px] leading-relaxed text-white/35">Zero spam. By subscribing you agree to our <Link to="/privacy" className="underline underline-offset-2 hover:text-limepop">Privacy Policy</Link>.</p>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-5 text-[10.5px] font-medium text-white/40 md:flex-row">
            <p>© 2026 Cynbit Technologies. <span className="text-white/60">Engineered for Optimism.</span></p>
            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
              <Link to="/terms" className="transition hover:text-limepop">Terms</Link>
              <Link to="/cookies" className="transition hover:text-limepop">Cookies</Link>
              <CookieSettings />
              <Link to="/navigation" className="flex items-center gap-1 transition hover:text-limepop">Navigation <Icon name="open_in_new" className="text-xs" /></Link>
            </div>
          </div>
        </div>
        <div className="pointer-events-none relative z-0 select-none overflow-hidden" aria-hidden="true">
          <div className="-mb-[0.24em] text-center font-headline text-[19vw] font-bold leading-none tracking-tighter text-white/[0.05] lg:text-[13rem]">cynbit</div>
        </div>
      </div>
    </footer>
  );
}

export function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const [manage, setManage] = useState(false);
  const [analytics, setAnalytics] = useState(true);
  const [preferences, setPreferences] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem("cynbit:cookies");
    if (!stored) {
      const timer = window.setTimeout(() => setVisible(true), 1400);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, []);

  useEffect(() => {
    const open = () => { setManage(true); setVisible(true); };
    window.addEventListener("cynbit:cookie-settings", open);
    return () => window.removeEventListener("cynbit:cookie-settings", open);
  }, []);

  const save = (choice: { analytics: boolean; preferences: boolean }) => {
    localStorage.setItem("cynbit:cookies", JSON.stringify(choice));
    setVisible(false);
    setManage(false);
  };

  if (!visible) return null;
  return (
    <div className="fixed bottom-24 left-4 z-[210] w-[calc(100%-2rem)] max-w-[23rem] sm:bottom-6 sm:left-6">
      <div className="overflow-hidden rounded-[1.5rem] border border-ink/10 bg-white/95 shadow-[0_24px_70px_-24px_rgba(18,20,14,0.4)] backdrop-blur-xl">
        <div className="p-5">
          <div className="flex items-start gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-limepop text-ink"><Icon name="cookie" /></span>
            <div>
              <h3 className="font-headline text-[14px] font-bold">Your privacy, your call.</h3>
              <p className="mt-1 text-[11px] leading-relaxed text-ink/55">Essential cookies run this site; optional analytics help us improve it. Read our <Link to="/cookies" className="font-bold text-skydeep underline underline-offset-2">Cookie Policy</Link>.</p>
            </div>
          </div>
          {manage && (
            <div className="mt-4 space-y-2 rounded-xl bg-surface p-3">
              <div className="flex items-center justify-between"><span className="text-[11px] font-bold">Essential <span className="ml-1 text-[9px] font-medium text-ink/40">Always on</span></span><span className="rounded-full bg-ink px-2 py-0.5 text-[8px] font-extrabold uppercase tracking-wider text-limepop">Required</span></div>
              {[{ label: "Analytics", value: analytics, set: setAnalytics }, { label: "Preferences", value: preferences, set: setPreferences }].map((row) => (
                <div key={row.label} className="flex items-center justify-between py-1">
                  <span className="text-[11px] font-semibold text-ink/70">{row.label}</span>
                  <button type="button" role="switch" aria-checked={row.value} aria-label={row.label} onClick={() => row.set(!row.value)} className={cn("relative h-5 w-9 rounded-full transition", row.value ? "bg-ink" : "bg-ink/15")}>
                    <span className={cn("absolute top-0.5 h-4 w-4 rounded-full shadow transition-all", row.value ? "left-[1.15rem] bg-limepop" : "left-0.5 bg-white")} />
                  </button>
                </div>
              ))}
            </div>
          )}
          <div className="mt-4 flex flex-wrap gap-2">
            <button onClick={() => save({ analytics: true, preferences: true })} className="flex-1 rounded-full bg-ink px-4 py-2.5 text-[11px] font-extrabold text-white transition hover:bg-skydeep">Accept all</button>
            <button onClick={() => save({ analytics: false, preferences: true })} className="rounded-full border border-ink/15 px-4 py-2.5 text-[11px] font-bold transition hover:bg-surface">Essential only</button>
          </div>
          <div className="mt-2 flex items-center justify-between">
            <button onClick={() => setManage((m) => !m)} className="text-[10px] font-bold text-ink/50 underline underline-offset-2 hover:text-ink">{manage ? "Hide options" : "Manage preferences"}</button>
            {manage && <button onClick={() => save({ analytics, preferences })} className="text-[10px] font-extrabold text-skydeep hover:underline">Save choices</button>}
          </div>
        </div>
      </div>
    </div>
  );
}

export function FloatingTools() {
  const [showTop, setShowTop] = useState(false);
  const [chat, setChat] = useState(false);
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 560);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div className="fixed bottom-5 right-4 z-[190] flex flex-col items-end gap-2.5 sm:bottom-7 sm:right-6">
      {chat && (
        <div className="mb-1 w-[calc(100vw-2rem)] max-w-[19rem] overflow-hidden rounded-[1.5rem] border border-ink/10 bg-white shadow-2xl">
          <div className="flex items-center justify-between bg-ink px-4 py-3.5 text-white">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-limepop text-ink"><Icon name="hub" className="text-base" /></span>
              <div><div className="text-[12px] font-extrabold">Cynbit Concierge</div><div className="flex items-center gap-1 text-[8px] font-semibold uppercase tracking-widest text-white/50"><span className="h-1.5 w-1.5 rounded-full bg-limepop" /> Online now</div></div>
            </div>
            <button onClick={() => setChat(false)} aria-label="Close chat" className="text-white/60 hover:text-white"><Icon name="close" className="text-base" /></button>
          </div>
          <div className="space-y-2 p-3">
            <p className="px-1 pb-1 text-[11px] leading-relaxed text-ink/55">Hi. Tell us what you're building and we'll route you to the right architect.</p>
            {[
              { label: "Start a project", icon: "rocket_launch", to: "/contact" },
              { label: "Explore BitElevate", icon: "school", to: "/bitelevate" },
              { label: "View case studies", icon: "analytics", to: "/case-studies" },
              { label: "Join the team", icon: "work", to: "/careers" },
            ].map((item) => (
              <Link key={item.to} to={item.to} onClick={() => setChat(false)} className="group flex items-center gap-3 rounded-xl bg-surface px-3 py-2.5 text-[11px] font-bold transition hover:bg-ink hover:text-white">
                <Icon name={item.icon} className="text-base" /> {item.label}
                <Icon name="arrow_forward" className="ml-auto text-sm opacity-40" />
              </Link>
            ))}
            <div className="flex gap-2 pt-1">
              <a href="tel:+918947962667" className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-ink/10 py-2 text-[10px] font-bold hover:bg-surface"><Icon name="call" className="text-sm" /> Call</a>
              <a href="mailto:opportunities@cynbit.in" className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-ink/10 py-2 text-[10px] font-bold hover:bg-surface"><Icon name="mail" className="text-sm" /> Email</a>
            </div>
          </div>
        </div>
      )}
      {showTop && !chat && (
        <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Back to top" className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/10 bg-white text-ink shadow-lg transition hover:-translate-y-1 hover:bg-ink hover:text-limepop">
          <Icon name="arrow_upward" className="text-lg" />
        </button>
      )}
      <button onClick={() => setChat((c) => !c)} aria-label="Open Cynbit concierge" className="flex h-12 w-12 items-center justify-center rounded-full bg-ink text-limepop shadow-xl transition-all hover:-translate-y-1 hover:bg-skydeep hover:text-white">
        <Icon name={chat ? "close" : "chat_bubble"} className="text-xl" fill={!chat} />
      </button>
    </div>
  );
}
