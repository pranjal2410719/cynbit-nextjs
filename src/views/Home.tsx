"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { bigStats, clients, domains, ecosystem, edge, heroTicker, process, testimonials } from "@/data";
import { CTASection, Chip, Counter, Icon, Link, Reveal, SectionHead, SkyPanel, Stars } from "@/components/ui";
import { cn } from "@/utils/cn";

/* ------------------------------ arc carousel ------------------------------ */

type ArcItem =
  | { kind: "stat"; icon: string; label: string; value: string; bars: number[]; tone: "blue" | "lime" }
  | { kind: "dark"; title: string; tag: string }
  | { kind: "photo"; value: string; label: string }
  | { kind: "chart"; title: string; line: string }
  | { kind: "ticket" }
  | { kind: "rating" };

const arcItems: ArcItem[] = [
  { kind: "stat", icon: "favorite", label: "Retention", value: "98%", bars: [40, 62, 50, 78, 66, 92], tone: "blue" },
  { kind: "dark", title: "Expertise that combines strategy, data & AI", tag: "Cynbit core" },
  { kind: "stat", icon: "group", label: "Active users", value: "50k+", bars: [55, 48, 70, 60, 85, 96], tone: "lime" },
  { kind: "photo", value: "1k+", label: "Interns graduated" },
  { kind: "chart", title: "Intelligence in every decision", line: "2,38 14,34 26,36 38,26 50,28 62,16 74,18 86,8" },
  { kind: "ticket" },
  { kind: "stat", icon: "bolt", label: "Uptime record", value: "99.9%", bars: [70, 76, 72, 84, 90, 95], tone: "blue" },
  { kind: "rating" },
];

function ArcCard({ item }: { item: ArcItem }) {
  if (item.kind === "dark") {
    return (
      <div className="w-full rounded-2xl bg-ink p-3.5 text-left shadow-2xl">
        <div className="text-[7px] font-extrabold uppercase tracking-[0.18em] text-limepop">{item.tag}</div>
        <div className="mt-1.5 font-headline text-[12px] font-bold leading-snug text-white">{item.title}</div>
        <div className="mt-2.5 flex items-center gap-1"><span className="h-1 w-8 rounded-full bg-limepop" /><span className="h-1 w-4 rounded-full bg-white/20" /></div>
      </div>
    );
  }
  if (item.kind === "photo") {
    return (
      <div className="relative h-36 w-full overflow-hidden rounded-2xl shadow-2xl">
        <Image src="/team/mohak.jpg" alt="" aria-hidden="true" fill sizes="220px" className="object-cover object-top" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
        <div className="absolute bottom-2.5 left-3 right-3 text-left"><div className="font-headline text-lg font-bold text-white">{item.value}</div><div className="text-[7.5px] font-bold uppercase tracking-widest text-white/70">{item.label}</div></div>
      </div>
    );
  }
  if (item.kind === "chart") {
    return (
      <div className="w-full rounded-2xl bg-white p-3.5 text-left shadow-2xl">
        <div className="text-[8px] font-bold leading-snug text-ink/70">{item.title}</div>
        <svg viewBox="0 0 88 46" className="mt-2 h-12 w-full" aria-hidden="true">
          <defs><linearGradient id="arcfill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#2f8fff" stopOpacity="0.5" /><stop offset="100%" stopColor="#2f8fff" stopOpacity="0" /></linearGradient></defs>
          <polygon points={`2,44 ${item.line} 86,44`} fill="url(#arcfill)" />
          <polyline points={item.line} fill="none" stroke="#0b63e5" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    );
  }
  if (item.kind === "ticket") {
    return (
      <div className="w-full rounded-2xl bg-white p-3.5 text-left shadow-2xl">
        <div className="flex items-center gap-2"><span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500 text-white"><Icon name="check" className="text-xs" /></span><span className="text-[9px] font-extrabold text-ink">PR #42 merged</span></div>
        <div className="mt-2.5 space-y-1.5">
          <div className="h-1.5 w-full rounded-full bg-ink/10"><div className="h-full w-4/5 rounded-full bg-emerald-500" /></div>
          <div className="h-1.5 w-full rounded-full bg-ink/10"><div className="h-full w-3/5 rounded-full bg-skyblue" /></div>
        </div>
        <div className="mt-2.5 text-[7.5px] font-bold uppercase tracking-widest text-ink/40">Senior review · passed</div>
      </div>
    );
  }
  if (item.kind === "rating") {
    return (
      <div className="w-full rounded-2xl bg-white p-3.5 text-left shadow-2xl">
        <div className="font-headline text-2xl font-bold text-ink">4.9<span className="text-sm text-ink/40">/5</span></div>
        <Stars className="mt-1" />
        <div className="mt-1.5 text-[7.5px] font-bold uppercase tracking-widest text-ink/40">40+ client reviews</div>
      </div>
    );
  }
  return (
    <div className="w-full rounded-2xl bg-white p-3.5 text-left shadow-2xl">
      <div className="flex items-center gap-2">
        <span className={cn("flex h-7 w-7 items-center justify-center rounded-lg", item.tone === "blue" ? "bg-skyblue text-white" : "bg-limepop text-ink")}><Icon name={item.icon} className="text-sm" /></span>
        <span className="text-[8px] font-extrabold uppercase tracking-widest text-ink/45">{item.label}</span>
      </div>
      <div className="mt-2 font-headline text-[26px] font-bold leading-none text-ink">{item.value}</div>
      <div className="mt-2.5 flex h-8 items-end gap-1">
        {item.bars.map((h, i) => (
          <div key={i} className={cn("w-full rounded-sm", i >= item.bars.length - 2 ? (item.tone === "blue" ? "bg-skyblue" : "bg-limedeep") : "bg-ink/10")} style={{ height: `${h}%` }} />
        ))}
      </div>
    </div>
  );
}

function ArcCarousel() {
  const count = arcItems.length;
  const step = 360 / count;
  const [angle, setAngle] = useState(0);
  const interactRef = useRef(0);
  const dragRef = useRef<{ x: number; a: number } | null>(null);

  useEffect(() => {
    const t = setInterval(() => {
      if (Date.now() - interactRef.current < 5000) return;
      setAngle((a) => a - step);
    }, 3400);
    return () => clearInterval(t);
  }, [step]);

  return (
    <div className="relative">
      <div
        className="relative mx-auto h-[290px] max-w-4xl cursor-grab select-none active:cursor-grabbing sm:h-[330px]"
        style={{ perspective: "1400px" }}
        onPointerDown={(e) => { dragRef.current = { x: e.clientX, a: angle }; interactRef.current = Date.now(); (e.target as HTMLElement).setPointerCapture?.(e.pointerId); }}
        onPointerMove={(e) => {
          if (!dragRef.current) return;
          setAngle(dragRef.current.a + (e.clientX - dragRef.current.x) * 0.3);
          interactRef.current = Date.now();
        }}
        onPointerUp={() => { dragRef.current = null; }}
        onPointerLeave={() => { dragRef.current = null; }}
        role="img"
        aria-label="Rotating showcase of Cynbit outcomes and product snapshots"
      >
        <div className="preserve-3d absolute inset-0 transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)]" style={{ transform: `rotateY(${angle}deg)` }}>
          {arcItems.map((item, i) => {
            const rel = ((((i * step + angle) % 360) + 360) % 360) * (Math.PI / 180);
            const facing = (Math.cos(rel) + 1) / 2;
            return (
              <div
                key={i}
                className="absolute left-1/2 top-1/2 w-[148px] sm:w-[168px]"
                style={{
                  transform: `translate(-50%,-50%) rotateY(${i * step}deg) translateZ(300px) scale(${0.84 + facing * 0.16})`,
                  opacity: 0.3 + facing * 0.7,
                  zIndex: Math.round(facing * 100),
                }}
              >
                <ArcCard item={item} />
              </div>
            );
          })}
        </div>
      </div>
      <div className="mt-1 flex items-center justify-center gap-3">
        <button onClick={() => { setAngle((a) => a + step); interactRef.current = Date.now(); }} aria-label="Previous cards" className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur transition hover:bg-white hover:text-ink"><Icon name="arrow_back" className="text-base" /></button>
        <div className="flex items-center gap-1.5">
          {arcItems.map((_, i) => {
            const front = Math.round((((-angle % 360) + 360) % 360) / step) % count;
            return <span key={i} className={cn("h-1.5 rounded-full transition-all", i === front ? "w-5 bg-limepop" : "w-1.5 bg-white/35")} />;
          })}
        </div>
        <button onClick={() => { setAngle((a) => a - step); interactRef.current = Date.now(); }} aria-label="Next cards" className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur transition hover:bg-white hover:text-ink"><Icon name="arrow_forward" className="text-base" /></button>
      </div>
    </div>
  );
}

/* --------------------------------- pieces --------------------------------- */

function BentoQuote() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % testimonials.length), 5000);
    return () => clearInterval(t);
  }, []);
  const t = testimonials[i];
  return (
    <div key={i}>
      <div className="flex -space-x-2">
        {["MS", "AU", "DN", "+"].map((a, ai) => (
          <span key={ai} className={cn("flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#ecece4] text-[9px] font-extrabold", ai === 3 ? "bg-ink text-limepop" : "bg-white text-ink")}>{a}</span>
        ))}
      </div>
      <p className="mt-3 font-headline text-[15px] font-semibold leading-snug text-ink">“{t.quote}”</p>
      <div className="mt-2 text-[10px] font-bold uppercase tracking-widest text-ink/45">{t.name} · {t.type}</div>
    </div>
  );
}

function ProcessBlock() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setActive((a) => (a + 1) % process.length), 6000);
    return () => clearInterval(t);
  }, []);
  const step = process[active];
  return (
    <div className="mt-10 grid gap-4 lg:grid-cols-12">
      <div className="space-y-2 lg:col-span-5">
        {process.map((p, i) => (
          <button
            key={p.num}
            onClick={() => setActive(i)}
            className={cn("flex w-full items-center gap-4 rounded-2xl border px-4 py-3.5 text-left transition-all", i === active ? "border-ink bg-ink text-white shadow-xl" : "border-[#e5e5d9] bg-white hover:border-ink/30")}
          >
            <span className={cn("font-headline text-[11px] font-extrabold", i === active ? "text-limepop" : "text-ink/30")}>{p.num}</span>
            <span className="flex-1 font-headline text-[14px] font-bold">{p.title}</span>
            <span className={cn("flex h-8 w-8 items-center justify-center rounded-full", i === active ? "bg-limepop text-ink" : "bg-surface text-ink/40")}><Icon name={p.icon} className="text-base" /></span>
          </button>
        ))}
      </div>
      <div className="lg:col-span-7">
        <div key={active} className="card flex h-full flex-col p-6 sm:p-8">
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-limepop px-3 py-1.5 text-[9px] font-extrabold uppercase tracking-widest text-ink">{step.duration}</span>
            <span className="text-[10px] font-bold text-ink/35">Step {step.num} / 06</span>
          </div>
          <h3 className="mt-5 font-headline text-2xl font-bold tracking-tight sm:text-3xl">{step.title}</h3>
          <p className="mt-3 max-w-xl text-[13.5px] leading-relaxed text-ink/60">{step.text}</p>
          <div className="mt-6 flex items-center gap-3 rounded-2xl bg-surface p-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-ink text-limepop"><Icon name="deployed_code" /></span>
            <div><div className="text-[8px] font-extrabold uppercase tracking-[0.2em] text-ink/40">Deliverable</div><div className="text-[13px] font-bold">{step.deliverable}</div></div>
          </div>
          <div className="mt-6 h-1.5 overflow-hidden rounded-full bg-ink/10">
            <div className="h-full rounded-full bg-gradient-to-r from-skyblue to-limedeep transition-all duration-700" style={{ width: `${((active + 1) / process.length) * 100}%` }} />
          </div>
          <div className="mt-auto flex items-center justify-between pt-5 text-[10px] font-bold text-ink/40">
            <span className="flex items-center gap-1.5"><Icon name="verified" className="text-sm text-skyblue" /> System stability 99.9%</span>
            <Link to="/contact" className="flex items-center gap-1 font-extrabold uppercase tracking-widest text-ink hover:text-skyblue">Start here <Icon name="arrow_forward" className="text-sm" /></Link>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------- page ---------------------------------- */

export default function Home() {
  const [wordIndex, setWordIndex] = useState(0);
  const [wordVisible, setWordVisible] = useState(true);
  useEffect(() => {
    const t = setInterval(() => {
      setWordVisible(false);
      window.setTimeout(() => {
        setWordIndex((i) => (i + 1) % heroTicker.length);
        setWordVisible(true);
      }, 250);
    }, 3200);
    return () => clearInterval(t);
  }, []);

  return (
    <>
      {/* HERO */}
      <section className="px-2 pt-[92px] sm:px-3 sm:pt-[100px]">
        <div className="mx-auto max-w-[1440px]">
          <SkyPanel className="px-4 pb-10 pt-12 text-center sm:px-8 sm:pt-16">
            <Reveal>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-[9px] font-extrabold uppercase tracking-[0.2em] text-white backdrop-blur">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-limepop" /> The optimistic architect
              </div>
            </Reveal>
            <Reveal delay={90}>
              <h1 className="mx-auto mt-6 max-w-4xl font-headline text-[2.5rem] font-bold leading-[1.03] tracking-tight text-white sm:text-6xl lg:text-[4.6rem]">
                Architecting the future with
                <span className="mt-1 block h-[1.15em] overflow-hidden">
                  <span className={cn("block italic leading-[1.12] text-limepop transition-all duration-300", wordVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0")}>
                    {heroTicker[wordIndex]}
                  </span>
                </span>
              </h1>
            </Reveal>
            <Reveal delay={170}>
              <p className="mx-auto mt-5 max-w-xl text-[13px] font-medium leading-relaxed text-white/80 sm:text-[15px]">
                We help organizations unlock growth and efficiency through data-driven consulting, autonomous AI agents and intelligent automation.
              </p>
            </Reveal>
            <Reveal delay={230}>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <Link to="/case-studies" className="rounded-full border border-white/25 bg-[#0a3d91]/35 px-7 py-3.5 text-[11px] font-extrabold uppercase tracking-[0.14em] text-white backdrop-blur transition-all hover:-translate-y-0.5 hover:bg-white/20">
                  View work
                </Link>
                <Link to="/contact" className="group inline-flex items-center gap-2.5 rounded-full bg-limepop py-2 pl-7 pr-2 text-[11px] font-extrabold uppercase tracking-[0.14em] text-ink shadow-xl transition-all hover:-translate-y-0.5 hover:bg-white">
                  Get started
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-limepop transition-transform group-hover:rotate-45"><Icon name="arrow_forward" className="text-base" /></span>
                </Link>
              </div>
            </Reveal>
            <div className="mt-6"><ArcCarousel /></div>
            <div className="mt-4 flex flex-col items-center gap-1.5">
              <span className="text-[11px] font-semibold text-white/75">Rated 4.9/5 by 40+ clients</span>
              <Stars />
            </div>
          </SkyPanel>
        </div>
      </section>

      {/* LOGOS */}
      <section className="py-8">
        <div className="marquee-mask overflow-hidden">
          <div className="flex w-max animate-marquee items-center gap-10 pr-10">
            {[...clients, ...clients].map((client, i) => (
              <span key={`${client}-${i}`} className="flex shrink-0 items-center gap-2 text-[13px] font-bold text-ink/30 transition hover:text-ink">
                <Icon name={["bolt", "cloud", "storefront", "auto_graph", "school", "apartment", "eco", "health_and_safety", "event", "shopping_bag", "campaign", "diversity_3"][i % 12]} className="text-base opacity-60" />
                {client}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ECOSYSTEM */}
      <section className="px-2 sm:px-3">
        <div className="mx-auto max-w-[1440px]">
          <Reveal>
            <SectionHead
              eyebrow="Our ecosystem"
              title={<>Integrated excellence across <Chip icon="psychology" tone="blue" /> AI technology, <Chip icon="lightbulb" tone="lime" /> software <span className="text-ink/30">and <Chip icon="volunteer_activism" tone="dark" /> social impact</span></>}
              description="Three foundational pillars engineered to compound — technical systems, product ecosystems, and human progress."
            />
          </Reveal>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {ecosystem.map((item, i) => (
              <Reveal key={item.label} delay={i * 90}>
                <Link to={item.href} className="card card-hover group flex h-full flex-col p-6">
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-ink text-limepop transition-colors group-hover:bg-skyblue group-hover:text-white"><Icon name={item.icon} /></span>
                    <span className="text-[8px] font-extrabold uppercase tracking-[0.16em] text-ink/35">{item.label}</span>
                  </div>
                  <h3 className="mt-5 font-headline text-xl font-bold tracking-tight">{item.title}</h3>
                  <p className="mt-2.5 flex-1 text-[12.5px] font-medium leading-relaxed text-ink/55">{item.text}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => <span key={tag} className="rounded-full bg-surface px-2.5 py-1 text-[9px] font-bold text-ink/55">{tag}</span>)}
                  </div>
                  <div className="mt-5 flex items-center gap-2 border-t border-ink/10 pt-4 text-[10px] font-extrabold uppercase tracking-[0.16em] text-ink">
                    {i === 2 ? "Explore our mission" : "Discover capability"}
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-limepop transition-transform group-hover:rotate-45"><Icon name="arrow_forward" className="text-sm" /></span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* BENTO */}
      <section className="px-2 py-14 sm:px-3">
        <div className="mx-auto grid max-w-[1440px] gap-4 lg:grid-cols-3">
          <Reveal>
            <div className="relative flex h-full min-h-[380px] flex-col overflow-hidden rounded-[1.75rem] bg-skydeep p-5">
              <Image src="/images/bento-sky.jpg" alt="" aria-hidden="true" fill sizes="(max-width: 1024px) 100vw, 384px" className="object-cover opacity-50" />
              <div className="absolute inset-0 bg-gradient-to-b from-skydeep/60 via-skyblue/30 to-skydeep/70" />
              <div className="relative z-10 flex items-start justify-between">
                <span className="font-headline text-sm font-extrabold tracking-[0.2em] text-white">CYNBIT</span>
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-ink"><Icon name="bar_chart" /></span>
              </div>
              <Image src="/team/mohak.jpg" alt="Cynbit founder" width={128} height={176} className="absolute right-5 top-16 z-0 h-44 w-32 rounded-2xl border-2 border-white/40 object-cover object-top shadow-2xl" />
              <div className="relative z-10 mt-auto rounded-2xl bg-white p-5">
                <div className="font-headline text-5xl font-bold tracking-tight text-ink"><Counter value="100" suffix="+" /></div>
                <p className="mt-2 text-[11.5px] font-medium leading-relaxed text-ink/55">Projects delivered across AI automation, software and cloud infrastructure.</p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={90}>
            <div className="flex h-full flex-col rounded-[1.75rem] bg-[#ecece4] p-6">
              <div className="text-[11px] font-semibold text-ink/50">Commitment to measurable</div>
              <div className="mt-1 font-headline text-5xl font-bold tracking-tight text-ink"><Counter value="98" suffix="%" /></div>
              <div className="mt-2 text-[11px] font-bold uppercase tracking-widest text-ink/40">Client retention</div>
              <div className="mt-auto pt-6"><BentoQuote /></div>
            </div>
          </Reveal>
          <div className="flex flex-col gap-4">
            <Reveal delay={140} className="flex-1">
              <div className="flex h-full flex-col rounded-[1.75rem] bg-limepop p-6">
                <div className="text-[11px] font-semibold text-ink/60">Verified outcomes</div>
                <div className="mt-1 font-headline text-5xl font-bold tracking-tight text-ink"><Counter value="1000" suffix="+" /></div>
                <p className="mt-2 text-[12px] font-medium leading-relaxed text-ink/65">Interns graduated through production sprints with daily senior reviews.</p>
                <Link to="/bitelevate" className="mt-auto flex items-center gap-2 pt-4 text-[10px] font-extrabold uppercase tracking-[0.16em] text-ink">Join the next cohort <Icon name="arrow_forward" className="text-sm" /></Link>
              </div>
            </Reveal>
            <Reveal delay={190}>
              <div className="flex items-center justify-between rounded-[1.75rem] bg-ink px-6 py-5">
                <span className="text-[11px] font-semibold text-white/60">Global markets</span>
                <span className="font-headline text-3xl font-bold text-white"><Counter value="6" suffix="+" /></span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* BITELEVATE */}
      <section className="px-2 sm:px-3">
        <div className="mx-auto max-w-[1440px]">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] bg-ink px-5 py-10 sm:rounded-[2.5rem] sm:px-8 sm:py-12">
              <div className="pointer-events-none absolute inset-0 dot-grid opacity-30" />
              <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-limepop/10 blur-[90px]" />
              <div className="relative z-10 grid items-center gap-8 lg:grid-cols-2">
                <div>
                  <span className="eyebrow eyebrow-light">Remote software internship</span>
                  <h2 className="mt-4 font-headline text-3xl font-bold tracking-tight text-white sm:text-4xl">BitElevate<span className="text-limepop">.</span></h2>
                  <p className="mt-3 max-w-md text-[13px] font-medium leading-relaxed text-white/60">A 60-day remote engineering internship. Clone real production repositories, push git branches, and receive daily pull request reviews from senior engineers.</p>
                  <div className="mt-6 grid grid-cols-2 gap-2">
                    {[
                      { icon: "deployed_code", title: "Production codebases" },
                      { icon: "rate_review", title: "Daily PR reviews" },
                      { icon: "verified", title: "Verified credential" },
                      { icon: "rocket_launch", title: "Direct PPO track" },
                    ].map((f) => (
                      <div key={f.title} className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.05] px-3 py-2.5 text-[10.5px] font-bold text-white/75"><Icon name={f.icon} className="text-base text-limepop" /> {f.title}</div>
                    ))}
                  </div>
                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <Link to="/bitelevate" className="group inline-flex items-center gap-2 rounded-full bg-limepop py-2 pl-6 pr-2 text-[11px] font-extrabold uppercase tracking-[0.14em] text-ink transition hover:bg-white">
                      Claim your spot
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ink text-limepop transition-transform group-hover:rotate-45"><Icon name="arrow_forward" className="text-sm" /></span>
                    </Link>
                    <span className="rounded-full border border-white/15 px-3 py-1.5 text-[9px] font-extrabold uppercase tracking-widest text-white/50">60 days · Remote</span>
                  </div>
                </div>
                <div className="relative">
                  <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04]">
                    <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
                      <div className="flex gap-1.5"><span className="h-2 w-2 rounded-full bg-red-400/60" /><span className="h-2 w-2 rounded-full bg-amber-400/60" /><span className="h-2 w-2 rounded-full bg-limepop/70" /></div>
                      <span className="font-mono text-[8px] text-white/30">bitelevate-fullstack-lab</span>
                    </div>
                    <div className="space-y-2.5 p-4 font-mono text-[10.5px]">
                      <div className="flex items-center justify-between rounded-lg bg-limepop/10 px-3 py-2"><span className="flex items-center gap-2 text-limepop"><Icon name="done_all" className="text-sm" /> PR #42 merged</span><span className="rounded bg-limepop/20 px-1.5 py-0.5 text-[8px] font-bold uppercase text-limepop">approved</span></div>
                      <div><span className="text-limepop">feat:</span> <span className="text-white/75">redis-caching-layer</span></div>
                      <div className="rounded-lg border border-white/10 bg-white/[0.03] p-2.5 text-white/50">
                        <div><span className="text-limepop">✔</span> tests passed · 24/24</div>
                        <div><span className="text-limepop">✔</span> mentor review · architecture</div>
                      </div>
                      <div className="flex items-center justify-between border-t border-white/10 pt-2.5"><span className="text-white/35">1,000+ graduated</span><span className="text-limepop">88% placement</span></div>
                    </div>
                  </div>
                  <div className="absolute -bottom-4 -left-3 hidden rotate-[-3deg] rounded-xl bg-limepop px-4 py-2.5 shadow-xl sm:block">
                    <div className="flex items-center gap-2 text-[9px] font-extrabold uppercase tracking-widest text-ink"><Icon name="verified" className="text-base" /> ISO-standard certificate</div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* EDGE */}
      <section className="px-2 py-14 sm:px-3">
        <div className="mx-auto max-w-[1440px]">
          <Reveal><SectionHead eyebrow="The Cynbit edge" title={<>Startup speed. <span className="text-ink/30">Enterprise rigor.</span></>} description="Technical agility with structured execution — outcomes that scale with your ambitions." /></Reveal>
          <div className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {edge.map((item, i) => (
              <Reveal key={item.title} delay={i * 70}>
                <div className="card card-hover h-full p-5">
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-limepop text-ink"><Icon name={item.icon} /></span>
                    <span className="font-headline text-[10px] font-extrabold text-ink/20">0{i + 1}</span>
                  </div>
                  <h3 className="mt-4 font-headline text-[15px] font-bold">{item.title}</h3>
                  <p className="mt-1.5 text-[12px] font-medium leading-relaxed text-ink/55">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* DOMAINS + STATS */}
      <section className="px-2 sm:px-3">
        <div className="mx-auto max-w-[1440px]">
          <Reveal><SectionHead eyebrow="What we do" title={<>Mastery across <Chip icon="layers" tone="blue" /> four domains</>} /></Reveal>
          <div className="mt-9 grid gap-3 md:grid-cols-2">
            {domains.map((d, i) => (
              <Reveal key={d.title} delay={i * 70}>
                <Link to={d.href} className="group flex h-full items-start gap-4 rounded-[1.75rem] border border-[#e5e5d9] bg-white p-5 transition-all hover:-translate-y-1 hover:border-ink/20 hover:shadow-xl sm:p-6">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-ink text-limepop transition-colors group-hover:bg-skyblue group-hover:text-white"><Icon name={d.icon} /></span>
                  <span className="flex-1">
                    <span className="flex items-start justify-between gap-3">
                      <span className="font-headline text-[16px] font-bold tracking-tight">{d.title}</span>
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-surface transition group-hover:bg-limepop"><Icon name="north_east" className="text-sm" /></span>
                    </span>
                    <span className="mt-1.5 block text-[12px] leading-relaxed text-ink/55">{d.text}</span>
                    <span className="mt-2.5 flex flex-wrap gap-x-3 gap-y-1">{d.points.map((p) => <span key={p} className="text-[9px] font-extrabold uppercase tracking-wider text-ink/35">{p}</span>)}</span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
          <Reveal delay={90}>
            <div className="mt-4 grid grid-cols-2 gap-3 rounded-[1.75rem] bg-limepop p-4 sm:p-5 lg:grid-cols-4">
              {bigStats.map((s) => (
                <div key={s.label} className="rounded-2xl bg-ink/[0.06] px-4 py-5 text-center">
                  <div className="font-headline text-3xl font-bold tracking-tight text-ink sm:text-4xl"><Counter value={s.value} suffix={s.suffix} /></div>
                  <div className="mt-1 text-[8.5px] font-extrabold uppercase tracking-[0.18em] text-ink/55">{s.label}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* PROCESS */}
      <section className="px-2 py-14 sm:px-3">
        <div className="mx-auto max-w-[1440px]">
          <Reveal><SectionHead eyebrow="How we work" title={<>From friction to <span className="italic">finished system</span></>} description="A structured sequence of precision and empathy — designed to maximise scalability and minimise friction." /></Reveal>
          <ProcessBlock />
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="px-2 pb-14 sm:px-3">
        <div className="mx-auto max-w-[1440px]">
          <Reveal><SectionHead eyebrow="Client love" title={<>Success stories from <Chip icon="favorite" tone="lime" /> visionaries</>} /></Reveal>
          <div className="mt-9 grid gap-3 sm:grid-cols-2">
            {testimonials.map((t, i) => (
              <Reveal key={t.name} delay={i * 70}>
                <figure className="card card-hover flex h-full flex-col p-6">
                  <div className="flex items-center justify-between">
                    <Stars />
                    <span className="rounded-full bg-limepop px-3 py-1 text-[9px] font-extrabold uppercase tracking-widest text-ink">{t.metric}</span>
                  </div>
                  <blockquote className="mt-4 flex-1 font-headline text-[15px] font-semibold leading-snug text-ink">“{t.quote}”</blockquote>
                  <figcaption className="mt-5 flex items-center gap-3 border-t border-ink/10 pt-4">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-ink text-limepop"><Icon name={t.icon} className="text-base" /></span>
                    <span><span className="block text-[12px] font-bold">{t.name}</span><span className="block text-[9px] font-bold uppercase tracking-widest text-ink/40">{t.type}</span></span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
