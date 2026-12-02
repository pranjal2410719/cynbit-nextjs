"use client";

import { useMemo, useState } from "react";
import { clients, faqs, products, services, techStack } from "@/data";
import { Accordion, CTASection, Counter, Icon, Link, PageHero, Reveal, SectionHead } from "@/components/ui";
import { cn } from "@/utils/cn";

function ProductPreview({ id }: { id: string }) {
  if (id === "cynbit-studio") {
    return (
      <div className="overflow-hidden rounded-2xl bg-ink text-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
          <div className="flex items-center gap-2 text-[9px] font-extrabold uppercase tracking-widest text-limepop"><Icon name="terminal" className="text-sm" /> mission_042</div>
          <span className="rounded-full bg-limepop/15 px-2 py-0.5 text-[8px] font-bold text-limepop">AI evaluating</span>
        </div>
        <div className="p-4">
          <div className="flex items-center justify-between text-[11px]"><span className="font-bold">Build a caching layer</span><span className="text-white/35">Hard · 240 XP</span></div>
          <pre className="mt-3 overflow-hidden rounded-xl bg-black/30 p-3 font-mono text-[9.5px] leading-relaxed text-white/60">{`export async function getProfile(id) {
  const cached = await redis.get(id);
  if (cached) return JSON.parse(cached);
  const user = await db.users.find(id);
`}<span className="text-limepop">{`  await redis.set(id, JSON.stringify(user), { ex: 60 });`}</span>{`
  return user;
}`}</pre>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {[{ l: "Logic", v: 86 }, { l: "Execution", v: 74 }, { l: "AI Review", v: 92 }].map((s) => (
              <div key={s.l} className="rounded-lg bg-white/[0.06] p-2">
                <div className="flex justify-between text-[8px] text-white/40"><span>{s.l}</span><span className="text-limepop">{s.v}%</span></div>
                <div className="mt-1.5 h-1 rounded-full bg-white/10"><div className="h-full rounded-full bg-limepop" style={{ width: `${s.v}%` }} /></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }
  if (id === "tenantease") {
    return (
      <div className="overflow-hidden rounded-2xl bg-ink text-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5"><div className="flex items-center gap-2 text-[9px] font-extrabold uppercase tracking-widest text-limepop"><Icon name="apartment" className="text-sm" /> TenantEase · portfolio</div><span className="text-[8px] text-white/35">6 buildings</span></div>
        <div className="grid grid-cols-3 gap-2 p-4">
          {[{ l: "Occupancy", v: "94%" }, { l: "Collected", v: "₹42.8L" }, { l: "Open tickets", v: "07" }].map((s) => (
            <div key={s.l} className="rounded-lg bg-white/[0.06] p-2.5"><div className="text-[8px] uppercase tracking-widest text-white/35">{s.l}</div><div className="mt-1 font-headline text-sm font-bold">{s.v}</div></div>
          ))}
        </div>
        <div className="space-y-2 px-4 pb-4">
          <div className="flex items-center justify-between rounded-lg bg-white/[0.06] px-3 py-2">
            <span className="text-[9.5px] text-white/60">Tower B · 3BHK · Rent due</span>
            <span className="rounded bg-amber-400/15 px-1.5 py-0.5 text-[8px] font-bold text-amber-300">Auto reminder</span>
          </div>
          <div className="flex items-center justify-between rounded-lg bg-white/[0.06] px-3 py-2">
            <span className="text-[9.5px] text-white/60">Ticket #T-218 · water heater</span>
            <span className="rounded bg-limepop/15 px-1.5 py-0.5 text-[8px] font-bold text-limepop">Vendor assigned</span>
          </div>
          <div className="flex items-end gap-1.5 pt-1">
            {[55, 72, 64, 85, 70, 92, 78, 96, 88].map((h, i) => <div key={i} className={cn("w-full rounded-sm", i > 5 ? "bg-limepop" : "bg-limepop/25")} style={{ height: `${h * 0.3}px` }} />)}
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="overflow-hidden rounded-2xl bg-ink text-white shadow-2xl">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5"><div className="flex items-center gap-2 text-[9px] font-extrabold uppercase tracking-widest text-limepop"><Icon name="auto_awesome" className="text-sm" /> Revio · reputation inbox</div><div className="flex text-amber-300">{[0, 1, 2, 3, 4].map((s) => <Icon key={s} name="star" fill className="text-[11px]" />)}</div></div>
      <div className="p-4">
        <div className="rounded-xl bg-white/[0.06] p-3">
          <div className="flex items-center gap-2 text-[9px] text-white/40"><span className="flex h-5 w-5 items-center justify-center rounded-full bg-limepop/20 text-[8px] font-bold text-limepop">RK</span> Google review · 18 min ago</div>
          <p className="mt-2 text-[10px] leading-relaxed text-white/65">“Checkout was quick and the staff went out of their way to help.”</p>
          <div className="mt-2.5 flex items-center gap-2">
            <span className="rounded bg-limepop/15 px-1.5 py-0.5 text-[8px] font-bold text-limepop">Positive · 0.94</span>
            <span className="rounded bg-white/5 px-1.5 py-0.5 text-[8px] text-white/40">Brand-safe reply drafted</span>
          </div>
        </div>
        <div className="mt-2 rounded-xl bg-limepop p-3">
          <div className="text-[8px] font-extrabold uppercase tracking-widest text-ink/60">AI draft response</div>
          <p className="mt-1 text-[9.5px] leading-relaxed text-ink/80">Thank you, Rahul. We're glad the team could help — see you again soon.</p>
          <div className="mt-2 flex gap-2"><span className="rounded-full bg-ink px-2.5 py-1 text-[8px] font-extrabold text-limepop">Approve</span><span className="rounded-full border border-ink/25 px-2.5 py-1 text-[8px] font-bold text-ink/60">Edit</span></div>
        </div>
      </div>
    </div>
  );
}

function RoiCalculator() {
  const [hours, setHours] = useState(24);
  const [rate, setRate] = useState(900);
  const [automation, setAutomation] = useState(65);
  const result = useMemo(() => {
    const weekly = hours * rate;
    const saved = weekly * (automation / 100);
    return { weekly: Math.round(saved), annual: Math.round(saved * 48), hours: Math.round((hours * automation) / 100) };
  }, [hours, rate, automation]);

  return (
    <div className="card overflow-hidden p-0">
      <div className="grid lg:grid-cols-2">
        <div className="p-6">
          <span className="eyebrow">ROI estimator</span>
          <h3 className="mt-2.5 font-headline text-xl font-bold tracking-tight">What is manual work costing you?</h3>
          <div className="mt-5 space-y-4">
            {[
              { label: "Repetitive hours / week", value: hours, set: setHours, min: 2, max: 120, suffix: " hrs" },
              { label: "Fully-loaded hourly cost", value: rate, set: setRate, min: 200, max: 5000, step: 100, suffix: " ₹" },
              { label: "Automation share", value: automation, set: setAutomation, min: 20, max: 90, suffix: "%" },
            ].map((s) => (
              <div key={s.label}>
                <div className="flex items-center justify-between text-[10px] font-bold"><span className="uppercase tracking-widest text-ink/45">{s.label}</span><span className="rounded-md bg-limepop px-2 py-1 text-ink">{s.value}{s.suffix}</span></div>
                <input type="range" min={s.min} max={s.max} step={s.step ?? 1} value={s.value} onChange={(e) => s.set(Number(e.target.value))} aria-label={s.label} className="mt-1.5 h-1.5 w-full cursor-pointer" />
              </div>
            ))}
          </div>
        </div>
        <div className="relative overflow-hidden bg-ink p-6 text-white">
          <div className="pointer-events-none absolute inset-0 dot-grid opacity-30" />
          <div className="relative z-10">
            <div className="text-[9px] font-extrabold uppercase tracking-[0.22em] text-white/45">Recoverable value / year</div>
            <div className="mt-2 font-headline text-4xl font-bold tracking-tight text-limepop">₹{result.annual.toLocaleString("en-IN")}</div>
            <div className="mt-1 text-[10px] font-bold uppercase tracking-widest text-white/40">{result.hours} hrs/week returned</div>
            <div className="mt-5 space-y-2">
              {[
                { label: "Weekly recovery", value: `₹${result.weekly.toLocaleString("en-IN")}` },
                { label: "Hours returned yearly", value: `${result.hours * 48} hrs` },
              ].map((row) => (
                <div key={row.label} className="flex items-center justify-between rounded-xl bg-white/[0.06] px-3.5 py-2.5 text-[11px]"><span className="text-white/45">{row.label}</span><span className="font-bold">{row.value}</span></div>
              ))}
            </div>
            <Link to="/contact" className="mt-5 flex items-center justify-center gap-2 rounded-full bg-limepop py-3 text-[10px] font-extrabold uppercase tracking-[0.14em] text-ink transition hover:bg-white">Validate with discovery <Icon name="arrow_forward" className="text-sm" /></Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Services() {
  const [active, setActive] = useState(0);
  const service = services[active];
  return (
    <>
      <PageHero
        kicker="Services"
        title={<>Built for <span className="italic">scale.</span><br />Designed for performance.</>}
        description="AI automation, scalable software, dashboards, SaaS platforms, and digital infrastructure engineered for modern businesses."
        meta={[
          { label: "Delivery", value: "Remote-first · Global" },
          { label: "Engagement", value: "Audit → Build → Scale" },
          { label: "Response", value: "Within 24 hours" },
        ]}
      >
        <Link to="/contact" className="group inline-flex items-center gap-2 rounded-full bg-limepop py-2 pl-6 pr-2 text-[11px] font-extrabold uppercase tracking-[0.14em] text-ink transition hover:bg-white">
          Start discovery
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ink text-limepop transition-transform group-hover:rotate-45"><Icon name="arrow_forward" className="text-sm" /></span>
        </Link>
        <Link to="/case-studies" className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3.5 text-[11px] font-extrabold uppercase tracking-[0.14em] text-white backdrop-blur transition hover:bg-white/20">
          See the outcomes
        </Link>
      </PageHero>

      <section className="px-2 py-12 sm:px-3">
        <div className="mx-auto max-w-[1440px]">
          <Reveal>
            <div className="grid gap-2 rounded-[1.5rem] border border-[#e5e5d9] bg-white p-2 sm:grid-cols-4">
              {services.map((s, i) => (
                <button key={s.slug} onClick={() => setActive(i)} className={cn("flex items-center gap-2.5 rounded-xl px-4 py-3.5 text-left transition-all", i === active ? "bg-ink text-white shadow-lg" : "hover:bg-surface")}>
                  <Icon name={s.icon} className={cn("text-xl", i === active ? "text-limepop" : "text-ink/40")} />
                  <span className="text-[11px] font-extrabold leading-tight">{s.title}</span>
                </button>
              ))}
            </div>
          </Reveal>

          <div key={active} className="mt-4 grid gap-4 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <div className="card h-full p-6 sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-[9px] font-extrabold uppercase tracking-[0.22em] text-skyblue">{service.kicker}</div>
                    <h2 className="mt-2 font-headline text-3xl font-bold tracking-tight">{service.title}</h2>
                  </div>
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-ink text-limepop"><Icon name={service.icon} /></span>
                </div>
                <p className="mt-4 text-[13px] leading-relaxed text-ink/60">{service.description}</p>
                <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
                  {service.capabilities.map((c) => (
                    <div key={c.title} className="rounded-2xl bg-surface p-4 transition hover:bg-limesoft">
                      <Icon name={c.icon} className="text-lg text-ink" />
                      <h3 className="mt-2 text-[12.5px] font-bold">{c.title}</h3>
                      <p className="mt-1 text-[11px] leading-relaxed text-ink/55">{c.text}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap items-center gap-1.5">
                  <span className="mr-1 text-[9px] font-extrabold uppercase tracking-[0.2em] text-ink/35">Stack</span>
                  {service.stack.map((t) => <span key={t} className="rounded-full border border-ink/10 px-2.5 py-1 text-[9.5px] font-bold text-ink/55">{t}</span>)}
                </div>
              </div>
            </Reveal>
            <div className="space-y-4 lg:col-span-5">
              <Reveal delay={70}>
                <div className="rounded-[1.75rem] bg-limepop p-6">
                  <div className="text-[9px] font-extrabold uppercase tracking-[0.22em] text-ink/55">Proof of outcome</div>
                  <div className="mt-2 font-headline text-5xl font-bold tracking-tight text-ink">{service.metric.value}</div>
                  <div className="mt-1 text-[10px] font-bold uppercase tracking-widest text-ink/55">{service.metric.label}</div>
                  <div className="mt-5 space-y-2">
                    {["Fixed-scope discovery", "Production-grade delivery", "Senior engineering ownership", "90-day optimisation window"].map((p) => (
                      <div key={p} className="flex items-center gap-2 text-[11.5px] font-semibold text-ink/75"><Icon name="check_circle" className="text-sm" /> {p}</div>
                    ))}
                  </div>
                  <Link to="/contact" className="mt-6 flex items-center justify-center gap-2 rounded-full bg-ink py-3.5 text-[10px] font-extrabold uppercase tracking-[0.14em] text-white transition hover:bg-skydeep">Discuss {service.title.toLowerCase()} <Icon name="arrow_forward" className="text-sm" /></Link>
                </div>
              </Reveal>
              <Reveal delay={130}><RoiCalculator /></Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="px-2 pb-14 sm:px-3">
        <div className="mx-auto max-w-[1440px]">
          <Reveal><SectionHead eyebrow="Capabilities" title={<>The architectural <span className="italic">tech stack</span></>} description="Industry-standard languages, frameworks and cloud utilities — secure, scalable and future-proof." /></Reveal>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {techStack.map((group, i) => (
              <Reveal key={group.group} delay={i * 60}>
                <div className="card h-full p-4">
                  <div className="flex items-center gap-1.5 text-[9px] font-extrabold uppercase tracking-[0.18em] text-ink/45"><Icon name="code" className="text-sm" /> {group.group}</div>
                  <div className="mt-3 flex flex-wrap gap-1.5">{group.items.map((it) => <span key={it} className="rounded-lg bg-surface px-2.5 py-1.5 text-[10.5px] font-bold text-ink/65">{it}</span>)}</div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={90}>
            <div className="mt-4 grid grid-cols-2 gap-3 rounded-[1.75rem] bg-ink p-4 sm:p-5 lg:grid-cols-4">
              {[{ v: "60", s: "+", l: "Production launches" }, { v: "99", s: ".9%", l: "Uptime record" }, { v: "18", s: "h", l: "Avg. response" }, { v: "6", s: "+", l: "Global markets" }].map((s) => (
                <div key={s.l} className="rounded-2xl bg-white/[0.06] px-4 py-5 text-center"><div className="font-headline text-2xl font-bold text-limepop sm:text-3xl"><Counter value={s.v} suffix={s.s} /></div><div className="mt-1 text-[8px] font-extrabold uppercase tracking-[0.16em] text-white/45">{s.l}</div></div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="px-2 pb-14 sm:px-3">
        <div className="mx-auto grid max-w-[1440px] gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <SectionHead align="left" eyebrow="FAQ" title={<>Questions, <span className="italic">answered.</span></>} description="The practical details teams want before a discovery call." />
            <Link to="/contact" className="mt-6 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-[10px] font-extrabold uppercase tracking-[0.14em] text-white transition hover:bg-skydeep">Ask a question <Icon name="arrow_forward" className="text-sm" /></Link>
          </Reveal>
          <Reveal delay={90} className="lg:col-span-8"><Accordion items={faqs.slice(0, 5)} /></Reveal>
        </div>
      </section>

      <CTASection />
    </>
  );
}

export function Products() {
  const [active, setActive] = useState(products[0].id);
  const product = products.find((p) => p.id === active) ?? products[0];
  return (
    <>
      <PageHero
        kicker="Products"
        title={<>The Cynbit <span className="italic">product</span> ecosystem.</>}
        description="Specialised SaaS ecosystems and AI-powered platforms designed to bridge the gap between individual potential and enterprise excellence."
        meta={[
          { label: "Flagship edtech", value: "Cynbit Studio" },
          { label: "Flagship SaaS", value: "TenantEase" },
          { label: "Reputation AI", value: "Revio" },
        ]}
      />
      <section className="px-2 py-12 sm:px-3">
        <div className="mx-auto max-w-[1440px]">
          <Reveal>
            <div className="grid gap-2.5 sm:grid-cols-3">
              {products.map((p) => (
                <button key={p.id} onClick={() => setActive(p.id)} className={cn("group flex items-center gap-3.5 rounded-2xl border p-4 text-left transition-all", active === p.id ? "border-ink bg-ink text-white shadow-xl" : "border-[#e5e5d9] bg-white hover:border-ink/25")}>
                  <span className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition", active === p.id ? "bg-limepop text-ink" : "bg-surface text-ink")}><Icon name={p.icon} /></span>
                  <span><span className="block font-headline text-[13.5px] font-bold">{p.name}</span><span className={cn("mt-0.5 block text-[8px] font-extrabold uppercase tracking-widest", active === p.id ? "text-white/50" : "text-ink/40")}>{p.tag}</span></span>
                  <Icon name="north_east" className={cn("ml-auto text-base", active === p.id ? "text-limepop" : "text-ink/20")} />
                </button>
              ))}
            </div>
          </Reveal>

          <div key={active} className="mt-4">
            <Reveal>
              <div className="card overflow-hidden p-6 sm:p-8">
                <div className="grid items-center gap-8 lg:grid-cols-2">
                  <div>
                    <div className="inline-flex items-center gap-2 rounded-full bg-limepop px-3.5 py-1.5 text-[8.5px] font-extrabold uppercase tracking-[0.18em] text-ink"><Icon name="verified" className="text-sm" /> {product.tag}</div>
                    <h2 className="mt-4 font-headline text-3xl font-bold tracking-tight sm:text-4xl">{product.headline}</h2>
                    <p className="mt-3 font-headline text-[14px] font-bold text-ink/70">{product.intro}</p>
                    <p className="mt-1.5 text-[12.5px] leading-relaxed text-ink/55">{product.body}</p>
                    <div className="mt-6 grid grid-cols-3 gap-2">
                      {product.metrics.map((m) => (
                        <div key={m.label} className="rounded-2xl bg-surface p-3.5"><div className="font-headline text-base font-bold sm:text-lg">{m.value}</div><div className="mt-1 text-[7.5px] font-bold uppercase leading-tight tracking-wider text-ink/45">{m.label}</div></div>
                      ))}
                    </div>
                    <div className="mt-6 flex flex-wrap gap-2.5">
                      <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-[10px] font-extrabold uppercase tracking-[0.14em] text-white transition hover:bg-skydeep">{product.cta} <Icon name="arrow_forward" className="text-sm" /></Link>
                      <Link to="/case-studies" className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-5 py-3 text-[10px] font-extrabold uppercase tracking-[0.14em] transition hover:bg-surface">Related work</Link>
                    </div>
                  </div>
                  <div className="relative mx-auto w-full max-w-md">
                    <div className="absolute inset-0 -rotate-2 rounded-2xl bg-limepop/50" />
                    <div className="relative rotate-[1deg] transition-transform duration-500 hover:rotate-0"><ProductPreview id={product.id} /></div>
                  </div>
                </div>
              </div>
            </Reveal>

            <div className="mt-4 grid gap-4 lg:grid-cols-2">
              {product.groups.map((g, gi) => (
                <Reveal key={g.title} delay={gi * 90}>
                  <div className="card h-full p-6">
                    <div className="text-[9px] font-extrabold uppercase tracking-[0.22em] text-skyblue">{g.subtitle}</div>
                    <h3 className="mt-1.5 font-headline text-xl font-bold tracking-tight">{g.title}</h3>
                    <p className="mt-1.5 text-[12px] leading-relaxed text-ink/55">{g.text}</p>
                    <div className="mt-5 grid gap-2 sm:grid-cols-2">
                      {g.items.map((item) => (
                        <div key={item.title} className="rounded-xl bg-surface p-3.5">
                          <Icon name={item.icon} className="text-lg text-ink" />
                          <div className="mt-1.5 text-[12px] font-bold">{item.title}</div>
                          <div className="mt-0.5 text-[10.5px] leading-snug text-ink/50">{item.text}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={70}>
              <div className="mt-4 grid gap-4 rounded-[1.75rem] bg-ink p-6 text-white sm:grid-cols-3">
                {product.usps.map((u, i) => (
                  <div key={u} className="flex gap-3">
                    <span className="font-headline text-[10px] font-extrabold text-limepop/50">0{i + 1}</span>
                    <div><div className="text-[8px] font-extrabold uppercase tracking-[0.18em] text-limepop">Unique position</div><p className="mt-1.5 text-[11.5px] font-medium leading-relaxed text-white/65">{u}</p></div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="px-2 pb-14 sm:px-3">
        <div className="mx-auto max-w-[1440px] text-center">
          <Reveal>
            <div className="text-[9px] font-extrabold uppercase tracking-[0.28em] text-ink/35">Powering teams that ship</div>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
              {clients.slice(0, 10).map((c) => <span key={c} className="font-headline text-[13px] font-bold text-ink/30 transition hover:text-ink">{c}</span>)}
            </div>
          </Reveal>
        </div>
      </section>

      <CTASection
        eyebrow="Product walkthrough"
        title={<>See the suite <span className="italic">in context.</span></>}
        text="Book a working session with our product architects. We will map one workflow to the right ecosystem and show you the real interface."
        primary={{ label: "Book a walkthrough", to: "/contact" }}
        secondary={{ label: "Explore case studies", to: "/case-studies" }}
      />
    </>
  );
}
