"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { careersPerks, caseStudies, jobs, operatingModel } from "@/data";
import { CTASection, Field, Icon, Link, Modal, PageHero, Reveal, SectionHead, inputClass, useToast } from "@/components/ui";
import { cn } from "@/utils/cn";

export function CaseStudies() {
  const categories = ["All Success Stories", "Software Development", "Cloud Strategy", "Digital Marketing"] as const;
  const [category, setCategory] = useState<(typeof categories)[number]>("All Success Stories");
  const filtered = category === "All Success Stories" ? caseStudies : caseStudies.filter((c) => c.category === category);
  const [featured, ...rest] = filtered;

  return (
    <>
      <PageHero
        kicker="Case studies"
        title={<>From challenge to <span className="italic">scalable solutions.</span></>}
        description="A library of technical precision and human-centric design. Real impact, delivered for global visionaries through digital engineering."
        meta={[
          { label: "Uptime", value: "99.99%" },
          { label: "Avg. growth", value: "+140%" },
          { label: "Industries", value: "Healthcare → Fintech" },
        ]}
      />
      <section className="px-2 py-12 sm:px-3">
        <div className="mx-auto max-w-[1440px]">
          <Reveal>
            <div className="flex flex-wrap items-center justify-center gap-2">
              {categories.map((c) => (
                <button key={c} onClick={() => setCategory(c)} className={cn("rounded-full px-4 py-2.5 text-[10px] font-extrabold uppercase tracking-[0.1em] transition", category === c ? "bg-ink text-white shadow-lg" : "border border-[#e0e0d4] bg-white text-ink/55 hover:border-ink/30 hover:text-ink")}>
                  {c}
                  <span className={cn("ml-2", category === c ? "text-limepop" : "text-ink/30")}>{c === "All Success Stories" ? caseStudies.length : caseStudies.filter((s) => s.category === c).length}</span>
                </button>
              ))}
            </div>
          </Reveal>

          {featured && (
            <Reveal className="mt-6">
              <Link to={`/case-studies/${featured.slug}`} className="group grid overflow-hidden rounded-[1.75rem] border border-[#e5e5d9] bg-white transition-all hover:shadow-[0_30px_70px_-35px_rgba(11,99,229,0.4)] lg:grid-cols-2">
                <div className="relative min-h-[240px] overflow-hidden lg:min-h-[380px]">
                  <Image src={featured.image} alt={`${featured.client} case study`} fill sizes="(max-width: 1024px) 100vw, 576px" className="object-cover transition-transform duration-[1.5s] group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
                  <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                    <span className="rounded-full bg-limepop px-3 py-1.5 text-[8px] font-extrabold uppercase tracking-widest text-ink">{featured.category}</span>
                    <span className="rounded-full bg-white/90 px-3 py-1.5 text-[8px] font-extrabold uppercase tracking-widest text-ink backdrop-blur">{featured.year}</span>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2">
                    {featured.metrics.slice(0, 3).map((m) => <div key={m.label} className="rounded-xl bg-white/95 px-3 py-2 backdrop-blur"><div className="font-headline text-sm font-bold text-ink">{m.value}</div><div className="text-[7px] font-extrabold uppercase tracking-widest text-ink/45">{m.label}</div></div>)}
                  </div>
                </div>
                <div className="flex flex-col justify-between p-6 sm:p-8">
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-[9px] font-extrabold uppercase tracking-[0.2em] text-ink/45"><Icon name={featured.icon} className="text-base text-skyblue" /> Delivered success</div>
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-limepop transition group-hover:rotate-45"><Icon name="north_east" className="text-base text-ink" /></span>
                    </div>
                    <h2 className="mt-4 font-headline text-2xl font-bold tracking-tight sm:text-3xl">{featured.client}</h2>
                    <h3 className="mt-1.5 text-[13px] font-bold text-ink/60">{featured.title}</h3>
                    <p className="mt-2.5 text-[12.5px] leading-relaxed text-ink/55">{featured.summary}</p>
                  </div>
                  <div className="mt-6">
                    <div className="flex flex-wrap gap-1.5">{featured.stack.slice(0, 4).map((s) => <span key={s} className="rounded-full bg-surface px-2.5 py-1 text-[9px] font-bold text-ink/55">{s}</span>)}</div>
                    <div className="mt-4 flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.16em] text-ink">Read the full study <Icon name="arrow_forward" className="text-sm transition group-hover:translate-x-1" /></div>
                  </div>
                </div>
              </Link>
            </Reveal>
          )}

          <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((cs, i) => (
              <Reveal key={cs.slug} delay={Math.min(i, 5) * 50}>
                <Link to={`/case-studies/${cs.slug}`} className="group flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-[#e5e5d9] bg-white transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_26px_55px_-30px_rgba(11,99,229,0.4)]">
                  <div className="relative h-44 overflow-hidden">
                    <Image src={cs.image} alt={`${cs.client} case study`} fill sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 384px" className="object-cover transition-transform duration-[1.5s] group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
                    <span className="absolute left-3.5 top-3.5 rounded-full bg-white/90 px-2.5 py-1 text-[7px] font-extrabold uppercase tracking-widest text-ink backdrop-blur">{cs.category}</span>
                    <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between">
                      <div><div className="text-[8px] font-bold uppercase tracking-widest text-limepop">{cs.service}</div><h3 className="font-headline text-lg font-bold text-white">{cs.client}</h3></div>
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur transition group-hover:bg-limepop group-hover:text-ink"><Icon name="north_east" className="text-base" /></span>
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h4 className="font-headline text-[13.5px] font-bold leading-snug">{cs.title}</h4>
                    <p className="mt-1.5 flex-1 text-[11px] leading-relaxed text-ink/55">{cs.summary}</p>
                    <div className="mt-3.5 flex items-center justify-between border-t border-ink/10 pt-3">
                      {cs.metrics.slice(0, 2).map((m) => <div key={m.label}><span className="font-headline text-[13px] font-bold">{m.value}</span><span className="ml-1.5 text-[7.5px] font-extrabold uppercase tracking-wider text-ink/40">{m.label}</span></div>)}
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CTASection
        eyebrow="Your blueprint"
        title={<>Ready to become the <span className="italic">next study?</span></>}
        text="Bring us the friction. We will bring the architecture, the build and the measurable outcome."
        primary={{ label: "Start a discovery", to: "/contact" }}
        secondary={{ label: "Explore services", to: "/services" }}
      />
    </>
  );
}

export function CaseStudyDetail({ slug }: { slug: string }) {
  const cs = caseStudies.find((c) => c.slug === slug);
  if (!cs) return <NotFoundInline label="Case study" />;
  const others = caseStudies.filter((c) => c.slug !== slug).slice(0, 3);
  return (
    <>
      <section className="px-2 pt-24 sm:px-3 sm:pt-28">
        <div className="mx-auto max-w-[1440px]">
          <Link to="/case-studies" className="inline-flex items-center gap-2 rounded-full border border-[#e0e0d4] bg-white px-4 py-2 text-[10px] font-extrabold uppercase tracking-[0.14em] text-ink/55 transition hover:border-ink hover:text-ink"><Icon name="arrow_back" className="text-sm" /> All case studies</Link>
          <div className="mt-5 overflow-hidden rounded-[1.75rem] border border-[#e5e5d9] bg-white">
            <div className="grid lg:grid-cols-2">
              <div className="p-6 sm:p-9">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-ink px-3 py-1.5 text-[8px] font-extrabold uppercase tracking-widest text-limepop">{cs.category}</span>
                  <span className="rounded-full bg-surface px-3 py-1.5 text-[8px] font-extrabold uppercase tracking-widest text-ink/55">{cs.year}</span>
                  <span className="flex items-center gap-1 rounded-full bg-limepop px-3 py-1.5 text-[8px] font-extrabold uppercase tracking-widest text-ink"><Icon name="verified" className="text-xs" /> Delivered</span>
                </div>
                <h1 className="mt-4 font-headline text-3xl font-bold leading-[1.06] tracking-tight sm:text-4xl">{cs.client}: <span className="text-ink/45">{cs.title}</span></h1>
                <p className="mt-4 text-[13px] font-medium leading-relaxed text-ink/60">{cs.summary}</p>
                <div className="mt-5 grid grid-cols-2 gap-2">
                  <div className="rounded-xl bg-surface p-3.5"><div className="text-[8px] font-extrabold uppercase tracking-widest text-ink/40">Service</div><div className="mt-1 text-[11.5px] font-bold">{cs.service}</div></div>
                  <div className="rounded-xl bg-surface p-3.5"><div className="text-[8px] font-extrabold uppercase tracking-widest text-ink/40">Duration</div><div className="mt-1 text-[11.5px] font-bold">{cs.duration}</div></div>
                </div>
              </div>
              <div className="relative min-h-[240px] lg:min-h-full">
                <Image src={cs.image} alt={`${cs.client} project`} fill sizes="(max-width: 1024px) 100vw, 576px" className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 grid grid-cols-3 gap-2">
                  {cs.metrics.map((m) => (
                    <div key={m.label} className="rounded-xl bg-white/95 px-3 py-2.5 backdrop-blur">
                      <div className="font-headline text-base font-bold sm:text-lg">{m.value}</div>
                      <div className="text-[7px] font-extrabold uppercase tracking-widest text-ink/45">{m.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-2 py-10 sm:px-3">
        <div className="mx-auto grid max-w-[1440px] gap-4 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-8">
            {[
              { n: "01", t: "The challenge", body: cs.challenge },
              { n: "02", t: "The architecture", body: cs.solution },
              { n: "03", t: "The outcome", body: null },
            ].map((s, i) => (
              <Reveal key={s.n} delay={i * 60}>
                <article className="card p-6">
                  <h2 className="font-headline text-xl font-bold tracking-tight"><span className="mr-2 text-ink/25">{s.n}.</span>{s.t}</h2>
                  {s.body && <p className="mt-3 text-[13px] leading-relaxed text-ink/65">{s.body}</p>}
                  {s.n === "02" && <div className="mt-4 flex flex-wrap gap-1.5">{cs.stack.map((t) => <span key={t} className="rounded-full bg-surface px-3 py-1.5 text-[10px] font-bold text-ink/60">{t}</span>)}</div>}
                  {s.n === "03" && <ul className="mt-3 space-y-2.5">{cs.results.map((r) => <li key={r} className="flex gap-2.5 text-[12.5px] leading-relaxed text-ink/65"><Icon name="check_circle" className="mt-0.5 shrink-0 text-base text-skyblue" /> {r}</li>)}</ul>}
                </article>
              </Reveal>
            ))}
          </div>
          <aside className="lg:col-span-4">
            <div className="sticky top-28 space-y-4">
              <div className="rounded-[1.5rem] bg-ink p-6 text-white">
                <span className="eyebrow eyebrow-light">Build something similar</span>
                <p className="mt-3 text-[12px] leading-relaxed text-white/55">Tell us where the friction is. We will send a scoped technical overview before the first call.</p>
                <Link to="/contact" className="mt-4 flex items-center justify-center gap-2 rounded-full bg-limepop py-3 text-[10px] font-extrabold uppercase tracking-[0.14em] text-ink transition hover:bg-white">Start discovery <Icon name="arrow_forward" className="text-sm" /></Link>
              </div>
              <div className="card p-4">
                <div className="px-1 text-[9px] font-extrabold uppercase tracking-[0.2em] text-ink/40">More blueprints</div>
                <div className="mt-2 space-y-1">
                  {others.map((o) => (
                    <Link key={o.slug} to={`/case-studies/${o.slug}`} className="group flex items-center gap-3 rounded-xl p-2 transition hover:bg-surface">
                      <Image src={o.image} alt="" width={40} height={40} className="h-10 w-10 rounded-lg object-cover" />
                      <div className="min-w-0"><div className="truncate text-[11.5px] font-bold">{o.client}</div><div className="text-[8.5px] uppercase tracking-wider text-ink/40">{o.category}</div></div>
                      <Icon name="arrow_forward" className="ml-auto text-sm text-ink/20 group-hover:text-ink" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
      <CTASection />
    </>
  );
}

function NotFoundInline({ label }: { label: string }) {
  return (
    <section className="px-4 pb-20 pt-36">
      <div className="mx-auto max-w-md text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-ink text-limepop"><Icon name="explore_off" className="text-2xl" /></div>
        <h1 className="mt-5 font-headline text-2xl font-bold">{label} not found</h1>
        <p className="mt-2 text-[13px] text-ink/55">This page may have moved. Explore the archive or return to the navigation map.</p>
        <div className="mt-6 flex justify-center gap-2.5"><Link to="/case-studies" className="rounded-full bg-ink px-5 py-3 text-[10px] font-extrabold uppercase tracking-widest text-white">Back to archive</Link><Link to="/navigation" className="rounded-full border border-ink/15 px-5 py-3 text-[10px] font-extrabold uppercase tracking-widest">Map</Link></div>
      </div>
    </section>
  );
}

export function Careers() {
  const [department, setDepartment] = useState("All");
  const [query, setQuery] = useState("");
  const departments = ["All", "Engineering", "Internships", "Marketing & Growth", "Business"];
  const filtered = useMemo(
    () => jobs.filter((j) => (department === "All" || j.department === department) && (j.title + j.summary + j.track).toLowerCase().includes(query.toLowerCase())),
    [department, query]
  );
  const openings = jobs.reduce((acc, j) => acc + j.openings, 0);

  return (
    <>
      <PageHero
        kicker="Careers"
        title={<>Explore the <span className="italic">opportunities</span> at Cynbit.</>}
        description="At Cynbit, we don't just solve problems; we architect human-centric software solutions. We're looking for thinkers who value growth, technical discipline and digital innovation."
        meta={[
          { label: "Open roles", value: String(jobs.length) },
          { label: "Active spots", value: String(openings) },
          { label: "Work model", value: "Remote-first" },
        ]}
      />

      <section className="px-2 py-12 sm:px-3">
        <div className="mx-auto max-w-[1440px]">
          <Reveal><SectionHead eyebrow="Why Cynbit" title={<>Why build <span className="italic">with us?</span></>} description="Beyond the paycheck — an ecosystem where potential is nurtured and technical discipline is rewarded." /></Reveal>
          <div className="mt-8 grid gap-3 md:grid-cols-3">
            {careersPerks.map((p, i) => (
              <Reveal key={p.title} delay={i * 70}>
                <div className="card card-hover h-full p-5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-limepop text-ink"><Icon name={p.icon} /></span>
                  <h3 className="mt-4 font-headline text-[15px] font-bold">{p.title}</h3>
                  <p className="mt-1.5 text-[12px] leading-relaxed text-ink/55">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={80}>
            <div className="mt-4 rounded-[1.75rem] bg-ink p-5 sm:p-6">
              <div className="text-[9px] font-extrabold uppercase tracking-[0.22em] text-limepop">Our operating model</div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {operatingModel.map((m) => (
                  <div key={m.num} className="rounded-2xl bg-white/[0.06] p-4">
                    <div className="font-headline text-[10px] font-extrabold tracking-[0.2em] text-limepop/60">{m.num}</div>
                    <h3 className="mt-2 font-headline text-[13px] font-bold text-white">{m.title}</h3>
                    <p className="mt-1.5 text-[11px] leading-relaxed text-white/50">{m.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="openings" className="px-2 pb-14 sm:px-3">
        <div className="mx-auto max-w-[1440px]">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
              <SectionHead align="left" eyebrow="Open roles" title={<>Find your <span className="italic">track.</span></>} />
              <div className="relative w-full max-w-xs">
                <Icon name="search" className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-lg text-ink/30" />
                <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search roles" aria-label="Search open roles" className={cn(inputClass, "!rounded-full pl-11")} />
              </div>
            </div>
          </Reveal>
          <Reveal delay={50}>
            <div className="mt-5 flex flex-wrap gap-2">
              {departments.map((d) => {
                const count = d === "All" ? jobs.length : jobs.filter((j) => j.department === d).length;
                return (
                  <button key={d} onClick={() => setDepartment(d)} className={cn("rounded-full px-4 py-2 text-[10px] font-extrabold uppercase tracking-[0.1em] transition", department === d ? "bg-ink text-white" : "border border-[#e0e0d4] bg-white text-ink/55 hover:border-ink/30")}>
                    {d} <span className={cn("ml-1.5", department === d ? "text-limepop" : "text-ink/30")}>{count}</span>
                  </button>
                );
              })}
            </div>
          </Reveal>
          <div className="mt-4 space-y-2.5">
            {filtered.map((job, i) => (
              <Reveal key={job.slug} delay={Math.min(i, 6) * 25}>
                <Link to={`/careers/${job.slug}`} className="group flex flex-col gap-3 rounded-2xl border border-[#e5e5d9] bg-white p-5 transition hover:-translate-y-0.5 hover:border-ink/25 hover:shadow-lg sm:flex-row sm:items-center">
                  <div className="sm:w-40 sm:shrink-0">
                    <div className="flex flex-wrap gap-1.5">
                      <span className="rounded-full bg-ink px-2.5 py-1 text-[8px] font-extrabold uppercase tracking-widest text-limepop">{job.type}</span>
                      {job.openings > 1 && <span className="rounded-full bg-limepop px-2.5 py-1 text-[8px] font-extrabold uppercase tracking-widest text-ink">{job.openings} spots</span>}
                    </div>
                    <div className="mt-2 text-[8.5px] font-bold uppercase tracking-wider text-ink/40">{job.track}</div>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-headline text-[15px] font-bold tracking-tight sm:text-base">{job.title}</h3>
                    <p className="mt-0.5 text-[11.5px] text-ink/55">{job.summary}</p>
                    <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-[9.5px] font-semibold text-ink/40">
                      <span className="flex items-center gap-1"><Icon name="location_on" className="text-xs" /> {job.location}</span>
                      <span className="flex items-center gap-1"><Icon name="work_history" className="text-xs" /> {job.experience}</span>
                      <span className="flex items-center gap-1"><Icon name="payments" className="text-xs" /> {job.compensation}</span>
                    </div>
                  </div>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-surface transition group-hover:bg-limepop"><Icon name="arrow_forward" className="text-base" /></span>
                </Link>
              </Reveal>
            ))}
            {filtered.length === 0 && <div className="rounded-2xl border border-dashed border-ink/20 py-14 text-center"><Icon name="search_off" className="text-3xl text-ink/25" /><p className="mt-2 text-sm font-semibold text-ink/55">No roles match that search.</p><button onClick={() => { setQuery(""); setDepartment("All"); }} className="mt-3 text-[11px] font-bold text-skyblue underline">Clear filters</button></div>}
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="No perfect role?"
        title={<>Send us your <span className="italic">best work.</span></>}
        text="We hire for trajectory as much as experience. Share a portfolio or repository and tell us what you want to become excellent at."
        primary={{ label: "Introduce yourself", to: "/contact" }}
        secondary={{ label: "Explore BitElevate", to: "/bitelevate" }}
      />
    </>
  );
}

export function JobDetail({ slug }: { slug: string }) {
  const job = jobs.find((j) => j.slug === slug);
  const toast = useToast();
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", portfolio: "", note: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  if (!job) return <NotFoundInline label="Role" />;
  const related = jobs.filter((j) => j.department === job.department && j.slug !== job.slug).slice(0, 3);

  const apply = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (form.name.trim().length < 2) next.name = "Please enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email)) next.email = "A valid email is required.";
    if (form.portfolio && !/^https?:\/\//.test(form.portfolio)) next.portfolio = "Include the full URL (https://…)";
    setErrors(next);
    if (Object.keys(next).length) return;
    setSent(true);
    toast("Application received. Our talent team will review it.");
  };

  return (
    <>
      <section className="px-2 pt-24 sm:px-3 sm:pt-28">
        <div className="mx-auto max-w-[1440px]">
          <Link to="/careers" className="inline-flex items-center gap-2 rounded-full border border-[#e0e0d4] bg-white px-4 py-2 text-[10px] font-extrabold uppercase tracking-[0.14em] text-ink/55 transition hover:border-ink hover:text-ink"><Icon name="arrow_back" className="text-sm" /> All openings</Link>
          <div className="card mt-5 p-6 sm:p-8">
            <div className="flex flex-wrap gap-2">
              <span className="rounded-full bg-ink px-3 py-1.5 text-[8px] font-extrabold uppercase tracking-widest text-limepop">{job.type}</span>
              <span className="rounded-full bg-surface px-3 py-1.5 text-[8px] font-extrabold uppercase tracking-widest text-ink/55">{job.department}</span>
              <span className="rounded-full bg-limepop px-3 py-1.5 text-[8px] font-extrabold uppercase tracking-widest text-ink">Actively hiring</span>
            </div>
            <h1 className="mt-4 font-headline text-3xl font-bold leading-[1.06] tracking-tight sm:text-4xl">{job.title}</h1>
            <p className="mt-3 max-w-2xl text-[13.5px] font-medium leading-relaxed text-ink/60">{job.summary}</p>
            <div className="mt-6 grid grid-cols-2 gap-2 border-t border-ink/10 pt-5 sm:grid-cols-4">
              {[{ l: "Location", v: job.location, i: "location_on" }, { l: "Experience", v: job.experience, i: "work_history" }, { l: "Track", v: job.track, i: "route" }, { l: "Compensation", v: job.compensation, i: "payments" }].map((m) => (
                <div key={m.l} className="flex items-start gap-2"><Icon name={m.i} className="mt-0.5 text-base text-skyblue" /><div><div className="text-[8px] font-extrabold uppercase tracking-widest text-ink/40">{m.l}</div><div className="mt-0.5 text-[11px] font-bold leading-snug">{m.v}</div></div></div>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button onClick={() => { setOpen(true); setSent(false); }} className="group inline-flex items-center gap-2 rounded-full bg-ink py-2 pl-6 pr-2 text-[11px] font-extrabold uppercase tracking-[0.14em] text-white transition hover:bg-skydeep">
                Apply for this role
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-limepop text-ink transition-transform group-hover:rotate-45"><Icon name="arrow_forward" className="text-sm" /></span>
              </button>
              <span className="text-[10px] font-bold text-ink/40">{job.openings} opening{job.openings > 1 ? "s" : ""} · {job.compensation}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="px-2 py-10 sm:px-3">
        <div className="mx-auto grid max-w-[1440px] gap-4 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-8">
            <Reveal><div className="card p-6"><h2 className="font-headline text-lg font-bold">About the role</h2><p className="mt-2.5 text-[12.5px] leading-relaxed text-ink/65">{job.about}</p></div></Reveal>
            <Reveal delay={50}><div className="card p-6"><h2 className="font-headline text-lg font-bold">What you will own</h2><ul className="mt-3.5 space-y-2.5">{job.responsibilities.map((r) => <li key={r} className="flex gap-2.5 text-[12.5px] leading-relaxed text-ink/65"><Icon name="check_circle" className="mt-0.5 shrink-0 text-base text-skyblue" /> {r}</li>)}</ul></div></Reveal>
            <Reveal delay={100}><div className="card p-6"><h2 className="font-headline text-lg font-bold">What we are looking for</h2><ul className="mt-3.5 space-y-2.5">{job.requirements.map((r) => <li key={r} className="flex gap-2.5 text-[12.5px] leading-relaxed text-ink/65"><Icon name="arrow_right" className="mt-0.5 shrink-0 text-base text-ink" /> {r}</li>)}</ul><div className="mt-4 flex flex-wrap gap-1.5">{job.skills.map((s) => <span key={s} className="rounded-full bg-surface px-3 py-1.5 text-[10px] font-bold text-ink/60">{s}</span>)}</div></div></Reveal>
          </div>
          <aside className="lg:col-span-4">
            <div className="sticky top-28 space-y-4">
              <div className="rounded-[1.5rem] bg-limepop p-5">
                <div className="text-[9px] font-extrabold uppercase tracking-[0.22em] text-ink/55">Hiring flow</div>
                <div className="mt-3.5 space-y-2.5">
                  {["Application & portfolio review", "Technical / craft conversation", "Paid practical exercise", "Founder conversation & offer"].map((s, i) => (
                    <div key={s} className="flex items-center gap-2.5"><span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-ink text-[9px] font-extrabold text-limepop">0{i + 1}</span><span className="text-[11.5px] font-semibold text-ink/75">{s}</span></div>
                  ))}
                </div>
                <button onClick={() => { setOpen(true); setSent(false); }} className="mt-5 w-full rounded-full bg-ink py-3 text-[10px] font-extrabold uppercase tracking-[0.14em] text-white transition hover:bg-skydeep">Start application</button>
              </div>
              {related.length > 0 && (
                <div className="card p-4">
                  <div className="px-1 text-[9px] font-extrabold uppercase tracking-[0.2em] text-ink/40">Related roles</div>
                  <div className="mt-2 space-y-1">{related.map((r) => <Link key={r.slug} to={`/careers/${r.slug}`} className="flex items-center gap-2 rounded-xl p-2.5 transition hover:bg-surface"><span className="flex-1 text-[11.5px] font-bold">{r.title}</span><Icon name="arrow_forward" className="text-sm text-ink/20" /></Link>)}</div>
                </div>
              )}
            </div>
          </aside>
        </div>
      </section>

      <Modal open={open} onClose={() => setOpen(false)} title={`Apply · ${job.title}`}>
        {sent ? (
          <div className="text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-limepop text-ink"><Icon name="check" className="text-3xl" /></div>
            <h3 className="mt-4 font-headline text-xl font-bold">Application received.</h3>
            <p className="mt-2 text-[12.5px] leading-relaxed text-ink/60">Our talent team reviews every application within three working days. If your work fits the track, we will email you the next step.</p>
            <button onClick={() => setOpen(false)} className="mt-5 rounded-full bg-ink px-6 py-3 text-[10px] font-extrabold uppercase tracking-widest text-white">Back to role</button>
          </div>
        ) : (
          <form onSubmit={apply} className="space-y-4" noValidate>
            <div className="rounded-xl bg-limesoft px-4 py-3 text-[11px] font-semibold text-ink/70"><Icon name="verified_user" className="mr-1 text-sm" /> Your details go only to the Cynbit talent team.</div>
            <Field label="Full name" error={errors.name}><input className={inputClass} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your name" /></Field>
            <Field label="Email address" error={errors.email}><input className={inputClass} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@email.com" /></Field>
            <Field label="Portfolio / GitHub / LinkedIn" error={errors.portfolio} hint="A link is better than a paragraph."><input className={inputClass} value={form.portfolio} onChange={(e) => setForm({ ...form, portfolio: e.target.value })} placeholder="https://" /></Field>
            <Field label="Why this role?"><textarea rows={4} className={inputClass} value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} placeholder="One paragraph on your most relevant work." /></Field>
            <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-full bg-ink py-3.5 text-[11px] font-extrabold uppercase tracking-[0.14em] text-white transition hover:bg-skydeep">Send application <Icon name="send" className="text-sm" /></button>
            <p className="text-center text-[9px] text-ink/35">Demo form · no data leaves this browser.</p>
          </form>
        )}
      </Modal>
    </>
  );
}
