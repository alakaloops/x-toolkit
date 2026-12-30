"use client";

import { useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import course from "@/content/course.json";

type Item = { title: string; provider: string; what: string; url: string; cost: string };

const ease = [0.22, 1, 0.36, 1] as const;

function Ext({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  );
}

function Label({ children }: { children: ReactNode }) {
  return <h5 className="mb-2 mt-6 text-xs font-semibold uppercase tracking-[0.16em] text-coral">{children}</h5>;
}

function Resources({ items }: { items: Item[] }) {
  return (
    <ul className="space-y-2">
      {items.map((r, i) => (
        <li key={r.url + i}>
          <Ext href={r.url} className="group block rounded-2xl border border-line p-4 transition hover:border-coral hover:bg-coral-soft">
            <span className="flex items-start justify-between gap-3">
              <span className="font-bold leading-snug break-words">{r.title}</span>
              <span className="shrink-0 rounded-full bg-coral-soft px-2.5 py-0.5 text-xs font-semibold text-coral group-hover:bg-white">{r.cost}</span>
            </span>
            <span className="mt-0.5 block text-xs text-muted">{r.provider}</span>
            <span className="mt-2 block text-sm leading-relaxed">{r.what}</span>
          </Ext>
        </li>
      ))}
    </ul>
  );
}

type Module = (typeof course.modules)[number];

function ModuleCard({ m, open, onToggle }: { m: Module; open: boolean; onToggle: () => void }) {
  return (
    <div id={`module-${m.number}`} className="rounded-3xl border border-line bg-white">
      <button type="button" onClick={onToggle} aria-expanded={open} className="flex w-full items-center gap-4 p-5 text-left sm:p-6">
        <span className="font-serif text-4xl italic leading-none text-coral sm:text-5xl">{String(m.number).padStart(2, "0")}</span>
        <span className="min-w-0 flex-1">
          <span className="block text-lg font-bold leading-tight tracking-tight sm:text-2xl">{m.title}</span>
          <span className="mt-1 block text-xs text-muted sm:text-sm">{m.weeks} · {m.hours}</span>
        </span>
        <motion.span animate={{ rotate: open ? 45 : 0 }} className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line text-xl leading-none">+</motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease }}
            className="overflow-hidden"
          >
            <div className="border-t border-line px-5 pb-6 pt-2 sm:px-6">
              <Label>Why this module</Label>
              <p className="leading-relaxed text-muted">{m.why}</p>

              <Label>You will be able to</Label>
              <ul className="list-disc space-y-1 pl-5 leading-relaxed">{m.outcomes.map((o) => <li key={o}>{o}</li>)}</ul>

              <Label>Lectures</Label>
              <Resources items={m.lectures as Item[]} />

              {m.readings.length > 0 && (
                <>
                  <Label>Readings</Label>
                  <Resources items={m.readings as Item[]} />
                </>
              )}

              <Label>Lab</Label>
              <p className="leading-relaxed">{m.lab}</p>

              <Label>Project: {m.project.title}</Label>
              <ul className="list-disc space-y-1 pl-5 leading-relaxed">{m.project.deliverables.map((d) => <li key={d}>{d}</li>)}</ul>

              <Label>Self-check (answer without notes)</Label>
              <ol className="list-decimal space-y-1 pl-5 leading-relaxed">{m.self_check.map((q) => <li key={q}>{q}</li>)}</ol>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mt-16">
      <h3 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h3>
      <div className="mt-6">{children}</div>
    </div>
  );
}

export default function Course() {
  const [openNum, setOpenNum] = useState<number | null>(0);

  return (
    <div>
      <p className="text-sm text-muted">{course.edition} · links checked {course.links_checked}</p>
      <h3 className="mt-3 max-w-3xl text-3xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl">{course.title}</h3>
      <p className="mt-3 max-w-2xl text-lg text-muted">{course.subtitle}</p>
      <div className="mt-6 max-w-3xl space-y-4 leading-relaxed">{course.overview.map((p) => <p key={p}>{p}</p>)}</div>

      <Block title="Who starts where">
        <div className="grid gap-3 md:grid-cols-3">
          {course.audience.map((a) => (
            <div key={a.who} className="rounded-2xl border border-line p-5">
              <div className="font-bold">{a.who}</div>
              <p className="mt-1 text-sm leading-relaxed text-muted">{a.start}</p>
            </div>
          ))}
        </div>
      </Block>

      <Block title="What you will be able to do">
        <ul className="grid gap-x-8 gap-y-2 leading-relaxed md:grid-cols-2">
          {course.outcomes.map((o) => (
            <li key={o} className="flex gap-3"><span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-coral" />{o}</li>
          ))}
        </ul>
      </Block>

      <Block title="What you need">
        <ul className="list-disc space-y-2 pl-5 leading-relaxed">{course.prerequisites.map((p) => <li key={p}>{p}</li>)}</ul>
      </Block>

      <Block title="How to use this course">
        <div className="grid gap-3 sm:grid-cols-2">
          {course.how_to_use.map((h) => (
            <div key={h.principle} className="rounded-2xl bg-coral-soft p-5">
              <div className="font-bold">{h.principle}</div>
              <p className="mt-1 text-sm leading-relaxed">{h.detail}</p>
            </div>
          ))}
        </div>
      </Block>

      <Block title="Assessment">
        <div className="grid gap-3 sm:grid-cols-3">
          {course.assessment.map((a) => (
            <div key={a.component} className="rounded-2xl border border-line p-5">
              <div className="text-4xl font-extrabold tracking-tighter text-coral">{a.weight}</div>
              <div className="mt-1 font-bold">{a.component}</div>
              <p className="mt-1 text-sm leading-relaxed text-muted">{a.how}</p>
            </div>
          ))}
        </div>
      </Block>

      <Block title="The syllabus">
        <div className="space-y-12">
          {course.parts.map((part) => {
            const mods = course.modules.filter((m) => m.part === part.roman);
            return (
              <div key={part.roman}>
                <div className="flex items-baseline gap-3">
                  <span className="font-serif text-4xl italic text-coral">{part.roman}</span>
                  <h4 className="text-2xl font-bold tracking-tight">{part.name}</h4>
                </div>
                <p className="mt-1 text-xs font-semibold uppercase tracking-widest text-muted">{part.span}</p>
                <p className="mt-3 max-w-3xl leading-relaxed text-muted">{part.blurb}</p>
                <div className="mt-5 space-y-3">
                  {mods.map((m) => (
                    <ModuleCard key={m.number} m={m} open={openNum === m.number} onToggle={() => setOpenNum(openNum === m.number ? null : m.number)} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </Block>

      <Block title={`Capstone · ${course.capstone.weeks} · ${course.capstone.hours}`}>
        <p className="max-w-3xl leading-relaxed">{course.capstone.intro}</p>
        <Label>Pick one project</Label>
        <div className="grid gap-3 md:grid-cols-2">
          {course.capstone.options.map(([t, d]) => (
            <div key={t} className="rounded-2xl border border-line p-5"><div className="font-bold">{t}</div><p className="mt-1 text-sm leading-relaxed text-muted">{d}</p></div>
          ))}
        </div>
        <Label>Timeline</Label>
        <ul className="space-y-2">
          {course.capstone.timeline.map(([w, d]) => (
            <li key={w} className="flex gap-4 leading-relaxed"><span className="w-16 shrink-0 font-bold text-coral">Week {w}</span><span>{d}</span></li>
          ))}
        </ul>
        <Label>Deliverables</Label>
        <ul className="list-disc space-y-1 pl-5 leading-relaxed">{course.capstone.deliverables.map((d) => <li key={d}>{d}</li>)}</ul>
        <Label>Grading rubric</Label>
        <div className="grid gap-3 sm:grid-cols-2">
          {course.capstone.rubric.map(([t, w, d]) => (
            <div key={t} className="rounded-2xl border border-line p-5">
              <div className="flex items-baseline justify-between gap-3"><span className="font-bold">{t}</span><span className="font-bold text-coral">{w}</span></div>
              <p className="mt-1 text-sm leading-relaxed text-muted">{d}</p>
            </div>
          ))}
        </div>
      </Block>

      <Block title="Fast track (about 16 weeks)">
        <ul className="divide-y divide-line rounded-2xl border border-line">
          {course.fast_track.map((f) => (
            <li key={f.when} className="flex gap-4 p-4 text-sm leading-relaxed sm:text-base"><span className="w-28 shrink-0 font-bold text-coral">{f.when}</span><span>{f.what}</span></li>
          ))}
        </ul>
      </Block>

      <Block title="Glossary">
        <dl className="grid gap-3 sm:grid-cols-2">
          {course.glossary.map((g) => (
            <div key={g.term} className="rounded-2xl border border-line p-4">
              <dt className="font-bold">{g.term}</dt>
              <dd className="mt-1 text-sm leading-relaxed text-muted">{g.meaning}</dd>
            </div>
          ))}
        </dl>
      </Block>
    </div>
  );
}
