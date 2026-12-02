"use client";

import { useEffect, useMemo, useState } from "react";
import { blogPosts } from "@/data";
import { CTASection, Icon, Link, PageHero, Reveal, useToast } from "@/components/ui";
import { cn } from "@/utils/cn";

const categories = ["All Insights", "IT Strategy", "Marketing", "Education", "Cloud Architecture", "Community", "Business Automation", "Web Development", "AI Chatbots"];
const categoryMeta: Record<string, { icon: string; tone: string }> = {
  "IT Strategy": { icon: "insights", tone: "from-skydeep to-skyblue" },
  Marketing: { icon: "campaign", tone: "from-ink to-[#3a3f2a]" },
  Education: { icon: "school", tone: "from-[#6b5a00] to-[#b89a12]" },
  "Cloud Architecture": { icon: "cloud", tone: "from-skyblue to-[#6fb7ff]" },
  Community: { icon: "groups", tone: "from-[#5b3d7a] to-[#9575b8]" },
  "Business Automation": { icon: "settings_suggest", tone: "from-[#3f5a00] to-[#a3c214]" },
  "Web Development": { icon: "terminal", tone: "from-[#1e3a5f] to-[#4a7fa5]" },
  "AI Chatbots": { icon: "psychology", tone: "from-[#7a3a55] to-[#c27a93]" },
};

export function NewsletterBand() {
  const toast = useToast();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  return (
    <Reveal>
      <div className="rounded-[1.75rem] bg-limepop px-6 py-8 sm:px-8">
        <div className="grid gap-5 lg:grid-cols-2 lg:items-center">
          <div>
            <div className="flex items-center gap-2 text-[9px] font-extrabold uppercase tracking-[0.22em] text-ink/55"><Icon name="send" className="text-sm" /> Weekly briefing</div>
            <h3 className="mt-2 font-headline text-2xl font-bold tracking-tight">Join 25,000+ architects of the future.</h3>
            <p className="mt-1.5 max-w-md text-[12px] font-medium leading-relaxed text-ink/60">Zero spam. One editorial email per week with our most impactful research, tech trends and community updates.</p>
          </div>
          {done ? (
            <div className="flex items-center gap-2.5 rounded-2xl bg-ink px-5 py-4 text-[13px] font-bold text-limepop"><Icon name="check_circle" fill className="text-xl" /> You're subscribed. See you on Friday.</div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { setError("Enter a valid email."); return; } setError(""); setDone(true); toast("Subscribed to the weekly briefing."); }} noValidate>
              <div className="flex items-center gap-1.5 rounded-full bg-white p-1.5 pl-5 shadow-sm">
                <input value={email} onChange={(e) => { setEmail(e.target.value); setError(""); }} placeholder="you@company.com" aria-label="Newsletter email" className="w-full bg-transparent text-[13px] font-semibold text-ink outline-none placeholder:text-ink/30" />
                <button type="submit" className="flex shrink-0 items-center gap-1.5 rounded-full bg-ink px-5 py-3 text-[10px] font-extrabold uppercase tracking-[0.12em] text-white transition hover:bg-skydeep">Subscribe <Icon name="arrow_forward" className="text-sm" /></button>
              </div>
              {error && <p className="mt-1.5 text-[10px] font-semibold text-red-700">{error}</p>}
              <p className="mt-2 text-[9px] text-ink/45">By subscribing you agree to our <Link to="/privacy" className="underline underline-offset-2">Privacy Policy</Link>.</p>
            </form>
          )}
        </div>
      </div>
    </Reveal>
  );
}

export function Blog() {
  const [category, setCategory] = useState("All Insights");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const perPage = 6;
  const filtered = useMemo(
    () => blogPosts.filter((p) => (category === "All Insights" || p.category === category) && (p.title + p.excerpt + p.category).toLowerCase().includes(query.toLowerCase())),
    [category, query]
  );
  useEffect(() => setPage(1), [category, query]);
  const pages = Math.max(1, Math.ceil(filtered.length / perPage));
  const current = filtered.slice((page - 1) * perPage, page * perPage);
  const featured = blogPosts.find((p) => p.featured) ?? blogPosts[0];
  const showFeatured = category === "All Insights" && !query;
  const meta = categoryMeta[featured.category] ?? categoryMeta["IT Strategy"];

  return (
    <>
      <PageHero
        kicker="Insights & archives"
        title={<>Architecting <span className="italic">knowledge.</span></>}
        description="Technical writing on AI agent deployment, modern web architecture, growth engineering and the operating systems of ambitious teams."
        meta={[
          { label: "Published", value: `${blogPosts.length} deep dives` },
          { label: "Editorial", value: "Weekly" },
          { label: "Readers", value: "25k+ architects" },
        ]}
      >
        <div className="relative w-full max-w-md">
          <Icon name="search" className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-lg text-white/50" />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search the archive…" aria-label="Search articles" className="w-full rounded-full border border-white/25 bg-white/10 py-3.5 pl-11 pr-10 text-[13px] font-semibold text-white outline-none backdrop-blur transition placeholder:text-white/45 focus:bg-white/15" />
          {query && <button onClick={() => setQuery("")} aria-label="Clear search" className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/60 hover:text-white"><Icon name="close" className="text-lg" /></button>}
        </div>
      </PageHero>

      <section className="px-2 py-12 sm:px-3">
        <div className="mx-auto max-w-[1440px]">
          <Reveal>
            <div className="no-scrollbar flex items-center justify-start gap-2 overflow-x-auto pb-1 lg:justify-center">
              {categories.map((c) => (
                <button key={c} onClick={() => setCategory(c)} className={cn("shrink-0 rounded-full px-3.5 py-2 text-[9px] font-extrabold uppercase tracking-[0.1em] transition", category === c ? "bg-ink text-white" : "border border-[#e0e0d4] bg-white text-ink/55 hover:border-ink/30")}>{c}</button>
              ))}
            </div>
          </Reveal>

          {showFeatured && (
            <Reveal className="mt-6">
              <Link to={`/blog/${featured.slug}`} className="group grid overflow-hidden rounded-[1.75rem] border border-[#e5e5d9] bg-white transition-all hover:shadow-[0_30px_70px_-35px_rgba(11,99,229,0.4)] lg:grid-cols-12">
                <div className={cn("relative flex min-h-[220px] flex-col justify-between overflow-hidden bg-gradient-to-br p-6 text-white lg:col-span-5 lg:min-h-[320px]", meta.tone)}>
                  <div className="pointer-events-none absolute inset-0 dot-grid opacity-30" />
                  <div className="relative z-10 flex items-center justify-between">
                    <span className="flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1.5 text-[8px] font-extrabold uppercase tracking-[0.14em] backdrop-blur"><Icon name="star" fill className="text-xs" /> Featured insight</span>
                    <Icon name={meta.icon} className="text-2xl text-white/40" />
                  </div>
                  <div className="relative z-10">
                    <div className="text-[9px] font-extrabold uppercase tracking-[0.18em] text-white/60">{featured.category} · {featured.readTime}</div>
                    <div className="mt-4 grid grid-cols-6 items-end gap-1.5 opacity-60">
                      {[40, 62, 50, 78, 66, 92].map((h, i) => <div key={i} className="rounded-sm bg-white/50" style={{ height: `${h * 0.7}px` }} />)}
                    </div>
                  </div>
                </div>
                <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
                  <div>
                    <div className="flex items-center gap-2 text-[9px] font-extrabold uppercase tracking-[0.18em] text-ink/40"><span className="h-1.5 w-1.5 rounded-full bg-limedeep" /> Editor's pick</div>
                    <h2 className="mt-3 font-headline text-2xl font-bold leading-tight tracking-tight sm:text-3xl">{featured.title}</h2>
                    <p className="mt-3 text-[12.5px] leading-relaxed text-ink/55">{featured.excerpt}</p>
                  </div>
                  <div className="mt-6 flex items-center gap-3 border-t border-ink/10 pt-4">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink font-headline text-[11px] font-extrabold text-limepop">C</span>
                    <div><div className="text-[11px] font-bold">{featured.author}</div><div className="text-[8px] font-bold uppercase tracking-widest text-ink/40">Engineering core</div></div>
                    <span className="ml-auto flex h-9 w-9 items-center justify-center rounded-full bg-limepop transition group-hover:rotate-45"><Icon name="arrow_forward" className="text-base" /></span>
                  </div>
                </div>
              </Link>
            </Reveal>
          )}

          <div className="mt-8 flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-headline text-lg font-bold tracking-tight">{query ? `Results for “${query}”` : category === "All Insights" ? "More from the lab" : category}</h2>
            <span className="text-[9px] font-bold uppercase tracking-widest text-ink/35">{filtered.length} articles · page {page} of {pages}</span>
          </div>

          <div className="mt-4 grid gap-3.5 md:grid-cols-2 lg:grid-cols-3">
            {current.map((post, i) => {
              const m = categoryMeta[post.category] ?? categoryMeta["IT Strategy"];
              return (
                <Reveal key={post.slug} delay={Math.min(i, 5) * 50}>
                  <Link to={`/blog/${post.slug}`} className="group flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-[#e5e5d9] bg-white transition-all duration-500 hover:-translate-y-1.5 hover:border-ink/20 hover:shadow-[0_26px_55px_-30px_rgba(11,99,229,0.35)]">
                    <div className={cn("relative h-28 overflow-hidden bg-gradient-to-br p-4", m.tone)}>
                      <div className="pointer-events-none absolute inset-0 dot-grid opacity-30" />
                      <div className="relative z-10 flex items-center justify-between">
                        <span className="rounded-full bg-white/20 px-2.5 py-1 text-[7.5px] font-extrabold uppercase tracking-widest text-white backdrop-blur">{post.category}</span>
                        <Icon name={m.icon} className="text-xl text-white/40" />
                      </div>
                      <div className="absolute bottom-3.5 left-4 right-4 flex items-end gap-1 opacity-50">{[30, 52, 40, 66, 58, 78, 62, 88].map((h, hi) => <div key={hi} className="w-full rounded-sm bg-white/50" style={{ height: `${h * 0.24}px` }} />)}</div>
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex items-center gap-2 text-[8px] font-bold uppercase tracking-widest text-ink/40"><Icon name="schedule" className="text-xs" /> {post.readTime} <span className="h-1 w-1 rounded-full bg-ink/20" /> {post.date}</div>
                      <h3 className="mt-2.5 font-headline text-[15px] font-bold leading-snug tracking-tight">{post.title}</h3>
                      <p className="mt-2 flex-1 text-[11.5px] leading-relaxed text-ink/55">{post.excerpt}</p>
                      <div className="mt-4 flex items-center gap-2 border-t border-ink/10 pt-3">
                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-ink font-headline text-[9px] font-extrabold text-limepop">C</span>
                        <span className="text-[9.5px] font-bold text-ink/55">{post.author}</span>
                        <Icon name="arrow_forward" className="ml-auto text-base text-ink/25 transition group-hover:translate-x-1 group-hover:text-ink" />
                      </div>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>

          {current.length === 0 && (
            <div className="mt-5 rounded-[1.5rem] border border-dashed border-ink/20 py-14 text-center">
              <Icon name="search_off" className="text-3xl text-ink/25" />
              <p className="mt-2 text-sm font-semibold text-ink/55">No insights match that search.</p>
              <button onClick={() => { setQuery(""); setCategory("All Insights"); }} className="mt-3 text-[11px] font-bold text-skyblue underline underline-offset-4">Clear filters</button>
            </div>
          )}

          {pages > 1 && (
            <div className="mt-7 flex items-center justify-center gap-2">
              <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1} className="flex items-center gap-1 rounded-full border border-ink/15 bg-white px-4 py-2.5 text-[10px] font-bold transition hover:bg-surface disabled:cursor-not-allowed disabled:opacity-35"><Icon name="west" className="text-sm" /> Previous</button>
              {Array.from({ length: pages }).map((_, i) => (
                <button key={i} onClick={() => setPage(i + 1)} aria-label={`Page ${i + 1}`} className={cn("h-9 w-9 rounded-full text-[11px] font-extrabold transition", page === i + 1 ? "bg-ink text-limepop" : "border border-ink/15 bg-white text-ink/55 hover:border-ink/30")}>{i + 1}</button>
              ))}
              <button onClick={() => setPage((p) => Math.min(pages, p + 1))} disabled={page === pages} className="flex items-center gap-1 rounded-full border border-ink/15 bg-white px-4 py-2.5 text-[10px] font-bold transition hover:bg-surface disabled:cursor-not-allowed disabled:opacity-35">Next <Icon name="east" className="text-sm" /></button>
            </div>
          )}

          <div className="mt-10"><NewsletterBand /></div>
        </div>
      </section>
    </>
  );
}

export function BlogPost({ slug }: { slug: string }) {
  const post = blogPosts.find((p) => p.slug === slug);
  const toast = useToast();
  const [progress, setProgress] = useState(0);
  const [useful, setUseful] = useState<null | boolean>(null);
  useEffect(() => {
    const onScroll = () => {
      const article = document.getElementById("article-body");
      if (!article) return;
      const total = article.offsetHeight - window.innerHeight * 0.4;
      const read = Math.min(Math.max((window.scrollY - article.offsetTop + window.innerHeight * 0.4) / total, 0), 1);
      setProgress(read * 100);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [slug]);
  if (!post) {
    return (
      <section className="px-4 pb-20 pt-36"><div className="mx-auto max-w-md text-center"><div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-ink text-limepop"><Icon name="menu_book" className="text-2xl" /></div><h1 className="mt-4 font-headline text-2xl font-bold">This insight could not be found.</h1><p className="mt-2 text-[13px] text-ink/55">The article may have moved. Browse the archive to keep reading.</p><Link to="/blog" className="mt-5 inline-flex rounded-full bg-ink px-5 py-3 text-[10px] font-extrabold uppercase tracking-widest text-white">Back to insights</Link></div></section>
    );
  }
  const related = blogPosts.filter((p) => p.slug !== post.slug && p.category === post.category).slice(0, 2);
  const fillers = blogPosts.filter((p) => p.slug !== post.slug && p.category !== post.category).slice(0, 2);
  const suggestions = [...related, ...fillers].slice(0, 3);
  const meta = categoryMeta[post.category] ?? categoryMeta["IT Strategy"];

  return (
    <>
      <div className="fixed inset-x-0 top-0 z-[105] h-[3px]"><div className="h-full bg-limepop transition-[width]" style={{ width: `${progress}%` }} /></div>
      <section className="px-2 pt-24 sm:px-3 sm:pt-28">
        <div className="mx-auto max-w-3xl">
          <Link to="/blog" className="inline-flex items-center gap-2 rounded-full border border-[#e0e0d4] bg-white px-4 py-2 text-[10px] font-extrabold uppercase tracking-[0.14em] text-ink/55 transition hover:border-ink hover:text-ink"><Icon name="arrow_back" className="text-sm" /> Insights archive</Link>
          <div className="card mt-5 p-6 text-center sm:p-8">
            <div className="flex flex-wrap items-center justify-center gap-2">
              <span className={cn("flex items-center gap-1.5 rounded-full bg-gradient-to-r px-3 py-1.5 text-[8px] font-extrabold uppercase tracking-widest text-white", meta.tone)}><Icon name={meta.icon} className="text-xs" />{post.category}</span>
              <span className="rounded-full bg-surface px-3 py-1.5 text-[8px] font-extrabold uppercase tracking-widest text-ink/55">{post.readTime}</span>
              <span className="text-[9px] font-semibold text-ink/40">{post.date}</span>
            </div>
            <h1 className="mx-auto mt-4 max-w-2xl font-headline text-2xl font-bold leading-[1.1] tracking-tight sm:text-4xl">{post.title}</h1>
            <p className="mx-auto mt-3 max-w-xl text-[13px] font-medium leading-relaxed text-ink/60">{post.excerpt}</p>
            <div className="mx-auto mt-5 flex max-w-xl flex-wrap items-center justify-center gap-3 border-t border-ink/10 pt-4">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink font-headline text-[11px] font-extrabold text-limepop">C</span>
              <div className="text-left"><div className="text-[11.5px] font-bold">{post.author}</div><div className="text-[8px] font-bold uppercase tracking-widest text-ink/40">Engineering core</div></div>
              <div className="ml-auto flex items-center gap-2">
                <button onClick={() => { navigator.clipboard?.writeText(window.location.href); toast("Article link copied."); }} aria-label="Copy article link" className="flex h-8 w-8 items-center justify-center rounded-full bg-surface text-ink/50 transition hover:bg-limepop hover:text-ink"><Icon name="link" className="text-sm" /></button>
                <a href="https://www.linkedin.com/company/cynbit-in/" target="_blank" rel="noopener noreferrer" aria-label="Share on LinkedIn" className="flex h-8 w-8 items-center justify-center rounded-full bg-surface text-ink/50 transition hover:bg-limepop hover:text-ink"><Icon name="share" className="text-sm" /></a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-2 py-8 sm:px-3">
        <div className="mx-auto grid max-w-[1440px] gap-4 lg:grid-cols-12">
          <article id="article-body" className="scroll-mt-28 lg:col-span-8">
            <div className="card p-6 sm:p-8">
              <div className="space-y-7">
                {post.sections.map((s, i) => (
                  <section key={s.heading} id={`section-${i}`} className="scroll-mt-32">
                    <div className="flex items-center gap-3">
                      <span className="font-headline text-[10px] font-extrabold tracking-widest text-ink/25">{String(i + 1).padStart(2, "0")}</span>
                      <h2 className="font-headline text-lg font-bold tracking-tight sm:text-xl">{s.heading}</h2>
                    </div>
                    <div className="mt-2.5 space-y-3">
                      {s.body.map((p, pi) => <p key={pi} className="text-[13px] leading-relaxed text-ink/70">{p}</p>)}
                    </div>
                    {i === 1 && (
                      <blockquote className="my-5 rounded-2xl bg-limepop p-5 font-headline text-[15px] font-semibold italic leading-relaxed text-ink">
                        “Systems that are not evaluated drift into expensive folklore.”
                      </blockquote>
                    )}
                  </section>
                ))}
              </div>
              <div className="mt-7 rounded-2xl bg-surface p-5">
                <div className="flex items-center gap-2 text-[9px] font-extrabold uppercase tracking-[0.18em] text-ink"><Icon name="lightbulb" className="text-base" /> Key takeaways</div>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {["Start with one high-frequency workflow.", "Instrument the path, not only the outcome.", "Assign a human owner to every automation.", "Reserve 20% of budget for evaluation."].map((t) => <li key={t} className="flex items-start gap-2 text-[11.5px] font-medium leading-relaxed text-ink/65"><Icon name="check_circle" className="mt-0.5 text-sm text-skyblue" /> {t}</li>)}
                </ul>
              </div>
              <div className="mt-6 flex flex-col items-start justify-between gap-3 border-t border-ink/10 pt-5 sm:flex-row sm:items-center">
                <div><div className="text-[11px] font-bold">Was this insight useful?</div><div className="text-[9px] text-ink/40">Your signal shapes what we research next.</div></div>
                <div className="flex gap-2">
                  {[{ l: "Yes", v: true, i: "thumb_up" }, { l: "Not yet", v: false, i: "thumb_down" }].map((b) => (
                    <button key={b.l} onClick={() => { setUseful(b.v); toast(b.v ? "Thank you. We'll keep going deeper." : "Noted. Tell us what was missing via Contact."); }} className={cn("flex items-center gap-1.5 rounded-full border px-4 py-2.5 text-[10px] font-bold transition", useful === b.v ? "border-ink bg-ink text-limepop" : "border-ink/15 text-ink/55 hover:border-ink/30")}><Icon name={b.i} className="text-sm" /> {b.l}</button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-4 rounded-[1.5rem] bg-ink p-5 text-white sm:p-6">
              <div className="flex items-start gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-limepop font-headline text-[15px] font-extrabold text-ink">C</span>
                <div>
                  <div className="text-[8px] font-extrabold uppercase tracking-[0.18em] text-limepop/70">Written by</div>
                  <h4 className="mt-1 font-headline text-[15px] font-bold">{post.author}</h4>
                  <p className="mt-1.5 text-[11px] leading-relaxed text-white/50">We architect autonomous AI agents, production software and growth systems for teams that need outcomes rather than slideware.</p>
                  <div className="mt-2.5 flex gap-4 text-[10px] font-bold text-limepop"><Link to="/services" className="hover:underline">Our services</Link><Link to="/case-studies" className="hover:underline">Case studies</Link></div>
                </div>
              </div>
            </div>
          </article>

          <aside className="lg:col-span-4">
            <div className="sticky top-28 space-y-4">
              <div className="card p-5">
                <div className="px-1 text-[9px] font-extrabold uppercase tracking-[0.18em] text-ink/40">On this page</div>
                <nav className="mt-2 space-y-0.5">
                  {post.sections.map((s, i) => (
                    <button key={s.heading} onClick={() => document.getElementById(`section-${i}`)?.scrollIntoView({ behavior: "smooth", block: "start" })} className="group flex w-full items-start gap-2 rounded-lg px-2 py-2 text-left transition hover:bg-surface">
                      <span className="mt-0.5 font-headline text-[8px] font-extrabold text-ink/30">0{i + 1}</span>
                      <span className="text-[11px] font-semibold leading-snug text-ink/60 group-hover:text-ink">{s.heading}</span>
                    </button>
                  ))}
                </nav>
                <div className="mt-2 border-t border-ink/10 px-1 pt-3"><div className="flex justify-between text-[8px] font-extrabold uppercase tracking-widest text-ink/35"><span>Reading progress</span><span>{Math.round(progress)}%</span></div><div className="mt-2 h-1 overflow-hidden rounded-full bg-ink/10"><div className="h-full rounded-full bg-gradient-to-r from-skyblue to-limedeep transition-all" style={{ width: `${progress}%` }} /></div></div>
              </div>
              <div className="rounded-[1.5rem] bg-limepop p-5">
                <Icon name="mail" className="text-xl" />
                <h4 className="mt-1.5 font-headline text-[14px] font-bold">One email. Every Friday.</h4>
                <p className="mt-1 text-[11px] text-ink/60">The best of our research, no filler.</p>
                <NewsletterMini />
              </div>
              <div className="card p-4">
                <div className="px-1 text-[9px] font-extrabold uppercase tracking-[0.18em] text-ink/40">Keep reading</div>
                <div className="mt-2 space-y-1">
                  {suggestions.map((s) => (
                    <Link key={s.slug} to={`/blog/${s.slug}`} className="group block rounded-xl p-2.5 transition hover:bg-surface">
                      <div className="text-[8px] font-extrabold uppercase tracking-widest text-skyblue">{s.category}</div>
                      <div className="mt-1 text-[11.5px] font-bold leading-snug">{s.title}</div>
                    </Link>
                  ))}
                </div>
                <Link to="/blog" className="mt-2 flex items-center gap-1 px-2.5 text-[9px] font-extrabold uppercase tracking-widest">All insights <Icon name="arrow_forward" className="text-sm" /></Link>
              </div>
            </div>
          </aside>
        </div>
      </section>
      <CTASection
        eyebrow="From reading to building"
        title={<>Turn the insight into a <span className="italic">working system.</span></>}
        text="Our architects can audit your current workflow and show you exactly where automation earns its keep."
        primary={{ label: "Start a discovery", to: "/contact" }}
        secondary={{ label: "Explore services", to: "/services" }}
      />
    </>
  );
}

function NewsletterMini() {
  const toast = useToast();
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  return done ? (
    <div className="mt-3 flex items-center gap-2 text-[11px] font-bold"><Icon name="check_circle" fill className="text-base" /> Subscribed.</div>
  ) : (
    <form onSubmit={(e) => { e.preventDefault(); if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return; setDone(true); toast("Subscribed to the weekly briefing."); }} className="mt-3 space-y-2">
      <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@email.com" aria-label="Email for newsletter" className="w-full rounded-xl border border-ink/10 bg-white px-3 py-2.5 text-[11px] font-medium outline-none focus:border-ink/30" />
      <button type="submit" className="w-full rounded-full bg-ink py-2.5 text-[10px] font-extrabold uppercase tracking-widest text-white transition hover:bg-skydeep">Join the briefing</button>
    </form>
  );
}
