"use client";

import { useState } from "react";
import Image from "next/image";
import { impactPhases, storyTimeline, team, values } from "@/data";
import { CTASection, Chip, Counter, Icon, Link, PageHero, Reveal, SectionHead } from "@/components/ui";
import { cn } from "@/utils/cn";

export function Story() {
  const [active, setActive] = useState(0);
  const item = storyTimeline[active];
  return (
    <>
      <PageHero
        kicker="Our story"
        title={<>Cynbit: the <span className="italic">story of a vision.</span></>}
        description="Founded in Jaipur, Rajasthan, Cynbit Technologies was built to create scalable AI solutions, automation systems and modern software products that solve real business problems."
        meta={[
          { label: "Founded", value: "2024 · Jaipur" },
          { label: "Identity", value: "Engineered for optimism" },
          { label: "Footprint", value: "6+ markets" },
        ]}
      />

      <section className="px-2 py-12 sm:px-3">
        <div className="mx-auto max-w-[1440px]">
          <Reveal>
            <div className="flex flex-wrap items-center justify-center gap-2">
              {storyTimeline.map((t, i) => (
                <button
                  key={t.year}
                  onClick={() => setActive(i)}
                  className={cn(
                    "flex items-center gap-2 rounded-full px-5 py-3 text-[11px] font-extrabold uppercase tracking-[0.12em] transition-all",
                    i === active ? "bg-ink text-white shadow-xl" : "border border-[#e0e0d4] bg-white text-ink/55 hover:border-ink/30 hover:text-ink"
                  )}
                >
                  <Icon name={t.icon} className={cn("text-base", i === active && "text-limepop")} /> {t.year}
                </button>
              ))}
            </div>
          </Reveal>
          <Reveal delay={80}>
            <div key={active} className="card mx-auto mt-6 max-w-4xl overflow-hidden p-0">
              <div className="grid sm:grid-cols-5">
                <div className="flex flex-col justify-between bg-ink p-6 text-white sm:p-8">
                  <div>
                    <div className="text-[9px] font-extrabold uppercase tracking-[0.22em] text-limepop">{item.tag}</div>
                    <div className="mt-2 font-headline text-5xl font-bold tracking-tight">{item.year}</div>
                    <h2 className="mt-2 font-headline text-lg font-bold text-white/85">{item.title}</h2>
                  </div>
                  <div className="mt-6 h-1 overflow-hidden rounded-full bg-white/15">
                    <div className="h-full rounded-full bg-limepop transition-all duration-500" style={{ width: `${((active + 1) / storyTimeline.length) * 100}%` }} />
                  </div>
                </div>
                <div className="p-6 sm:col-span-3 sm:p-8">
                  <p className="text-[13.5px] leading-relaxed text-ink/65">{item.text}</p>
                  <div className="mt-5 grid gap-2 sm:grid-cols-2">
                    {item.highlights.map((h) => (
                      <div key={h} className="flex items-center gap-2 rounded-xl bg-surface px-3.5 py-2.5 text-[12px] font-bold text-ink/75"><Icon name="check_circle" className="text-base text-skyblue" /> {h}</div>
                    ))}
                  </div>
                  <div className="mt-6 flex flex-wrap gap-2.5">
                    <Link to="/team" className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-[10px] font-extrabold uppercase tracking-[0.14em] text-white transition hover:bg-skydeep">Meet the architects <Icon name="arrow_forward" className="text-sm" /></Link>
                    <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-limepop px-5 py-3 text-[10px] font-extrabold uppercase tracking-[0.14em] text-ink transition hover:bg-ink hover:text-white">Partner with us</Link>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="px-2 pb-14 sm:px-3">
        <div className="mx-auto max-w-[1440px]">
          <Reveal><SectionHead eyebrow="The compass" title={<>Vision, mission and <Chip icon="track_changes" tone="lime" /> invisible friction</>} description="Two statements we use to make decisions when the roadmap gets noisy." /></Reveal>
          <div className="mt-9 grid gap-4 lg:grid-cols-2">
            {[
              { icon: "visibility", label: "Our vision", title: "The engineering of optimism.", text: "To be the global architectural benchmark for the digital age, engineering resilient infrastructures that bridge technical precision with human warmth.", tags: ["Resilient systems", "Human warmth", "Global benchmark"], dark: false },
              { icon: "track_changes", label: "Our mission", title: "Eliminating the invisible friction.", text: "We build scalable, autonomous ecosystems to democratise innovation and simplify complexity for visionaries worldwide.", tags: ["Autonomous ecosystems", "Democratised innovation", "Simplified complexity"], dark: true },
            ].map((v, i) => (
              <Reveal key={v.label} delay={i * 90}>
                <div className={cn("h-full rounded-[1.75rem] p-6 sm:p-8", v.dark ? "bg-ink text-white" : "card")}>
                  <div className="flex items-center gap-2">
                    <span className={cn("flex h-10 w-10 items-center justify-center rounded-xl", v.dark ? "bg-limepop text-ink" : "bg-ink text-limepop")}><Icon name={v.icon} /></span>
                    <span className={cn("text-[9px] font-extrabold uppercase tracking-[0.22em]", v.dark ? "text-white/50" : "text-ink/45")}>{v.label}</span>
                  </div>
                  <h3 className="mt-5 font-headline text-2xl font-bold tracking-tight sm:text-[1.7rem]">{v.title}</h3>
                  <p className={cn("mt-3 text-[13px] leading-relaxed", v.dark ? "text-white/60" : "text-ink/60")}>{v.text}</p>
                  <div className="mt-5 flex flex-wrap gap-2">{v.tags.map((t) => <span key={t} className={cn("rounded-full px-3 py-1.5 text-[9px] font-bold", v.dark ? "bg-white/10 text-white/60" : "bg-surface text-ink/55")}>{t}</span>)}</div>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 60}>
                <div className="card h-full p-5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-skyblue/10 text-skyblue"><Icon name={v.icon} /></span>
                  <h4 className="mt-3.5 font-headline text-[14px] font-bold">{v.title}</h4>
                  <p className="mt-1.5 text-[11.5px] leading-relaxed text-ink/55">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Next chapter"
        title={<>Build the next <span className="italic">chapter</span> with us.</>}
        text="Interested in architecting the future of digital evolution with our core team?"
        primary={{ label: "Partner with us", to: "/contact" }}
        secondary={{ label: "Meet the architects", to: "/team" }}
      />
    </>
  );
}

export function Team() {
  return (
    <>
      <PageHero
        kicker="Our team"
        title={<>Meet the <span className="italic">architects</span> behind Cynbit.</>}
        description="We assemble a board of digital architects selected for their technical rigor and commitment to a resilient, optimistic future."
        meta={[
          { label: "Status", value: "Architects active" },
          { label: "Projects", value: "100+ delivered" },
          { label: "Core team", value: "15+ specialists" },
        ]}
      />

      <section className="px-2 py-12 sm:px-3">
        <div className="mx-auto max-w-[1440px]">
          <div className="grid gap-3 md:grid-cols-3">
            {[
              { icon: "shield_person", title: "Radical integrity", text: "Leadership bound by technical and ethical transparency." },
              { icon: "verified", title: "Proven rigor", text: "A documented history of solving complex systemic challenges." },
              { icon: "diversity_3", title: "Collaborative hub", text: "A decentralised team ensuring no single point of failure." },
            ].map((v, i) => (
              <Reveal key={v.title} delay={i * 70}>
                <div className="flex h-full items-center gap-3 rounded-2xl border border-[#e5e5d9] bg-white p-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-limepop text-ink"><Icon name={v.icon} /></span>
                  <div><h3 className="font-headline text-[13px] font-bold">{v.title}</h3><p className="mt-0.5 text-[11px] leading-snug text-ink/55">{v.text}</p></div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="mt-10 flex flex-wrap items-end justify-between gap-3">
              <div>
                <span className="eyebrow">Board of architects</span>
                <h2 className="mt-2 font-headline text-2xl font-bold tracking-tight sm:text-3xl">The core leadership</h2>
              </div>
              <div className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[10px] font-bold text-ink/50"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-limedeep" /> 15+ architects across 6 markets</div>
            </div>
          </Reveal>

          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {team.map((m, i) => (
              <Reveal key={m.name} delay={i * 90}>
                <article className="group overflow-hidden rounded-[1.75rem] border border-[#e5e5d9] bg-white transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_28px_60px_-30px_rgba(11,99,229,0.35)]">
                  <div className="relative aspect-[4/3.4] overflow-hidden bg-surface">
                    <Image src={m.photo} alt={`${m.name}, ${m.role} at Cynbit Technologies`} fill sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover object-top grayscale transition-all duration-700 group-hover:scale-[1.03] group-hover:grayscale-0" />
                    <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-[8px] font-extrabold uppercase tracking-[0.16em] text-ink backdrop-blur">{m.role}</span>
                    <a href={m.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${m.name} on LinkedIn`} className="absolute bottom-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-ink text-limepop opacity-0 shadow-lg transition-all group-hover:opacity-100">
                      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm6 0h3.8v1.7h.05c.53-.95 1.83-1.95 3.77-1.95 4.03 0 4.78 2.5 4.78 5.76V21h-4v-5.6c0-1.34-.02-3.06-1.9-3.06-1.9 0-2.19 1.46-2.19 2.97V21H9V9Z" /></svg>
                    </a>
                  </div>
                  <div className="p-5">
                    <h3 className="font-headline text-xl font-bold tracking-tight">{m.name}</h3>
                    <p className="mt-1.5 text-[12px] leading-relaxed text-ink/55">{m.bio}</p>
                    <div className="mt-3 flex flex-wrap gap-1.5">{m.focus.map((f) => <span key={f} className="rounded-full bg-surface px-2.5 py-1 text-[9px] font-bold text-ink/55">{f}</span>)}</div>
                    <p className="mt-4 border-t border-ink/10 pt-3 font-headline text-[11px] font-semibold italic leading-snug text-ink/50">“{m.quote}”</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={100}>
            <div className="mt-4 grid gap-3 rounded-[1.75rem] bg-limepop p-4 sm:grid-cols-3 sm:p-5">
              {[
                { icon: "verified", title: "Expertise verified", text: "Architectural software rigor at global scale." },
                { icon: "public", title: "Global delivery", text: "Distributed architects, one shared standard." },
                { icon: "school", title: "Mentorship built in", text: "Every senior mentors BitElevate cohorts." },
              ].map((f) => (
                <div key={f.title} className="flex items-start gap-3 rounded-2xl bg-ink/[0.06] p-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-ink text-limepop"><Icon name={f.icon} className="text-base" /></span>
                  <div><h3 className="font-headline text-[13px] font-bold">{f.title}</h3><p className="mt-0.5 text-[11px] leading-snug text-ink/60">{f.text}</p></div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <CTASection
        eyebrow="Join the circle"
        title={<>Building the <span className="italic">optimistic</span> future.</>}
        text="Interested in joining our inner circle or collaborating on a high-stakes project?"
        primary={{ label: "Start a conversation", to: "/contact" }}
        secondary={{ label: "View openings", to: "/careers" }}
      />
    </>
  );
}

export function Impact() {
  const [phase, setPhase] = useState(0);
  const p = impactPhases[phase];
  return (
    <>
      <PageHero
        kicker="Social impact"
        title={<>Cynbit for <span className="italic">society.</span></>}
        description="We believe technology is a lever for social progress. Our initiatives evolve alongside the student journey, moving from building raw skills to nurturing resilient individuals."
        meta={[
          { label: "Lives touched", value: "50,000+" },
          { label: "Partnership", value: "Manav Seva Trust" },
          { label: "Focus", value: "Skills + well-being" },
        ]}
      >
        <Link to="/bitelevate" className="group inline-flex items-center gap-2 rounded-full bg-limepop py-2 pl-6 pr-2 text-[11px] font-extrabold uppercase tracking-[0.14em] text-ink transition hover:bg-white">
          Explore BitElevate
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ink text-limepop transition-transform group-hover:rotate-45"><Icon name="arrow_forward" className="text-sm" /></span>
        </Link>
        <Link to="/diaries" className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3.5 text-[11px] font-extrabold uppercase tracking-[0.14em] text-white backdrop-blur transition hover:bg-white/20">
          Read student diaries
        </Link>
      </PageHero>

      <section className="px-2 py-12 sm:px-3">
        <div className="mx-auto grid max-w-[1440px] gap-4 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <div className="card h-full p-6 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="eyebrow">Flagship initiative</span>
                  <h2 className="mt-2 font-headline text-2xl font-bold tracking-tight">BitElevate evolution</h2>
                </div>
                <div className="flex rounded-full bg-surface p-1">
                  {impactPhases.map((ph, i) => (
                    <button key={ph.version} onClick={() => setPhase(i)} className={cn("rounded-full px-4 py-2 text-[10px] font-extrabold uppercase tracking-widest transition", i === phase ? "bg-ink text-limepop shadow" : "text-ink/50 hover:text-ink")}>{ph.version}</button>
                  ))}
                </div>
              </div>
              <div key={phase} className="mt-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-limepop text-ink"><Icon name={p.version === "1.0" ? "terminal" : "favorite"} /></span>
                  <div>
                    <div className="text-[9px] font-extrabold uppercase tracking-[0.2em] text-ink/40">{p.phase}</div>
                    <h3 className="font-headline text-lg font-bold">{p.title} <span className="font-medium text-ink/45">· {p.subtitle}</span></h3>
                  </div>
                </div>
                <p className="mt-3.5 text-[12.5px] leading-relaxed text-ink/60">{p.text}</p>
                <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
                  {p.items.map((it) => (
                    <div key={it.title} className="flex items-start gap-2.5 rounded-xl bg-surface p-3.5">
                      <Icon name={it.icon} className="mt-0.5 text-base text-skyblue" />
                      <div><div className="text-[12px] font-bold">{it.title}</div><div className="mt-0.5 text-[10.5px] leading-snug text-ink/50">{it.text}</div></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={90} className="lg:col-span-5">
            <div className="relative h-full overflow-hidden rounded-[1.75rem] bg-ink p-6 text-white sm:p-7">
              <div className="pointer-events-none absolute inset-0 dot-grid opacity-30" />
              <div className="relative z-10">
                <span className="eyebrow eyebrow-light">Strategic partnership</span>
                <h2 className="mt-3 font-headline text-2xl font-bold tracking-tight">Affiliation with <span className="italic text-limepop">Manav Seva Trust.</span></h2>
                <p className="mt-3 text-[12px] leading-relaxed text-white/55">Foundational Computer and IT teaching for government schools and rural students — bridging the digital divide wherever we can.</p>
                <div className="mt-5 space-y-2">
                  {[
                    { icon: "laptop_chromebook", title: "Rural IT literacy", text: "Weekly teaching" },
                    { icon: "health_and_safety", title: "Community wellness", text: "Health support" },
                    { icon: "school", title: "Govt school support", text: "Hardware + mentors" },
                  ].map((f) => (
                    <div key={f.title} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.05] p-3">
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-limepop/15 text-limepop"><Icon name={f.icon} className="text-base" /></span>
                      <div><div className="text-[12px] font-bold text-white/90">{f.title}</div><div className="text-[10px] text-white/40">{f.text}</div></div>
                    </div>
                  ))}
                </div>
                <div className="mt-5 rounded-2xl bg-limepop p-4 text-center">
                  <div className="font-headline text-4xl font-bold tracking-tight text-ink"><Counter value="50" suffix="k+" /></div>
                  <div className="mt-1 text-[8.5px] font-extrabold uppercase tracking-[0.18em] text-ink/60">Lives touched through community programs</div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="px-2 pb-14 sm:px-3">
        <div className="mx-auto max-w-[1440px]">
          <Reveal><SectionHead eyebrow="Measured outcomes" title={<>Skills compound. So does <Chip icon="favorite" tone="lime" /> confidence.</>} /></Reveal>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { v: "50", s: "k+", l: "Lives touched", icon: "favorite" },
              { v: "38", s: "", l: "Schools supported", icon: "school" },
              { v: "1", s: "k+", l: "Interns graduated", icon: "terminal" },
              { v: "88", s: "%", l: "Placement advancement", icon: "trending_up" },
            ].map((m, i) => (
              <Reveal key={m.l} delay={i * 60}>
                <div className="card card-hover p-5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-ink text-limepop"><Icon name={m.icon} /></span>
                  <div className="mt-4 font-headline text-4xl font-bold tracking-tight"><Counter value={m.v} suffix={m.s} /></div>
                  <div className="mt-1 text-[9px] font-extrabold uppercase tracking-[0.18em] text-ink/40">{m.l}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Get involved"
        title={<>Build the <span className="italic">future</span> with us.</>}
        text="Interested in supporting our initiatives or collaborating on a social project? Our community team would love to hear from you."
        primary={{ label: "Partner with us", to: "/contact" }}
        secondary={{ label: "Explore our software", to: "/services" }}
      />
    </>
  );
}
