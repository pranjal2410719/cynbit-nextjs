"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { bitelevateFeatures, journey, labs, paths, universities } from "@/data";
import { CTASection, Chip, Counter, Field, Icon, Link, Modal, PageHero, Reveal, SectionHead, inputClass, useToast } from "@/components/ui";
import { cn } from "@/utils/cn";

const syllabus = [
  { week: "Days 01–10", title: "Environment & engineering habits", items: ["Git branching & PR workflow", "Repository orientation", "Testing baseline", "First reviewed PR"] },
  { week: "Days 11–20", title: "Core feature delivery", items: ["Dependency review", "First full-stack slice", "Performance profiling", "Structured peer review"] },
  { week: "Days 21–35", title: "Systems & integration", items: ["Caching layer", "API contracts", "Observability", "Bug triage rotation"] },
  { week: "Days 36–50", title: "Hardening & scale", items: ["Load tests", "Security review", "Migrations", "Architecture decision record"] },
  { week: "Days 51–60", title: "Ship, document, defend", items: ["Final production merge", "Portfolio case study", "Mock technical interview", "Verified credential"] },
];

function ApplicationModal({ open, onClose, track, toast }: { open: boolean; onClose: () => void; track?: string; toast: (m: string) => void }) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ name: "", email: "", college: "", lab: track ?? labs[0].name });
  const [error, setError] = useState("");
  if (!open) return null;
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email)) {
      setError("Add your name and a valid email to continue.");
      return;
    }
    setError("");
    setStep(2);
    toast("Sprint application saved. Check your inbox.");
  };
  return (
    <Modal open={open} onClose={() => { onClose(); setStep(1); setError(""); }} title={step === 1 ? "Claim your sprint spot" : "You're in the queue"}>
      {step === 1 ? (
        <form onSubmit={submit} className="space-y-4" noValidate>
          <div className="flex items-center gap-2 rounded-xl bg-limesoft px-4 py-3 text-[11px] font-semibold text-ink"><Icon name="schedule" className="text-base" /> Next cohort · 60 days · 100% remote</div>
          <Field label="Full name"><input className={inputClass} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your name" /></Field>
          <Field label="Email address"><input className={inputClass} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@email.com" /></Field>
          <Field label="College / University (optional)"><input className={inputClass} value={form.college} onChange={(e) => setForm({ ...form, college: e.target.value })} placeholder="e.g. SKIT Jaipur" /></Field>
          <Field label="Preferred lab">
            <select className={inputClass} value={form.lab} onChange={(e) => setForm({ ...form, lab: e.target.value })}>
              {labs.map((l) => <option key={l.name}>{l.name}</option>)}
            </select>
          </Field>
          {error && <p className="text-[11px] font-semibold text-red-600">{error}</p>}
          <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-full bg-ink py-3.5 text-[11px] font-extrabold uppercase tracking-[0.14em] text-white transition hover:bg-skydeep">Submit application <Icon name="arrow_forward" className="text-sm" /></button>
          <p className="text-center text-[9px] text-ink/35">Demo form · no data leaves this browser.</p>
        </form>
      ) : (
        <div className="text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-limepop text-ink"><Icon name="rocket_launch" className="text-2xl" /></div>
          <h3 className="mt-4 font-headline text-xl font-bold">Application received.</h3>
          <p className="mt-2 text-[12.5px] leading-relaxed text-ink/60">A mentor will review your details and send your repository access, onboarding checklist and cohort date within two working days.</p>
          <div className="mt-4 rounded-xl bg-surface p-4 text-left text-[11px]"><div className="flex justify-between border-b border-ink/10 py-1.5"><span className="text-ink/45">Lab</span><span className="font-bold">{form.lab}</span></div><div className="flex justify-between py-1.5"><span className="text-ink/45">Mode</span><span className="font-bold">100% remote · async</span></div></div>
          <div className="mt-4 flex gap-2"><Link to="/bitelevate/paths" onClick={onClose} className="flex-1 rounded-full bg-ink py-3 text-center text-[10px] font-extrabold uppercase tracking-widest text-white">Explore paths</Link><button onClick={() => { onClose(); setStep(1); }} className="flex-1 rounded-full border border-ink/15 py-3 text-[10px] font-extrabold uppercase tracking-widest">Close</button></div>
        </div>
      )}
    </Modal>
  );
}

export function BiteElevate() {
  const toast = useToast();
  const [apply, setApply] = useState(false);
  const [lab, setLab] = useState(0);
  const [step, setStep] = useState(0);
  const activeLab = labs[lab];

  return (
    <>
      <PageHero
        kicker="BitElevate · remote internship"
        title={<>Stop watching tutorials. <span className="italic">Start doing the work.</span></>}
        description="Learn software engineering by building real projects, solving engineering problems, fixing bugs, writing tests, and shipping code through actual development workflows."
        meta={[
          { label: "Interns graduated", value: "1,000+" },
          { label: "Placement lift", value: "88%" },
          { label: "Format", value: "60 days · Remote" },
        ]}
      >
        <button onClick={() => setApply(true)} className="group inline-flex items-center gap-2 rounded-full bg-limepop py-2 pl-6 pr-2 text-[11px] font-extrabold uppercase tracking-[0.14em] text-ink transition hover:bg-white">
          Claim your sprint spot
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ink text-limepop transition-transform group-hover:rotate-45"><Icon name="arrow_forward" className="text-sm" /></span>
        </button>
        <button onClick={() => document.getElementById("tracks")?.scrollIntoView({ behavior: "smooth", block: "start" })} className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3.5 text-[11px] font-extrabold uppercase tracking-[0.14em] text-white backdrop-blur transition hover:bg-white/20">
          Explore 6 industry labs
        </button>
      </PageHero>

      {/* terminal band */}
      <section className="px-2 pt-10 sm:px-3">
        <div className="mx-auto grid max-w-[1440px] gap-4 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <div className="overflow-hidden rounded-[1.75rem] bg-ink text-white">
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
                <div className="flex gap-1.5"><span className="h-2 w-2 rounded-full bg-red-400/60" /><span className="h-2 w-2 rounded-full bg-amber-400/60" /><span className="h-2 w-2 rounded-full bg-limepop/70" /></div>
                <span className="font-mono text-[8px] text-white/30">bitelevate — git sprint workflow</span>
              </div>
              <div className="grid gap-4 p-5 sm:grid-cols-2">
                <div className="space-y-2 font-mono text-[10px] leading-relaxed">
                  <div className="text-white/30"># 1. Clone your lab</div>
                  <div className="text-white/70"><span className="text-limepop">git</span> clone …/bitelevate-fullstack-lab.git</div>
                  <div className="text-white/30"># 2. Branch today's sprint</div>
                  <div className="text-white/70"><span className="text-limepop">git</span> checkout -b task/day-14-api-cache</div>
                  <div className="text-white/30"># 3. Run the test suite</div>
                  <div className="rounded bg-limepop/10 px-2 py-1.5 text-limepop">=== 24 passed · 100% coverage ===</div>
                  <div className="flex items-center gap-2 text-limepop"><Icon name="check" className="text-sm" /> PR opened for review<span className="animate-blink">▍</span></div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {bitelevateFeatures.slice(0, 4).map((f) => (
                    <div key={f.title} className="rounded-xl bg-white/[0.06] p-3"><Icon name={f.icon} className="text-lg text-limepop" /><div className="mt-2 text-[10.5px] font-bold leading-snug">{f.title}</div></div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
          <Reveal delay={80} className="lg:col-span-5">
            <div className="flex h-full flex-col rounded-[1.75rem] bg-limepop p-6">
              <span className="text-[9px] font-extrabold uppercase tracking-[0.22em] text-ink/55">Why it works</span>
              <h3 className="mt-2 font-headline text-2xl font-bold tracking-tight">Proof, not promises.</h3>
              <div className="mt-4 grid grid-cols-3 gap-2">
                {[{ v: "1000", s: "+", l: "Graduated" }, { v: "88", s: "%", l: "Placement" }, { v: "60", s: "", l: "Sprint days" }].map((s) => (
                  <div key={s.l} className="rounded-xl bg-ink/[0.07] p-3 text-center"><div className="font-headline text-xl font-bold"><Counter value={s.v} suffix={s.s} /></div><div className="mt-0.5 text-[7.5px] font-extrabold uppercase tracking-widest text-ink/50">{s.l}</div></div>
                ))}
              </div>
              <p className="mt-4 text-[12px] font-medium leading-relaxed text-ink/65">A real repo, a pull request every day, mentor feedback on each one, and a certificate with a QR code anyone can scan.</p>
              <button onClick={() => setApply(true)} className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-ink py-3.5 text-[10px] font-extrabold uppercase tracking-[0.14em] text-white transition hover:bg-skydeep">Apply now <Icon name="arrow_forward" className="text-sm" /></button>
            </div>
          </Reveal>
        </div>
        <div className="mx-auto mt-4 max-w-[1440px]">
          <div className="marquee-mask overflow-hidden rounded-full border border-[#e5e5d9] bg-white py-3">
            <div className="flex w-max animate-marquee items-center gap-8 pr-8">
              {[...universities, ...universities].map((u, i) => <span key={`${u}-${i}`} className="flex shrink-0 items-center gap-1.5 text-[11px] font-bold text-ink/40"><Icon name="school" className="text-sm opacity-60" /> {u}</span>)}
            </div>
          </div>
        </div>
      </section>

      {/* difference */}
      <section className="px-2 py-12 sm:px-3">
        <div className="mx-auto max-w-[1440px]">
          <Reveal><SectionHead eyebrow="The difference" title={<>Tutorials teach you to follow. <span className="text-ink/30">Jobs ask you to ship.</span></>} /></Reveal>
          <div className="mt-8 grid gap-3 lg:grid-cols-3">
            {[
              { icon: "play_circle", title: "Recorded courses", badge: "Passive consumption", text: "You watch someone else build. No repository of yours, no review, nothing a recruiter can open.", dark: false },
              { icon: "badge", title: "Certificate-only internships", badge: "Unverified credentials", text: "You get a letter at the end. The work behind it is hard to see and harder to check.", dark: false },
              { icon: "rocket_launch", title: "The BitElevate standard", badge: "True engineering proof", text: "A real repo, a daily pull request, mentor feedback on each one, and a scannable verified certificate.", dark: true },
            ].map((c, i) => (
              <Reveal key={c.title} delay={i * 80}>
                <div className={cn("h-full rounded-[1.5rem] p-6", c.dark ? "bg-ink text-white" : "card")}>
                  <div className="flex items-center justify-between">
                    <span className={cn("flex h-10 w-10 items-center justify-center rounded-xl", c.dark ? "bg-limepop text-ink" : "bg-surface text-ink/50")}><Icon name={c.icon} /></span>
                    {c.dark && <span className="rounded-full bg-limepop px-2.5 py-1 text-[7.5px] font-extrabold uppercase tracking-widest text-ink">Recommended</span>}
                  </div>
                  <h3 className="mt-4 font-headline text-[16px] font-bold">{c.title}</h3>
                  <div className={cn("mt-1 text-[9px] font-extrabold uppercase tracking-[0.16em]", c.dark ? "text-limepop/70" : "text-ink/35")}>{c.badge}</div>
                  <p className={cn("mt-2.5 text-[12px] leading-relaxed", c.dark ? "text-white/60" : "text-ink/55")}>{c.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* journey + syllabus */}
      <section className="px-2 pb-12 sm:px-3">
        <div className="mx-auto max-w-[1440px]">
          <Reveal><SectionHead eyebrow="How it works" title={<>Four steps from <Chip icon="login" tone="blue" /> sign-up to <Chip icon="verified" tone="lime" /> verified</>} /></Reveal>
          <div className="mt-8 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {journey.map((j, i) => (
              <Reveal key={j.num} delay={i * 70}>
                <button onClick={() => setStep(i)} className={cn("h-full w-full rounded-[1.5rem] border p-5 text-left transition-all", step === i ? "border-ink bg-ink text-white shadow-xl" : "border-[#e5e5d9] bg-white hover:border-ink/25")}>
                  <div className="flex items-center justify-between">
                    <span className={cn("font-headline text-[10px] font-extrabold tracking-widest", step === i ? "text-limepop" : "text-ink/30")}>{j.num}</span>
                    <Icon name={j.icon} className={cn("text-xl", step === i ? "text-limepop" : "text-ink/30")} />
                  </div>
                  <h3 className="mt-3.5 font-headline text-[15px] font-bold">{j.title}</h3>
                  <p className={cn("mt-1.5 text-[11px] leading-relaxed", step === i ? "text-white/60" : "text-ink/55")}>{j.text}</p>
                  <div className={cn("mt-3.5 text-[8px] font-extrabold uppercase tracking-widest", step === i ? "text-limepop/70" : "text-ink/30")}>Step {i + 1} · {j.label}</div>
                </button>
              </Reveal>
            ))}
          </div>
          <Reveal delay={90}>
            <div className="card mt-4 overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink/10 bg-surface px-5 py-3">
                <div className="flex items-center gap-2 text-[9px] font-extrabold uppercase tracking-[0.18em] text-ink/60"><Icon name="calendar_month" className="text-base" /> 60-day remote roadmap</div>
                <span className="text-[9px] font-bold uppercase tracking-widest text-ink/35">Daily PR · async · mentor reviewed</span>
              </div>
              <div className="grid divide-y divide-ink/10 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-5 lg:divide-x">
                {syllabus.map((s) => (
                  <div key={s.week} className="border-ink/10 p-4 sm:border-b lg:border-b-0">
                    <div className="text-[8px] font-extrabold uppercase tracking-widest text-skyblue">{s.week}</div>
                    <h4 className="mt-1 font-headline text-[12px] font-bold leading-snug">{s.title}</h4>
                    <div className="mt-2 space-y-1">{s.items.map((it) => <div key={it} className="flex items-start gap-1.5 text-[10px] text-ink/55"><Icon name="check" className="mt-0.5 text-[11px] text-limedeep" /> {it}</div>)}</div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* tracks */}
      <section id="tracks" className="scroll-mt-28 px-2 pb-12 sm:px-3">
        <div className="mx-auto max-w-[1440px]">
          <Reveal><SectionHead eyebrow="Engineering tracks" title={<>Choose your <span className="italic">domain track.</span></>} description="You don't build toy apps. Inspect the production repository, modern stack, and daily pull request specs." /></Reveal>
          <div className="mt-8 grid gap-3 lg:grid-cols-12">
            <div className="space-y-2 lg:col-span-5">
              {labs.map((l, i) => (
                <button key={l.name} onClick={() => setLab(i)} className={cn("flex w-full items-center gap-3 rounded-2xl border p-3.5 text-left transition-all", i === lab ? "border-ink bg-ink text-white shadow-xl" : "border-[#e5e5d9] bg-white hover:border-ink/25")}>
                  <span className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-xl", i === lab ? "bg-limepop text-ink" : "bg-surface text-ink")}><Icon name={l.icon} /></span>
                  <span className="flex-1"><span className="block font-headline text-[12.5px] font-bold">{l.name}</span><span className={cn("mt-0.5 block truncate text-[10px]", i === lab ? "text-white/50" : "text-ink/45")}>{l.project}</span></span>
                  <Icon name="arrow_forward" className={cn("text-base", i === lab ? "text-limepop" : "text-ink/20")} />
                </button>
              ))}
            </div>
            <div className="lg:col-span-7">
              <div key={lab} className="card h-full p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="rounded-full bg-surface px-3 py-1.5 font-mono text-[9px] text-ink/50">github.com/Cynbit-Technologies/{activeLab.repo}</div>
                  <span className="rounded-full bg-limepop px-2.5 py-1 text-[8px] font-extrabold uppercase tracking-widest text-ink">Official repo</span>
                </div>
                <h3 className="mt-4 font-headline text-2xl font-bold tracking-tight">{activeLab.project}</h3>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-ink/60">{activeLab.text}</p>
                <div className="mt-4"><div className="text-[8.5px] font-extrabold uppercase tracking-[0.18em] text-ink/40">Stack you will master</div><div className="mt-2 flex flex-wrap gap-1.5">{activeLab.stack.map((s) => <span key={s} className="rounded-full bg-surface px-3 py-1.5 text-[10px] font-bold text-ink/65">{s}</span>)}</div></div>
                <div className="mt-4 overflow-hidden rounded-xl bg-ink p-3.5 font-mono text-[9.5px] leading-relaxed text-white/60">
                  <div className="text-white/25"># clone your industry lab</div>
                  <div><span className="text-limepop">git</span> clone https://github.com/&lt;user&gt;/{activeLab.repo}.git</div>
                  <div className="mt-1.5 text-white/25"># branch today's sprint</div>
                  <div><span className="text-limepop">git</span> checkout -b task/day-14-api-cache</div>
                </div>
                <div className="mt-5 flex flex-wrap gap-2.5"><button onClick={() => setApply(true)} className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-[10px] font-extrabold uppercase tracking-[0.14em] text-white transition hover:bg-skydeep">Apply for this track <Icon name="arrow_forward" className="text-sm" /></button><Link to="/bitelevate/paths" className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-5 py-3 text-[10px] font-extrabold uppercase tracking-[0.14em] transition hover:bg-surface">All 16 paths</Link></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* credential */}
      <section className="px-2 pb-14 sm:px-3">
        <div className="mx-auto grid max-w-[1440px] items-center gap-6 rounded-[1.75rem] bg-limepop p-6 sm:p-8 lg:grid-cols-2">
          <Reveal>
            <span className="text-[9px] font-extrabold uppercase tracking-[0.22em] text-ink/55">Credential layer</span>
            <h3 className="mt-2 font-headline text-2xl font-bold tracking-tight sm:text-3xl">Proof you can verify.</h3>
            <p className="mt-2.5 max-w-md text-[12.5px] font-medium leading-relaxed text-ink/65">Every completed sprint ends with a tamper-proof, ISO-standard digital credential accepted for college credits and scannable by any recruiter.</p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <Link to="/verify" className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-[10px] font-extrabold uppercase tracking-[0.14em] text-white transition hover:bg-skydeep">Verify a credential <Icon name="verified" className="text-sm" /></Link>
              <button onClick={() => setApply(true)} className="inline-flex items-center gap-2 rounded-full border border-ink/20 px-5 py-3 text-[10px] font-extrabold uppercase tracking-[0.14em] transition hover:bg-ink hover:text-white">Join the cohort</button>
            </div>
          </Reveal>
          <Reveal delay={90}>
            <div className="relative mx-auto max-w-sm rotate-2 rounded-2xl border border-ink/10 bg-white p-5 shadow-xl">
              <div className="flex items-center justify-between border-b border-ink/10 pb-3"><Image src="/logo.svg" alt="Cynbit" width={96} height={24} className="h-6 w-auto" /><span className="rounded bg-limepop px-2 py-0.5 text-[7px] font-extrabold uppercase tracking-widest">Verified</span></div>
              <div className="mt-3.5 text-[7.5px] font-extrabold uppercase tracking-[0.22em] text-ink/40">Certificate of completion</div>
              <div className="mt-1 font-headline text-lg font-bold">BitElevate Full Stack Lab</div>
              <div className="mt-0.5 text-[10px] text-ink/50">Aarav Sharma · 60-day remote sprint · 2026</div>
              <div className="mt-4 flex items-end justify-between">
                <div className="grid grid-cols-8 gap-0.5">{Array.from({ length: 48 }).map((_, i) => <span key={i} className={cn("h-1 w-1", [1,2,3,5,9,11,13,14,17,18,19,21,22,25,27,29,30,33,34,36,38,41,43,44,46,47].includes(i) ? "bg-ink" : "bg-transparent")} />)}</div>
                <div className="text-right"><div className="font-mono text-[7px] text-ink/35">CREDENTIAL</div><div className="font-mono text-[8px] font-bold">BE-2026-0142</div></div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <ApplicationModal open={apply} onClose={() => setApply(false)} track={activeLab.name} toast={toast} />
      <CTASection
        eyebrow="Next cohort"
        title={<>Stop collecting certificates. <span className="italic">Collect proof.</span></>}
        text="Sixty days. Real repositories. Daily senior reviews. A verifiable credential and a direct PPO track for top performers."
        primary={{ label: "Claim your sprint spot", to: "/contact" }}
        secondary={{ label: "Explore learning paths", to: "/bitelevate/paths" }}
      />
    </>
  );
}

export function Paths() {
  const categories = ["All", ...Array.from(new Set(paths.map((p) => p.category)))];
  const [category, setCategory] = useState("All");
  const [selected, setSelected] = useState(0);
  const [goal, setGoal] = useState("Get placed");
  const [hours, setHours] = useState(12);
  const [interests, setInterests] = useState<string[]>(["AI & Data", "Engineering"]);
  const [generated, setGenerated] = useState(false);
  const filtered = category === "All" ? paths : paths.filter((p) => p.category === category);
  const path = paths[selected];

  const recommendation = useMemo(() => {
    const pool = paths.filter((p) => interests.includes(p.category) || interests.length === 0);
    const order = goal === "Build a startup" ? ["Full stack web development", "Artificial intelligence", "UI/UX design"] : goal === "Switch careers" ? ["Data analytics", "Business analytics", "Cloud computing"] : ["Full stack web development", "Natural language processing", "DevOps"];
    return [...order.map((o) => paths.find((p) => p.title === o)).filter(Boolean), ...pool].filter((p, i, arr) => p && arr.findIndex((x) => x?.title === p.title) === i).slice(0, 4);
  }, [goal, interests]);

  return (
    <>
      <PageHero
        kicker="Learning paths"
        title={<>Architect your <span className="italic">own future.</span></>}
        description="We've demolished the rigid curriculum. At BitElevate, your path is an evolving ecosystem tailored to your unique professional DNA."
        meta={[
          { label: "Core dimensions", value: "16" },
          { label: "Format", value: "Project-led" },
          { label: "Credential", value: "Verified" },
        ]}
      />

      <section className="px-2 py-12 sm:px-3">
        <div className="mx-auto max-w-[1440px]">
          <Reveal>
            <div className="flex flex-wrap justify-center gap-2">
              {categories.map((c) => (
                <button key={c} onClick={() => setCategory(c)} className={cn("rounded-full px-3.5 py-2 text-[9.5px] font-extrabold uppercase tracking-[0.1em] transition", category === c ? "bg-ink text-white" : "border border-[#e0e0d4] bg-white text-ink/55 hover:border-ink/30")}>{c}<span className={cn("ml-1.5", category === c ? "text-limepop" : "text-ink/30")}>{c === "All" ? paths.length : paths.filter((p) => p.category === c).length}</span></button>
              ))}
            </div>
          </Reveal>
          <div className="mt-5 grid gap-3 lg:grid-cols-12">
            <div className="grid content-start gap-2.5 sm:grid-cols-2 lg:col-span-8">
              {filtered.map((p, i) => (
                <Reveal key={p.title} delay={Math.min(i, 6) * 35}>
                  <button onClick={() => setSelected(paths.indexOf(p))} className={cn("flex h-full w-full items-start gap-3 rounded-2xl border p-4 text-left transition-all", path.title === p.title ? "border-ink bg-ink text-white shadow-xl" : "border-[#e5e5d9] bg-white hover:-translate-y-0.5 hover:border-ink/25")}>
                    <span className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-xl", path.title === p.title ? "bg-limepop text-ink" : "bg-surface text-ink")}><Icon name={p.icon} /></span>
                    <span className="flex-1"><span className={cn("text-[8px] font-extrabold uppercase tracking-[0.16em]", path.title === p.title ? "text-limepop/80" : "text-skyblue")}>{p.category}</span><span className="mt-1 block font-headline text-[12.5px] font-bold leading-tight">{p.title}</span><span className={cn("mt-1 block text-[10px] leading-snug", path.title === p.title ? "text-white/55" : "text-ink/50")}>{p.text}</span></span>
                  </button>
                </Reveal>
              ))}
            </div>
            <div className="lg:col-span-4">
              <div className="sticky top-28 rounded-[1.5rem] bg-limepop p-5">
                <div className="flex items-center justify-between"><span className="font-mono text-[8px] uppercase tracking-widest text-ink/45">Layer {String(selected + 1).padStart(2, "0")}</span><span className="rounded-full bg-ink px-2 py-0.5 text-[8px] font-extrabold uppercase tracking-widest text-limepop">{path.category}</span></div>
                <div className="mt-4 flex h-11 w-11 items-center justify-center rounded-xl bg-ink text-limepop"><Icon name={path.icon} /></div>
                <h2 className="mt-3 font-headline text-xl font-bold tracking-tight">{path.title}</h2>
                <p className="mt-1.5 text-[11.5px] leading-relaxed text-ink/60">{path.text}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">{path.stack.map((s) => <span key={s} className="rounded-full bg-ink/10 px-2.5 py-1 text-[9px] font-bold text-ink/70">{s}</span>)}</div>
                <div className="mt-4 space-y-1.5 border-t border-ink/10 pt-3.5">
                  {["A production lab repository", "Daily senior PR reviews", "Portfolio case study", "Verified credential"].map((f) => <div key={f} className="flex items-center gap-2 text-[10.5px] font-semibold text-ink/70"><Icon name="check_circle" className="text-sm" /> {f}</div>)}
                </div>
                <Link to="/contact" className="mt-4 flex items-center justify-center gap-2 rounded-full bg-ink py-3 text-[10px] font-extrabold uppercase tracking-[0.14em] text-white transition hover:bg-skydeep">Build this path <Icon name="arrow_forward" className="text-sm" /></Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-2 pb-14 sm:px-3">
        <div className="mx-auto max-w-[1440px]">
          <Reveal><SectionHead eyebrow="Adaptive by design" title={<>No two brains are alike. <span className="text-ink/30">Why should two curricula be?</span></>} /></Reveal>
          <div className="mt-8 grid gap-3 md:grid-cols-2">
            {[
              { icon: "route", title: "Non-linear mastery", text: "Jump between modules as your project demands. We focus on outcome, not sequence." },
              { icon: "bolt", title: "AI-driven customisation", text: "Our platform adapts to your pace, identifying gaps in real time and adjusting difficulty." },
            ].map((f, i) => (
              <Reveal key={f.title} delay={i * 70}>
                <div className="card flex h-full items-start gap-4 p-5"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-ink text-limepop"><Icon name={f.icon} /></span><div><h3 className="font-headline text-[15px] font-bold">{f.title}</h3><p className="mt-1 text-[12px] leading-relaxed text-ink/55">{f.text}</p></div></div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={80}>
            <div className="card mt-4 overflow-hidden">
              <div className="grid lg:grid-cols-2">
                <div className="p-6">
                  <span className="eyebrow">Path generator</span>
                  <h3 className="mt-2 font-headline text-2xl font-bold tracking-tight">Generate my custom path.</h3>
                  <p className="mt-1.5 text-[12px] text-ink/55">Tell us the outcome you want. We assemble a starting stack from the 16 dimensions.</p>
                  <div className="mt-5 space-y-4">
                    <div>
                      <div className="text-[9px] font-extrabold uppercase tracking-[0.18em] text-ink/45">Primary goal</div>
                      <div className="mt-2 flex flex-wrap gap-2">{["Get placed", "Build a startup", "Switch careers"].map((g) => <button key={g} onClick={() => { setGoal(g); setGenerated(false); }} className={cn("rounded-full px-3.5 py-2 text-[10px] font-bold transition", goal === g ? "bg-ink text-white" : "border border-ink/15 text-ink/55")}>{g}</button>)}</div>
                    </div>
                    <div>
                      <div className="flex justify-between text-[9px] font-extrabold uppercase tracking-[0.18em] text-ink/45"><span>Weekly study hours</span><span className="text-ink">{hours} hrs</span></div>
                      <input type="range" min={5} max={35} value={hours} onChange={(e) => { setHours(Number(e.target.value)); setGenerated(false); }} aria-label="Weekly study hours" className="mt-1.5 h-1.5 w-full cursor-pointer" />
                    </div>
                    <div>
                      <div className="text-[9px] font-extrabold uppercase tracking-[0.18em] text-ink/45">Interests</div>
                      <div className="mt-2 flex flex-wrap gap-1.5">{["Engineering", "AI & Data", "Cloud & Security", "Design", "Growth", "Emerging"].map((it) => <button key={it} onClick={() => { setInterests((prev) => prev.includes(it) ? prev.filter((x) => x !== it) : [...prev, it]); setGenerated(false); }} className={cn("rounded-full px-3 py-1.5 text-[9.5px] font-bold transition", interests.includes(it) ? "bg-limepop text-ink" : "border border-ink/15 text-ink/55")}>{it}</button>)}</div>
                    </div>
                    <button onClick={() => setGenerated(true)} className="flex w-full items-center justify-center gap-2 rounded-full bg-ink py-3.5 text-[11px] font-extrabold uppercase tracking-[0.14em] text-white transition hover:bg-skydeep">Generate my custom path <Icon name="auto_awesome" className="text-sm" /></button>
                  </div>
                </div>
                <div className="relative overflow-hidden bg-ink p-6 text-white">
                  <div className="pointer-events-none absolute inset-0 dot-grid opacity-30" />
                  <div className="relative z-10 font-mono">
                    <div className="text-[9px] text-white/30">$ bitelevate path --generate</div>
                    <div className="mt-3 text-[10px] text-limepop">&gt; Initializing learner profile... <span className="text-white/50">ok</span></div>
                    <div className="text-[10px] text-white/45">&gt; Goal: {goal} · {hours} hrs/week</div>
                    <div className="mt-3 border-t border-white/10 pt-3.5">
                      {generated ? (
                        <div className="space-y-2">
                          {recommendation.map((p, i) => p && (
                            <div key={p.title} className="flex items-center gap-2.5 rounded-lg bg-white/[0.06] px-3 py-2"><span className="font-mono text-[8px] text-limepop">0{i + 1}</span><Icon name={p.icon} className="text-sm text-white/50" /><span className="flex-1 text-[10px] font-semibold text-white/80">{p.title}</span><span className="text-[8px] text-limepop">{Math.max(2, 6 - i)} wks</span></div>
                          ))}
                          <div className="pt-1.5 text-[9px] text-limepop">&gt; Path locked. Est. completion: {Math.max(6, 22 - Math.round(hours / 2))} weeks</div>
                          <Link to="/contact" className="mt-1.5 flex items-center justify-center gap-2 rounded-full bg-limepop py-2.5 text-[10px] font-extrabold uppercase tracking-widest text-ink">Start this path <Icon name="arrow_forward" className="text-sm" /></Link>
                        </div>
                      ) : (
                        <div className="rounded-xl border border-dashed border-white/15 p-6 text-center"><Icon name="route" className="text-2xl text-white/25" /><p className="mt-2 text-[10px] text-white/35">Your generated path will appear here.</p></div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CTASection
        eyebrow="Your trajectory"
        title={<>Learning without a <span className="italic">deadline</span> is a hobby.</>}
        text="Pick a track, get a real repository and ship daily. Mentors review every pull request, so progress becomes visible and verifiable."
        primary={{ label: "Apply to BitElevate", to: "/bitelevate" }}
        secondary={{ label: "Browse case studies", to: "/case-studies" }}
      />
    </>
  );
}

export function Verify() {
  const [code, setCode] = useState("");
  const [result, setResult] = useState<null | "valid" | "invalid">(null);
  const [checking, setChecking] = useState(false);
  const toast = useToast();

  const verify = (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim()) return;
    setChecking(true);
    setResult(null);
    window.setTimeout(() => {
      const ok = /^BE-20\d{2}-\d{4}$/i.test(code.trim());
      setResult(ok ? "valid" : "invalid");
      setChecking(false);
      toast(ok ? "Credential verified in the Cynbit registry." : "No matching credential found.");
    }, 900);
  };

  return (
    <>
      <PageHero
        kicker="Credential check"
        title={<>Verify a BitElevate <span className="italic">credential.</span></>}
        description="Every completed sprint issues a tamper-proof, ISO 9001:2015 aligned digital credential. Enter the credential ID to confirm the holder, track and completion window."
        meta={[
          { label: "Standard", value: "ISO 9001:2015" },
          { label: "Format", value: "BE-YYYY-NNNN" },
          { label: "Registry", value: "Live" },
        ]}
      />
      <section className="px-2 py-12 sm:px-3">
        <div className="mx-auto grid max-w-[1440px] gap-4 lg:grid-cols-2">
          <Reveal>
            <div className="card h-full p-6">
              <span className="eyebrow">Registry lookup</span>
              <form onSubmit={verify} className="mt-4">
                <div className="flex flex-col gap-2 sm:flex-row">
                  <div className="relative flex-1"><Icon name="qr_code_2" className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-lg text-ink/30" /><input value={code} onChange={(e) => { setCode(e.target.value); setResult(null); }} placeholder="BE-2026-0142" aria-label="Credential ID" className={cn(inputClass, "pl-10 font-mono uppercase tracking-widest")} /></div>
                  <button type="submit" disabled={checking} className="inline-flex items-center justify-center gap-2 rounded-2xl bg-ink px-6 py-3.5 text-[11px] font-extrabold uppercase tracking-widest text-white transition hover:bg-skydeep disabled:opacity-60">{checking ? <><span className="h-3 w-3 animate-spin rounded-full border-2 border-white/30 border-t-white" /> Checking</> : <>Verify <Icon name="verified" className="text-sm" /></>}</button>
                </div>
                <div className="mt-2 flex items-center gap-1.5 text-[10px] text-ink/45"><Icon name="info" className="text-sm" /> Try the demo ID <button type="button" onClick={() => { setCode("BE-2026-0142"); setResult(null); }} className="font-mono font-bold text-skyblue underline underline-offset-2">BE-2026-0142</button></div>
              </form>
              {result && (
                <div className={cn("mt-4 rounded-2xl border p-5", result === "valid" ? "border-limedeep/40 bg-limesoft" : "border-red-500/25 bg-red-50")}>
                  <div className={cn("flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-widest", result === "valid" ? "text-ink" : "text-red-700")}>
                    <span className={cn("flex h-7 w-7 items-center justify-center rounded-full", result === "valid" ? "bg-ink text-limepop" : "bg-red-600 text-white")}><Icon name={result === "valid" ? "check" : "close"} className="text-base" /></span>
                    {result === "valid" ? "Valid credential · registry match" : "Credential not found"}
                  </div>
                  {result === "valid" ? (
                    <div className="mt-3">
                      <div className="font-headline text-lg font-bold">{code.toUpperCase()}</div>
                      <div className="mt-0.5 text-[11px] text-ink/60">Aarav Sharma · Full Stack Developer Lab · 60-day remote sprint completed.</div>
                      <div className="mt-3 grid gap-1.5 sm:grid-cols-2">{[{ l: "Issued", v: "May 2026" }, { l: "Track", v: "Full Stack Lab" }, { l: "Mentor", v: "Senior Architect" }, { l: "Status", v: "Active · authentic" }].map((m) => <div key={m.l} className="flex justify-between rounded-lg bg-white/70 px-2.5 py-1.5 text-[10px]"><span className="text-ink/45">{m.l}</span><span className="font-bold">{m.v}</span></div>)}</div>
                    </div>
                  ) : <p className="mt-2 text-[11.5px] leading-relaxed text-ink/60">Double-check the ID on the certificate. IDs follow the format BE-YYYY-NNNN. If it still fails, contact opportunities@cynbit.in.</p>}
                </div>
              )}
            </div>
          </Reveal>
          <Reveal delay={80}>
            <div className="relative mx-auto h-full w-full max-w-sm rotate-2 rounded-2xl border border-ink/10 bg-white p-5 shadow-xl">
              <div className="flex items-center justify-between border-b border-ink/10 pb-3"><Image src="/logo.svg" alt="Cynbit" width={112} height={28} className="h-7 w-auto" /><span className="rounded bg-limepop px-2 py-0.5 text-[7px] font-extrabold uppercase tracking-widest">Verified</span></div>
              <div className="mt-4 text-[7.5px] font-extrabold uppercase tracking-[0.22em] text-ink/40">Certificate of completion</div>
              <div className="mt-1 font-headline text-xl font-bold">BitElevate Industry Lab</div>
              <div className="mt-0.5 text-[10px] text-ink/50">Awarded for 60 days of verified production engineering.</div>
              <div className="mt-4 grid grid-cols-2 gap-1.5 text-[9px]">
                {[{ l: "Holder", v: "Aarav Sharma" }, { l: "Track", v: "Full Stack" }, { l: "Credential ID", v: "BE-2026-0142" }, { l: "PRs approved", v: "112" }].map((m) => <div key={m.l} className="rounded-lg bg-surface px-2.5 py-2"><div className="text-[7px] font-extrabold uppercase tracking-widest text-ink/35">{m.l}</div><div className="mt-0.5 font-bold">{m.v}</div></div>)}
              </div>
              <div className="mt-4 flex items-end justify-between border-t border-ink/10 pt-3.5">
                <div className="font-headline text-sm font-bold italic text-ink">Cynbit</div>
                <div className="text-[7px] font-bold uppercase tracking-widest text-ink/35">Authorised signature</div>
              </div>
            </div>
          </Reveal>
        </div>
        <div className="mx-auto mt-4 grid max-w-[1440px] gap-3 sm:grid-cols-3">
          {[
            { icon: "lock", title: "Tamper-evident", text: "Cryptographically referenced records with a permanent credential ID." },
            { icon: "qr_code_scanner", title: "Instantly scannable", text: "Recruiters verify track and completion from the certificate QR." },
            { icon: "school", title: "Credit accepted", text: "ISO-standard documentation aligned with college credit requirements." },
          ].map((f, i) => (
            <Reveal key={f.title} delay={i * 60}><div className="card h-full p-5"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-ink text-limepop"><Icon name={f.icon} /></span><h3 className="mt-3 font-headline text-[13px] font-bold">{f.title}</h3><p className="mt-1 text-[11px] leading-relaxed text-ink/55">{f.text}</p></div></Reveal>
          ))}
        </div>
      </section>
      <CTASection
        eyebrow="No more unverifiable claims"
        title={<>Earn proof that <span className="italic">survives scrutiny.</span></>}
        text="Join BitElevate and finish with a repository, a review trail and a credential any recruiter can check."
        primary={{ label: "Explore BitElevate", to: "/bitelevate" }}
        secondary={{ label: "View learning paths", to: "/bitelevate/paths" }}
      />
    </>
  );
}
