"use client";

import { useMemo, useState } from "react";
import { diaryEntries } from "@/data";
import { CTASection, Field, Icon, Link, Modal, PageHero, Reveal, inputClass, useToast } from "@/components/ui";
import { cn } from "@/utils/cn";

function ShareModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const toast = useToast();
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ role: "", story: "", consent: false });
  const [error, setError] = useState("");
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.story.trim().length < 40) { setError("Share at least a few sentences so the entry has context."); return; }
    if (!form.consent) { setError("Please confirm the anonymity and moderation note."); return; }
    setError("");
    setSent(true);
    toast("Entry received. A moderator will review it with care.");
  };
  return (
    <Modal open={open} onClose={() => { onClose(); setSent(false); setError(""); }} title="Share my entry">
      {sent ? (
        <div className="text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-limepop text-ink"><Icon name="favorite" fill className="text-2xl" /></div>
          <h3 className="mt-4 font-headline text-xl font-bold">Thank you for trusting us.</h3>
          <p className="mt-2 text-[12.5px] leading-relaxed text-ink/60">A moderator will read your entry before it appears. You are not alone in this.</p>
          <button onClick={() => { onClose(); setSent(false); }} className="mt-5 rounded-full bg-ink px-6 py-3 text-[10px] font-extrabold uppercase tracking-widest text-white">Close</button>
        </div>
      ) : (
        <form onSubmit={submit} className="space-y-4" noValidate>
          <div className="rounded-xl bg-limesoft px-4 py-3 text-[11px] leading-relaxed text-ink/70"><Icon name="lock" className="mr-1 text-sm" /> Entries are published anonymously. Please avoid names of people or institutions.</div>
          <Field label="Who are you? (optional)"><input className={inputClass} value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} placeholder="e.g. 3rd year, CSE" /></Field>
          <Field label="Your entry" hint="Written from the heart is enough. Minimum 40 characters.">
            <textarea rows={6} className={inputClass} value={form.story} onChange={(e) => setForm({ ...form, story: e.target.value })} placeholder="What has been on your mind lately?" />
          </Field>
          <label className="flex cursor-pointer items-start gap-2.5 text-[11px] leading-relaxed text-ink/60">
            <input type="checkbox" checked={form.consent} onChange={(e) => setForm({ ...form, consent: e.target.checked })} className="mt-0.5 h-4 w-4 accent-[#0b63e5]" />
            I understand that my entry will be reviewed by a moderator and may be published anonymously in the Student Diaries archive.
          </label>
          {error && <p className="text-[11px] font-semibold text-red-600">{error}</p>}
          <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-full bg-ink py-3.5 text-[11px] font-extrabold uppercase tracking-[0.14em] text-white transition hover:bg-skydeep">Submit anonymously <Icon name="send" className="text-sm" /></button>
          <p className="text-center text-[9px] text-ink/35">This is a demonstration form. Nothing is stored or sent.</p>
        </form>
      )}
    </Modal>
  );
}

export function Diaries() {
  const [tag, setTag] = useState("All");
  const [share, setShare] = useState(false);
  const tags = ["All", ...Array.from(new Set(diaryEntries.map((d) => d.tag)))];
  const filtered = useMemo(() => (tag === "All" ? diaryEntries : diaryEntries.filter((d) => d.tag === tag)), [tag]);

  return (
    <>
      <PageHero
        kicker="Student diaries · 2025"
        title={<>Student diaries: <span className="italic">unheard stories.</span></>}
        description="Raw, unfiltered stories from the next generation of software architects. Documenting the shift from theoretical learning to professional execution, and everything in between."
        meta={[
          { label: "Archive", value: `${diaryEntries.length} entries` },
          { label: "Authorship", value: "Fully anonymous" },
          { label: "Status", value: "Open for entries" },
        ]}
      >
        <button onClick={() => setShare(true)} className="group inline-flex items-center gap-2 rounded-full bg-limepop py-2 pl-6 pr-2 text-[11px] font-extrabold uppercase tracking-[0.14em] text-ink transition hover:bg-white">
          Share my entry
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ink text-limepop transition-transform group-hover:rotate-45"><Icon name="edit_note" className="text-sm" /></span>
        </button>
        <Link to="/bitelevate" className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3.5 text-[11px] font-extrabold uppercase tracking-[0.14em] text-white backdrop-blur transition hover:bg-white/20">
          Start your story
        </Link>
      </PageHero>

      <section className="px-2 py-12 sm:px-3">
        <div className="mx-auto max-w-[1440px]">
          <Reveal>
            <div className="flex flex-wrap items-center justify-center gap-2">
              {tags.map((t) => (
                <button key={t} onClick={() => setTag(t)} className={cn("rounded-full px-3.5 py-2 text-[9.5px] font-extrabold uppercase tracking-[0.1em] transition", tag === t ? "bg-ink text-white" : "border border-[#e0e0d4] bg-white text-ink/55 hover:border-ink/30")}>{t}</button>
              ))}
            </div>
            <p className="mt-3 text-center text-[9px] font-bold uppercase tracking-widest text-ink/35">Showing {filtered.length} of {diaryEntries.length}</p>
          </Reveal>

          <div className="mt-6 grid gap-3.5 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((d, i) => (
              <Reveal key={d.slug} delay={Math.min(i, 6) * 50}>
                <Link to={`/diaries/${d.slug}`} className={cn("group flex h-full flex-col rounded-[1.5rem] border border-[#e5e5d9] bg-white p-6 transition-all duration-500 hover:-translate-y-1.5 hover:border-ink/20 hover:shadow-[0_26px_55px_-30px_rgba(11,99,229,0.35)]", i === 0 && "md:col-span-2 lg:col-span-2")}>
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-ink text-limepop transition-colors group-hover:bg-skyblue group-hover:text-white"><Icon name={d.icon} /></span>
                    <div className="flex items-center gap-2 text-[8px] font-extrabold uppercase tracking-widest text-ink/35"><span className="rounded-full bg-limepop px-2 py-1 text-ink">{d.tag}</span><span>{d.readTime}</span></div>
                  </div>
                  <blockquote className={cn("mt-4 font-headline font-bold leading-snug tracking-tight", i === 0 ? "text-xl sm:text-2xl" : "text-[17px]")}>
                    <span className="mr-1 text-skyblue/40">“</span>{d.quote}<span className="ml-0.5 text-skyblue/40">”</span>
                  </blockquote>
                  <p className={cn("mt-2 leading-relaxed text-ink/55", i === 0 ? "text-[12.5px]" : "text-[11.5px]")}>{d.excerpt}</p>
                  <div className="mt-auto flex items-center gap-2.5 border-t border-ink/10 pt-4" style={{ marginTop: "auto", paddingTop: "1rem" }}>
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-ink text-[9px] font-extrabold text-limepop">{d.author.charAt(0)}</span>
                    <div><div className="text-[10px] font-bold">{d.author}</div><div className="text-[8px] font-semibold uppercase tracking-wider text-ink/40">{d.role} · {d.date}</div></div>
                    <span className="ml-auto flex h-8 w-8 items-center justify-center rounded-full bg-surface transition group-hover:bg-limepop"><Icon name="arrow_forward" className="text-sm" /></span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          <Reveal delay={80}>
            <div className="mt-4 flex flex-col items-start justify-between gap-4 rounded-[1.5rem] bg-limepop p-6 sm:flex-row sm:items-center">
              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-ink text-limepop"><Icon name="favorite" /></span>
                <div>
                  <h3 className="font-headline text-[15px] font-bold">A note on care.</h3>
                  <p className="mt-1 max-w-xl text-[11.5px] leading-relaxed text-ink/65">Student Diaries is moderated with consent and anonymity. If an entry resonates a little too closely, please speak to a counsellor or someone you trust.</p>
                </div>
              </div>
              <Link to="/contact" className="shrink-0 rounded-full bg-ink px-5 py-2.5 text-[10px] font-extrabold uppercase tracking-[0.14em] text-white transition hover:bg-skydeep">Talk to a mentor</Link>
            </div>
          </Reveal>
        </div>
      </section>

      <ShareModal open={share} onClose={() => setShare(false)} />
      <CTASection
        eyebrow="Ready to write your story?"
        title={<>The next entry could be <span className="italic">yours.</span></>}
        text="Join the BitElevate movement and build the technical rigor required for global impact. Your experience deserves a witness."
        primary={{ label: "Join BitElevate", to: "/bitelevate" }}
        secondary={{ label: "Speak to a mentor", to: "/contact" }}
      />
    </>
  );
}

export function DiaryDetail({ slug }: { slug: string }) {
  const index = diaryEntries.findIndex((d) => d.slug === slug);
  const entry = diaryEntries[index];
  const [share, setShare] = useState(false);
  const toast = useToast();
  if (!entry) {
    return (
      <section className="px-4 pb-20 pt-36"><div className="mx-auto max-w-md text-center"><div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-ink text-limepop"><Icon name="auto_stories" className="text-2xl" /></div><h1 className="mt-4 font-headline text-2xl font-bold">This entry could not be found.</h1><p className="mt-2 text-[13px] text-ink/55">The story may have been moved or withdrawn at the author's request.</p><Link to="/diaries" className="mt-5 inline-flex rounded-full bg-ink px-5 py-3 text-[10px] font-extrabold uppercase tracking-widest text-white">Back to diaries</Link></div></section>
    );
  }
  const next = diaryEntries[(index + 1) % diaryEntries.length];
  const prev = diaryEntries[(index - 1 + diaryEntries.length) % diaryEntries.length];
  return (
    <>
      <section className="px-2 pt-24 sm:px-3 sm:pt-28">
        <div className="mx-auto max-w-3xl">
          <Link to="/diaries" className="inline-flex items-center gap-2 rounded-full border border-[#e0e0d4] bg-white px-4 py-2 text-[10px] font-extrabold uppercase tracking-[0.14em] text-ink/55 transition hover:border-ink hover:text-ink"><Icon name="arrow_back" className="text-sm" /> Student diaries</Link>
          <div className="card mt-5 p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-ink text-limepop"><Icon name={entry.icon} /></span>
              <div><div className="text-[9px] font-extrabold uppercase tracking-[0.18em] text-ink/45">Diary entry · {entry.tag}</div><div className="text-[10px] font-semibold text-ink/40">{entry.date} · {entry.readTime} read</div></div>
              <button onClick={() => { navigator.clipboard?.writeText(window.location.href); toast("Link copied. Share it with someone who needs it."); }} aria-label="Copy link" className="ml-auto flex h-9 w-9 items-center justify-center rounded-full bg-surface text-ink/50 transition hover:bg-limepop hover:text-ink"><Icon name="share" className="text-base" /></button>
            </div>
            <h1 className="mt-6 font-headline text-2xl font-bold leading-snug tracking-tight sm:text-[2rem]">“{entry.quote}”</h1>
            <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-ink/10 pt-4">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-[11px] font-extrabold text-limepop">A</span>
              <div><div className="text-[11.5px] font-bold">{entry.author}</div><div className="text-[8.5px] font-semibold uppercase tracking-wider text-ink/40">{entry.role} · published anonymously</div></div>
              <span className="ml-auto flex items-center gap-1 rounded-full bg-limesoft px-3 py-1.5 text-[8px] font-extrabold uppercase tracking-widest text-ink"><Icon name="lock" className="text-xs" /> identity protected</span>
            </div>
          </div>
        </div>
      </section>

      <section className="px-2 py-8 sm:px-3">
        <div className="mx-auto grid max-w-5xl gap-4 lg:grid-cols-12">
          <article className="lg:col-span-8">
            <div className="card p-6 sm:p-8">
              <div className="space-y-5">
                {entry.body.map((p, i) => (
                  <p key={i} className={cn("leading-relaxed text-ink/70", i === 0 ? "font-headline text-[17px] font-semibold text-ink" : "text-[13.5px]")}>{p}</p>
                ))}
              </div>
              <div className="mt-7 rounded-2xl bg-limepop p-5">
                <div className="flex items-center gap-2 text-[9px] font-extrabold uppercase tracking-[0.18em] text-ink"><Icon name="volunteer_activism" className="text-base" /> If this felt familiar</div>
                <p className="mt-2 text-[12px] leading-relaxed text-ink/70">You are not the only one carrying this. Speak to a trusted mentor, counsellor or friend. If you would like to write your own entry, the diary is always open.</p>
                <button onClick={() => setShare(true)} className="mt-3 inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-[10px] font-extrabold uppercase tracking-widest text-white">Share your story <Icon name="edit_note" className="text-sm" /></button>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-ink/10 pt-4">
                <button onClick={() => { navigator.clipboard?.writeText(window.location.href); toast("Link copied to clipboard."); }} className="flex items-center gap-2 text-[10px] font-bold text-ink/50 transition hover:text-ink"><Icon name="link" className="text-sm" /> Copy link</button>
                <Link to="/diaries" className="flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-widest text-ink">All entries <Icon name="grid_view" className="text-sm" /></Link>
              </div>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {[{ d: prev, label: "Previous entry", icon: "arrow_back" }, { d: next, label: "Next entry", icon: "arrow_forward" }].map((item) => (
                <Link key={item.label} to={`/diaries/${item.d.slug}`} className="group rounded-2xl border border-[#e5e5d9] bg-white p-5 transition hover:border-ink/25 hover:shadow-lg">
                  <div className="flex items-center gap-2 text-[8px] font-extrabold uppercase tracking-widest text-ink/35"><Icon name={item.icon} className="text-sm" /> {item.label}</div>
                  <div className="mt-1.5 font-headline text-[13px] font-bold leading-snug">“{item.d.quote}”</div>
                  <div className="mt-1.5 text-[9px] uppercase tracking-wider text-ink/35">{item.d.role}</div>
                </Link>
              ))}
            </div>
          </article>
          <aside className="lg:col-span-4">
            <div className="sticky top-28 space-y-4">
              <div className="rounded-[1.5rem] bg-ink p-5 text-white">
                <Icon name="auto_stories" className="text-2xl text-limepop" />
                <h3 className="mt-2.5 font-headline text-[16px] font-bold">Everyone is figuring it out.</h3>
                <p className="mt-1.5 text-[11px] leading-relaxed text-white/50">Read the full archive of anonymous entries from students across campuses.</p>
                <Link to="/diaries" className="mt-3.5 flex items-center justify-center gap-2 rounded-full bg-limepop py-2.5 text-[10px] font-extrabold uppercase tracking-widest text-ink transition hover:bg-white">Browse the archive <Icon name="arrow_forward" className="text-sm" /></Link>
              </div>
              <div className="card p-4">
                <div className="px-1 text-[9px] font-extrabold uppercase tracking-[0.18em] text-ink/40">More like this</div>
                <div className="mt-2 space-y-1.5">
                  {diaryEntries.filter((d) => d.slug !== entry.slug).slice(0, 3).map((d) => (
                    <Link key={d.slug} to={`/diaries/${d.slug}`} className="group flex items-start gap-2.5 rounded-xl p-2 transition hover:bg-surface">
                      <Icon name={d.icon} className="mt-0.5 text-base text-skyblue" />
                      <span className="flex-1"><span className="line-clamp-2 block text-[11px] font-semibold leading-snug">“{d.quote}”</span><span className="mt-1 block text-[7.5px] font-extrabold uppercase tracking-wider text-ink/35">{d.tag}</span></span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <ShareModal open={share} onClose={() => setShare(false)} />
    </>
  );
}
