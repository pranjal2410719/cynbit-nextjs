"use client";

import { useState } from "react";
import { blogPosts, caseStudies, faqs, jobs, legalPages, diaryEntries, footerColumns } from "@/data";
import { Accordion, CTASection, Field, Icon, Link, PageHero, Reveal, SectionHead, inputClass, useToast } from "@/components/ui";
import { cn } from "@/utils/cn";

export function Contact() {
  const toast = useToast();
  const [form, setForm] = useState({ name: "", email: "", company: "", industry: "", budget: "₹5–15L", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (form.name.trim().length < 2) next.name = "Please enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email)) next.email = "A valid email is required.";
    if (form.message.trim().length < 20) next.message = "A little more context helps us prepare (20+ characters).";
    setErrors(next);
    if (Object.keys(next).length) return;
    setSent(true);
    toast("Inquiry received. Our architects will respond within 24 hours.");
  };

  return (
    <>
      <PageHero
        kicker="Contact"
        title={<>Start your next <span className="italic">project</span> with us.</>}
        description="Whether you're building a product, automating operations, or scaling digitally, our architects are ready to design the solution that scales with your ambition."
        meta={[
          { label: "Response sync", value: "Within 24 hours" },
          { label: "Delivery hub", value: "Jaipur · Global" },
          { label: "Trust status", value: "100% confidential" },
        ]}
      >
        <button onClick={() => document.getElementById("blueprint")?.scrollIntoView({ behavior: "smooth", block: "start" })} className="group inline-flex items-center gap-2 rounded-full bg-limepop py-2 pl-6 pr-2 text-[11px] font-extrabold uppercase tracking-[0.14em] text-ink transition hover:bg-white">
          Write to us
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ink text-limepop transition-transform group-hover:rotate-45"><Icon name="arrow_forward" className="text-sm" /></span>
        </button>
        <a href="tel:+918947962667" className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3.5 text-[11px] font-extrabold uppercase tracking-[0.14em] text-white backdrop-blur transition hover:bg-white/20"><Icon name="call" className="text-sm" /> Secure voice line</a>
      </PageHero>

      <section id="blueprint" className="scroll-mt-28 px-2 py-12 sm:px-3">
        <div className="mx-auto grid max-w-[1440px] gap-4 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <div className="card p-6 sm:p-7">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="eyebrow">Project intelligence</span>
                    <h2 className="mt-2 font-headline text-2xl font-bold tracking-tight">The blueprint<span className="text-skyblue">.</span></h2>
                  </div>
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-limepop text-ink"><Icon name="edit_document" /></span>
                </div>
                <p className="mt-2 text-[12px] text-ink/55">Tell us what you're building. Our team will analyse your requirements and prepare a tailored strategic overview before we connect.</p>
                {sent ? (
                  <div className="mt-6 rounded-2xl bg-limesoft p-6 text-center">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-ink text-limepop"><Icon name="check" className="text-3xl" /></div>
                    <h3 className="mt-3.5 font-headline text-xl font-bold">Blueprint received.</h3>
                    <p className="mx-auto mt-1.5 max-w-sm text-[12px] leading-relaxed text-ink/60">Thank you, {form.name.split(" ")[0]}. An architect will review your context and reply within one business day with the right questions and a proposed discovery slot.</p>
                    <div className="mx-auto mt-4 max-w-sm rounded-xl bg-white p-3.5 text-left text-[11px]">
                      <div className="flex justify-between border-b border-ink/10 py-1.5"><span className="text-ink/45">Reference</span><span className="font-mono font-bold">CB-{new Date().getFullYear()}-{String(Math.floor(Math.random() * 9000) + 1000)}</span></div>
                      <div className="flex justify-between border-b border-ink/10 py-1.5"><span className="text-ink/45">Route</span><span className="font-bold">Architecture review</span></div>
                      <div className="flex justify-between py-1.5"><span className="text-ink/45">Reply window</span><span className="font-bold">Within 24 hours</span></div>
                    </div>
                    <button onClick={() => { setSent(false); setForm({ name: "", email: "", company: "", industry: "", budget: "₹5–15L", message: "" }); }} className="mt-4 text-[10px] font-extrabold uppercase tracking-widest underline underline-offset-4">Submit another inquiry</button>
                  </div>
                ) : (
                  <form onSubmit={submit} className="mt-5 grid gap-4 sm:grid-cols-2" noValidate>
                    <Field label="Full name" error={errors.name}><input className={inputClass} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your name" /></Field>
                    <Field label="Email address" error={errors.email}><input className={inputClass} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@company.com" /></Field>
                    <Field label="Company (optional)"><input className={inputClass} value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} placeholder="Company name" /></Field>
                    <Field label="Industry (optional)">
                      <select className={inputClass} value={form.industry} onChange={(e) => setForm({ ...form, industry: e.target.value })}>
                        <option value="">Select industry</option>
                        {["Healthcare", "Retail & Commerce", "Fintech", "Education", "Real Estate", "Professional Services", "Other"].map((i) => <option key={i}>{i}</option>)}
                      </select>
                    </Field>
                    <div className="sm:col-span-2">
                      <Field label="Indicative budget">
                        <div className="flex flex-wrap gap-2">
                          {["< ₹5L", "₹5–15L", "₹15–40L", "₹40L+"].map((b) => <button type="button" key={b} onClick={() => setForm({ ...form, budget: b })} className={cn("rounded-full px-4 py-2.5 text-[10.5px] font-bold transition", form.budget === b ? "bg-ink text-limepop" : "border border-ink/15 text-ink/55 hover:border-ink/30")}>{b}</button>)}
                        </div>
                      </Field>
                    </div>
                    <div className="sm:col-span-2"><Field label="Your message" error={errors.message} hint="What are you building, and what is currently in the way?"><textarea rows={5} className={inputClass} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="A short technical and business context…" /></Field></div>
                    <div className="sm:col-span-2">
                      <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-full bg-ink py-4 text-[11px] font-extrabold uppercase tracking-[0.16em] text-white transition hover:bg-skydeep">Send inquiry <Icon name="send" className="text-sm" /></button>
                      <p className="mt-2 text-center text-[9px] leading-relaxed text-ink/35">This is a demonstration form. No data leaves your browser. Your real inquiry can go to opportunities@cynbit.in.</p>
                    </div>
                  </form>
                )}
              </div>
            </Reveal>
          </div>

          <div className="space-y-4 lg:col-span-5">
            <Reveal delay={70}>
              <div className="relative overflow-hidden rounded-[1.75rem] bg-ink p-5 text-white">
                <div className="pointer-events-none absolute inset-0 dot-grid opacity-30" />
                <div className="relative z-10">
                  <span className="eyebrow eyebrow-light">Intelligence hub</span>
                  <div className="mt-4 grid grid-cols-2 gap-2">
                    {[{ i: "timer", v: "24h", l: "Response sync" }, { i: "verified_user", v: "100%", l: "Trust status" }, { i: "public", v: "Global", l: "Delivery" }, { i: "support_agent", v: "Human", l: "First reply" }].map((s) => (
                      <div key={s.l} className="rounded-xl bg-white/[0.06] p-3"><Icon name={s.i} className="text-base text-limepop" /><div className="mt-1.5 font-headline text-lg font-bold">{s.v}</div><div className="text-[8px] font-bold uppercase tracking-widest text-white/35">{s.l}</div></div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <div className="card p-5">
                <span className="eyebrow">Direct lines</span>
                <div className="mt-3.5 space-y-3">
                  <div>
                    <div className="text-[8px] font-extrabold uppercase tracking-widest text-ink/40">Mail us at</div>
                    <a href="mailto:opportunities@cynbit.in" className="mt-1 block text-[13px] font-bold transition hover:text-skyblue">opportunities@cynbit.in</a>
                    <a href="mailto:support@cynbit.in" className="block text-[13px] font-bold transition hover:text-skyblue">support@cynbit.in</a>
                  </div>
                  <div className="border-t border-ink/10 pt-3">
                    <div className="text-[8px] font-extrabold uppercase tracking-widest text-ink/40">Contact us at</div>
                    <a href="tel:+918947962667" className="mt-1 block text-[13px] font-bold transition hover:text-skyblue">+91 89479 62667</a>
                    <a href="tel:+917891209777" className="block text-[13px] font-bold transition hover:text-skyblue">+91 78912 09777</a>
                  </div>
                  <div className="border-t border-ink/10 pt-3">
                    <div className="text-[8px] font-extrabold uppercase tracking-widest text-ink/40">Address</div>
                    <div className="mt-1 text-[12px] font-semibold leading-relaxed text-ink/65">32/115 Pratap Nagar,<br />Jaipur, RJ 302033</div>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={160}>
              <div className="overflow-hidden rounded-[1.75rem] border border-[#e5e5d9] bg-white">
                <div className="relative h-28 bg-gradient-to-br from-skyblue to-skydeep">
                  <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-skydeep shadow-lg"><Icon name="location_on" fill /></span>
                    <span className="mt-1.5 rounded-full bg-ink px-2.5 py-1 text-[8px] font-extrabold uppercase tracking-widest text-limepop">Cynbit HQ</span>
                  </div>
                </div>
                <div className="flex items-center justify-between p-4"><div><div className="text-[8px] font-extrabold uppercase tracking-widest text-ink/35">Engineering hub</div><div className="text-[11.5px] font-bold">Pratap Nagar, Jaipur</div></div><a href="https://maps.google.com/?q=Pratap+Nagar+Jaipur" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-[9px] font-extrabold uppercase tracking-widest">Map <Icon name="north_east" className="text-sm" /></a></div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="px-2 pb-12 sm:px-3">
        <div className="mx-auto max-w-[1440px]">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 rounded-[1.75rem] bg-limepop p-6 sm:flex-row sm:items-center">
              <div><div className="text-[9px] font-extrabold uppercase tracking-[0.22em] text-ink/55">Specialized portals</div><h3 className="mt-1.5 font-headline text-lg font-bold">Seeking educational paths or joining our lab?</h3></div>
              <div className="flex flex-wrap gap-2.5">
                <Link to="/bitelevate" className="group flex items-center gap-2.5 rounded-2xl bg-white px-4 py-3 text-left transition hover:bg-ink hover:text-white"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-limepop text-ink"><Icon name="school" className="text-base" /></span><span><span className="block text-[11.5px] font-extrabold">BitElevate programme</span><span className="block text-[9px] opacity-60">Remote engineering lab</span></span></Link>
                <Link to="/careers" className="group flex items-center gap-2.5 rounded-2xl bg-white px-4 py-3 text-left transition hover:bg-ink hover:text-white"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-limepop text-ink"><Icon name="work" className="text-base" /></span><span><span className="block text-[11.5px] font-extrabold">Join the team</span><span className="block text-[9px] opacity-60">{jobs.length} open roles</span></span></Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="px-2 pb-14 sm:px-3">
        <div className="mx-auto grid max-w-[1440px] gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <SectionHead align="left" eyebrow="FAQ" title={<>Common <span className="italic">inquiries.</span></>} description="The answers most teams need before starting a technical conversation." />
            <div className="mt-5 flex items-center gap-2.5 rounded-2xl border border-[#e5e5d9] bg-white p-4"><Icon name="schedule" className="text-xl text-skyblue" /><div><div className="text-[10px] font-bold">Still unsure?</div><div className="text-[10px] text-ink/50">We answer in under 24 hours.</div></div><a href="mailto:opportunities@cynbit.in" className="ml-auto rounded-full bg-ink px-4 py-2 text-[9px] font-extrabold uppercase tracking-widest text-white">Email</a></div>
          </Reveal>
          <Reveal delay={80} className="lg:col-span-8"><Accordion items={faqs} /></Reveal>
        </div>
      </section>
      <CTASection
        eyebrow="One conversation"
        title={<>Great systems start with a <span className="italic">clear question.</span></>}
        text="Bring the friction. We will bring the architecture and tell you honestly whether we are the right team for it."
        primary={{ label: "Start the blueprint", to: "/contact" }}
        secondary={{ label: "See our work", to: "/case-studies" }}
      />
    </>
  );
}

export function Legal({ page }: { page: "privacy" | "terms" | "cookies" }) {
  const doc = legalPages[page];
  const [active, setActive] = useState(0);
  const others = (Object.keys(legalPages) as Array<keyof typeof legalPages>).filter((k) => k !== page);
  return (
    <>
      <PageHero
        accent="light"
        kicker={doc.kicker}
        title={<>{doc.title}</>}
        description={<>{doc.intro}</>}
        meta={[{ label: "Document", value: doc.title }, { label: "Status", value: doc.updated }]}
      />
      <section className="px-2 py-12 sm:px-3">
        <div className="mx-auto grid max-w-[1440px] gap-4 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <div className="sticky top-28 space-y-4">
              <div className="card p-4">
                <div className="px-1 text-[9px] font-extrabold uppercase tracking-[0.2em] text-ink/40">On this page</div>
                <nav className="mt-2 space-y-0.5">
                  {doc.sections.map((s, i) => (
                    <button key={s.heading} onClick={() => { setActive(i); document.getElementById(`legal-${i}`)?.scrollIntoView({ behavior: "smooth", block: "start" }); }} className={cn("flex w-full items-start gap-2 rounded-lg px-2 py-2 text-left transition", active === i ? "bg-ink text-white" : "text-ink/60 hover:bg-surface")}>
                      <span className="mt-0.5 font-headline text-[8px] font-extrabold opacity-50">0{i + 1}</span><span className="text-[11px] font-semibold leading-snug">{s.heading}</span>
                    </button>
                  ))}
                </nav>
              </div>
              <div className="rounded-[1.5rem] bg-ink p-5 text-white">
                <Icon name="verified_user" className="text-xl text-limepop" />
                <h4 className="mt-2 font-headline text-[14px] font-bold">Questions about this policy?</h4>
                <p className="mt-1 text-[10.5px] leading-relaxed text-white/45">Write to our team and we will respond within two business days.</p>
                <a href="mailto:opportunities@cynbit.in" className="mt-3 flex items-center justify-center gap-2 rounded-full bg-limepop py-2.5 text-[10px] font-extrabold uppercase tracking-widest text-ink">Email the team <Icon name="mail" className="text-sm" /></a>
              </div>
              <div className="flex gap-2">
                {others.map((o) => <Link key={o} to={`/${o}`} className="flex-1 rounded-xl border border-[#e0e0d4] bg-white px-3 py-2.5 text-center text-[9.5px] font-bold text-ink/55 transition hover:border-ink hover:text-ink">{legalPages[o].title.replace(" Policy", "")}</Link>)}
              </div>
            </div>
          </aside>
          <div className="lg:col-span-8">
            <div className="card p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-ink/10 pb-4">
                <div className="text-[9px] font-extrabold uppercase tracking-[0.18em] text-ink/45">{doc.updated}</div>
                <div className="rounded-full bg-limepop px-3 py-1.5 text-[8px] font-extrabold uppercase tracking-widest">CIN: U62011RJ2024PTC093652</div>
              </div>
              <div className="mt-6 space-y-7">
                {doc.sections.map((s, i) => (
                  <section key={s.heading} id={`legal-${i}`} className="scroll-mt-28">
                    <h2 className="font-headline text-lg font-bold tracking-tight"><span className="mr-2 text-ink/25">{String(i + 1).padStart(2, "0")}</span>{s.heading}</h2>
                    <div className="mt-2.5 space-y-3">{s.body.map((p, pi) => <p key={pi} className="text-[12.5px] leading-relaxed text-ink/65">{p}</p>)}</div>
                  </section>
                ))}
              </div>
              <div className="mt-8 rounded-2xl bg-surface p-5">
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                  <div><div className="text-[9px] font-extrabold uppercase tracking-widest text-ink/40">Governing entity</div><div className="mt-1 font-headline text-sm font-bold">Cynbit Technologies · Jaipur, India</div></div>
                  <div className="flex gap-2"><a href="mailto:opportunities@cynbit.in" className="rounded-full bg-ink px-4 py-2.5 text-[9.5px] font-extrabold uppercase tracking-widest text-white">Email</a><a href="tel:+918947962667" className="rounded-full border border-ink/15 px-4 py-2.5 text-[9.5px] font-extrabold uppercase tracking-widest">Call</a></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <CTASection
        eyebrow="Explore Cynbit"
        title={<>Transparency is <span className="italic">architecture.</span></>}
        text="Understand how we build, what we protect, and the standards behind every engagement."
        primary={{ label: "Return home", to: "/" }}
        secondary={{ label: "Navigation map", to: "/navigation" }}
      />
    </>
  );
}

export function NavigationMap() {
  const groups = [
    {
      icon: "domain",
      title: "Core infrastructure",
      items: [{ label: "Home", to: "/" }, { label: "Our Story", to: "/story" }, { label: "Our Team", to: "/team" }, { label: "Contact Support", to: "/contact" }, { label: "Careers", to: "/careers" }],
    },
    {
      icon: "terminal",
      title: "Solutions suite",
      items: [{ label: "Services Hub", to: "/services" }, { label: "AI & Automation Services", to: "/services" }, { label: "Product Ecosystem", to: "/products" }, { label: "Case Study Archives", to: "/case-studies" }, { label: "Cloud & Platform Ops", to: "/services" }],
    },
    {
      icon: "groups",
      title: "Community & impact",
      items: [{ label: "Social Initiatives", to: "/impact" }, { label: "BitElevate Program", to: "/bitelevate" }, { label: "BitElevate Paths", to: "/bitelevate/paths" }, { label: "Verify a Credential", to: "/verify" }, { label: "Student Diary Archives", to: "/diaries" }],
    },
    {
      icon: "auto_stories",
      title: "Insight engine",
      items: [{ label: "Insights Blog", to: "/blog" }, { label: "Editorial archive", to: "/blog" }, { label: "AI agents guide", to: "/blog/ai-agents-business-operations" }, { label: "Automation stack 2026", to: "/blog/best-automation-tools-2026" }, { label: "Web development trends", to: "/blog/top-web-development-trends-2026" }],
    },
    {
      icon: "verified_user",
      title: "Transparency",
      items: [{ label: "Privacy Policy", to: "/privacy" }, { label: "Terms of Service", to: "/terms" }, { label: "Cookie Policy", to: "/cookies" }, { label: "Navigation Map", to: "/navigation" }, { label: "Internship programme", to: "/internship" }],
    },
    {
      icon: "apps",
      title: "Deep archives",
      items: [{ label: `${jobs.length} career openings`, to: "/careers" }, { label: `${caseStudies.length} case studies`, to: "/case-studies" }, { label: `${blogPosts.length} insights`, to: "/blog" }, { label: `${diaryEntries.length} diary entries`, to: "/diaries" }, { label: "Flagship products", to: "/products" }],
    },
  ];
  return (
    <>
      <PageHero
        kicker="Sitemap"
        title={<>Navigation <span className="italic">map.</span></>}
        description="A comprehensive directory of our digital landscape, designed for clarity and easy discovery. Every page, product, programme and policy in one place."
        meta={[
          { label: "Pages mapped", value: `${jobs.length + caseStudies.length + blogPosts.length + 16}` },
          { label: "Archive depth", value: `${blogPosts.length} insights` },
          { label: "Last reviewed", value: "May 2026" },
        ]}
      />
      <section className="px-2 py-12 sm:px-3">
        <div className="mx-auto max-w-[1440px]">
          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {groups.map((g, i) => (
              <Reveal key={g.title} delay={i * 50}>
                <div className="card card-hover h-full p-5">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-ink text-limepop"><Icon name={g.icon} className="text-base" /></span>
                    <h2 className="font-headline text-[13.5px] font-bold">{g.title}</h2>
                  </div>
                  <div className="mt-3 space-y-0.5">
                    {g.items.map((it, idx) => (
                      <Link key={`${it.to}-${idx}`} to={it.to} className="group flex items-center gap-2 rounded-lg px-2 py-2 transition hover:bg-surface">
                        <span className="h-1 w-1 rounded-full bg-limedeep" />
                        <span className="flex-1 text-[11.5px] font-semibold text-ink/65 group-hover:text-ink">{it.label}</span>
                        <Icon name="arrow_forward" className="text-sm text-ink/15 transition group-hover:text-ink" />
                      </Link>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={80}>
            <div className="mt-4 grid gap-3 rounded-[1.75rem] bg-ink p-5 text-white sm:grid-cols-2 sm:p-6 lg:grid-cols-4">
              <div className="sm:col-span-2"><span className="eyebrow eyebrow-light">Lost in the architecture?</span><h3 className="mt-2 font-headline text-2xl font-bold">Speak to a human.</h3><p className="mt-1.5 max-w-sm text-[11.5px] leading-relaxed text-white/45">Skip the directory. Tell us what you need and we will route you to the right architect or mentor.</p></div>
              <a href="mailto:opportunities@cynbit.in" className="flex items-center gap-2 rounded-xl bg-white/[0.06] px-4 py-3 text-[11px] font-bold transition hover:bg-limepop hover:text-ink"><Icon name="mail" className="text-base" /> opportunities@cynbit.in</a>
              <a href="tel:+918947962667" className="flex items-center gap-2 rounded-xl bg-white/[0.06] px-4 py-3 text-[11px] font-bold transition hover:bg-limepop hover:text-ink"><Icon name="call" className="text-base" /> +91 89479 62667</a>
            </div>
          </Reveal>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {footerColumns.map((c) => (
              <div key={c.title} className="rounded-2xl border border-[#e5e5d9] bg-white p-4">
                <div className="text-[8px] font-extrabold uppercase tracking-[0.18em] text-ink/40">{c.title}</div>
                <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1">{c.links.map((l) => <Link key={l.label} to={l.href} className="text-[10.5px] font-semibold text-ink/55 hover:text-ink">{l.label}</Link>)}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CTASection />
    </>
  );
}

export function NotFound() {
  return (
    <section className="px-2 pb-16 pt-32 sm:px-3">
      <div className="mx-auto max-w-xl text-center">
        <div className="font-headline text-[6rem] font-bold leading-none tracking-tighter text-ink/10 sm:text-[8rem]">404</div>
        <div className="mx-auto -mt-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-ink text-limepop shadow-xl"><Icon name="explore_off" className="text-2xl" /></div>
        <h1 className="mt-5 font-headline text-3xl font-bold tracking-tight">Off the blueprint.</h1>
        <p className="mx-auto mt-2.5 max-w-md text-[13px] leading-relaxed text-ink/55">This path is not part of the current architecture. Try the navigation map or one of our core destinations.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2.5">
          <Link to="/" className="rounded-full bg-ink px-5 py-3 text-[10px] font-extrabold uppercase tracking-widest text-white transition hover:bg-skydeep">Return home</Link>
          <Link to="/navigation" className="rounded-full border border-ink/15 bg-white px-5 py-3 text-[10px] font-extrabold uppercase tracking-widest transition hover:border-ink">Navigation map</Link>
          <Link to="/contact" className="rounded-full bg-limepop px-5 py-3 text-[10px] font-extrabold uppercase tracking-widest text-ink transition hover:bg-ink hover:text-white">Contact us</Link>
        </div>
      </div>
    </section>
  );
}
