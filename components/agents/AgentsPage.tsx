"use client";

import { useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import course from "@/content/agents-course.json";
import { profile } from "@/content/site";
import { agents } from "@/content/agents";

type Item = { title: string; provider: string; what: string; url: string; cost: string };
type Module = (typeof course.modules)[number];

const ease = [0.22, 1, 0.36, 1] as const;
const STORAGE_KEY = "agents-course-unlocked";
const FOLLOW_WAIT = 10;
const profileUrl = `https://x.com/${profile.handle}`;
const followUrl = `https://x.com/intent/follow?screen_name=${profile.handle}`;
const postLink = agents.postUrl || profileUrl;
const STATUS_RE = /^https?:\/\/(www\.)?(x|twitter)\.com\/[A-Za-z0-9_]{1,15}\/status\/(\d+)/i;
const [mainTitle, subTitle] = course.title.split(": ");

/* ───────── small pieces ───────── */

function Cover({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`shrink-0 border border-black bg-white shadow-[4px_4px_0_rgba(0,0,0,0.25)] ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/agents-cover.jpg" alt="" width={642} height={775} className="block aspect-[4/5] w-full bg-white object-cover object-top" />
      <div className="bg-forest-dark px-2 py-2 text-white">
        <div className="border-t border-white/40 pt-1.5 text-[9px] leading-tight opacity-80 sm:text-[10px]">The free course</div>
        <div className="mt-1 text-sm font-bold leading-[1.05] sm:text-lg">AI Agents</div>
        <div className="text-[9px] italic opacity-80 sm:text-[10px]">Zero to production</div>
      </div>
    </div>
  );
}

function Label({ children }: { children: ReactNode }) {
  return <h4 className="mb-2 mt-6 text-xs font-bold uppercase tracking-[0.14em] text-forest">{children}</h4>;
}

function LinkList({ items }: { items: Item[] }) {
  return (
    <ul className="space-y-1">
      {items.map((r, i) => (
        <li key={r.url + i}>
          <a href={r.url} target="_blank" rel="noopener noreferrer" className="block rounded-md py-2 active:bg-forest/10 sm:hover:bg-forest/5">
            <span className="block break-words text-[17px] font-semibold leading-snug text-forest underline decoration-forest/30 underline-offset-4">{r.title}</span>
            <span className="mt-0.5 block text-sm text-black/60">{r.provider} · {r.cost}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

function Row({ open, onToggle, lead, title, meta, children }: { open: boolean; onToggle: () => void; lead?: string; title: string; meta?: string; children: ReactNode }) {
  return (
    <li className="border-t-2 border-black first:border-t-0">
      <button type="button" onClick={onToggle} aria-expanded={open} className="flex min-h-[64px] w-full items-center gap-3 px-4 py-3 text-left active:bg-forest/5 sm:px-6">
        {lead && <span className="grid h-9 w-9 shrink-0 place-items-center border-2 border-black text-base font-bold">{lead}</span>}
        <span className="min-w-0 flex-1">
          <span className="block text-lg font-bold leading-tight sm:text-xl">{title}</span>
          {meta && <span className="mt-0.5 block text-sm text-black/60">{meta}</span>}
        </span>
        <motion.span animate={{ rotate: open ? 45 : 0 }} className="shrink-0 text-3xl leading-none">+</motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease }} className="overflow-hidden">
            <div className="px-4 pb-6 sm:px-6">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

/* ───────── gate (2 steps) ───────── */

function Gate({ onUnlock }: { onUnlock: () => void }) {
  const [step, setStep] = useState<1 | 2>(1);
  const [link, setLink] = useState("");
  const [error, setError] = useState("");
  const [followedAt, setFollowedAt] = useState<number | null>(null);
  const [left, setLeft] = useState(FOLLOW_WAIT);
  const [tried, setTried] = useState(false);

  useEffect(() => {
    if (followedAt === null) return;
    const id = setInterval(() => setLeft(Math.max(0, FOLLOW_WAIT - Math.floor((Date.now() - followedAt) / 1000))), 500);
    return () => clearInterval(id);
  }, [followedAt]);

  const submit = () => {
    const m = link.trim().match(STATUS_RE);
    const wanted = agents.postUrl.match(STATUS_RE)?.[3];
    if (!m) return setError("That doesn't look like an X post link. It should look like https://x.com/name/status/123…");
    if (wanted && m[3] !== wanted) return setError("That's a different post. Please copy the link of the post you came from.");
    setError("");
    setStep(2);
  };

  const big = "block w-full bg-black px-4 py-4 text-center text-xl text-white transition active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-40";
  const canUnlock = followedAt !== null && left === 0;

  return (
    <div className="border-2 border-black bg-white p-5 text-black sm:p-8">
      <div className="flex gap-3" aria-hidden>
        <span className="h-3 flex-1 border-2 border-black bg-forest" />
        <span className={`h-3 flex-1 border-2 border-black ${step === 2 ? "bg-forest" : "bg-white"}`} />
      </div>
      <p className="mt-4 text-lg text-black/60">Step {step} of 2</p>

      {step === 1 ? (
        <form onSubmit={(e) => { e.preventDefault(); submit(); }}>
          <h2 className="mt-2 text-3xl font-bold leading-tight sm:text-4xl">Copy the post link</h2>
          <p className="mt-3 text-xl leading-snug">
            Go back to{" "}
            <a href={postLink} target="_blank" rel="noopener noreferrer" className="text-forest underline underline-offset-4">the post on X</a>
            , tap Share, then Copy link, and paste it here.
          </p>
          <label htmlFor="post-link" className="mt-6 block text-xl">Link of the post</label>
          <input
            id="post-link"
            value={link}
            onChange={(e) => setLink(e.target.value)}
            inputMode="url"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            autoComplete="off"
            placeholder={`https://x.com/${profile.handle}/status/…`}
            className="mt-2 block w-full border-2 border-black bg-white px-4 py-4 text-base placeholder:text-black/40 focus:border-forest focus:outline-none"
          />
          {error && <p role="alert" className="mt-3 text-base font-semibold text-red-700">{error}</p>}
          <button type="submit" disabled={!link.trim()} className={`${big} mt-4`}>Continue</button>
        </form>
      ) : (
        <div>
          <h2 className="mt-2 text-3xl font-bold leading-tight sm:text-4xl">Follow @{profile.handle}</h2>
          <p className="mt-3 text-xl leading-snug">Tap the button, follow on X, then come back here to open the course.</p>
          <button
            type="button"
            onClick={() => { window.open(followUrl, "_blank", "noopener,noreferrer"); setFollowedAt(Date.now()); setLeft(FOLLOW_WAIT); }}
            className={`${big} mt-6`}
          >
            {followedAt === null ? "Follow on X" : "Open X again"}
          </button>
          {followedAt !== null && (
            <button
              type="button"
              onClick={() => (canUnlock ? onUnlock() : setTried(true))}
              className="mt-3 block w-full border-2 border-black bg-white px-4 py-4 text-center text-xl transition active:scale-[0.99] enabled:hover:bg-forest enabled:hover:text-white"
            >
              {left > 0 ? `I've followed (${left}s)` : "I've followed. Open the course"}
            </button>
          )}
          {tried && !canUnlock && <p role="alert" className="mt-3 text-base font-semibold text-red-700">Please follow @{profile.handle} on X first, then come back.</p>}
          <button type="button" onClick={() => setStep(1)} className="mt-5 min-h-11 text-base text-black/60 underline underline-offset-4">← Back</button>
        </div>
      )}
      <p className="mt-6 text-sm leading-snug text-black/50">X doesn't let a website check who follows an account, so this step runs on trust.</p>
    </div>
  );
}

/* ───────── course ───────── */

function ModuleBody({ m }: { m: Module }) {
  return (
    <>
      <p className="text-lg leading-snug text-black/80">{m.why}</p>

      <Label>Learn</Label>
      <LinkList items={m.lectures as Item[]} />
      {m.readings.length > 0 && (
        <>
          <Label>Read</Label>
          <LinkList items={m.readings as Item[]} />
        </>
      )}

      <Label>Build: {m.project.title}</Label>
      <p className="text-lg leading-snug">{m.lab}</p>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-lg leading-snug">
        {m.project.deliverables.map((d) => <li key={d}>{d}</li>)}
      </ul>

      <Label>Check yourself</Label>
      <ol className="list-decimal space-y-2 pl-5 text-lg leading-snug">
        {m.self_check.map((q) => <li key={q}>{q}</li>)}
      </ol>
    </>
  );
}

function CourseView() {
  const [open, setOpen] = useState<string | null>(null);
  const [path, setPath] = useState(0);
  const toggle = (id: string) => setOpen(open === id ? null : id);

  return (
    <div className="border-2 border-black bg-white text-black">
      <div className="p-4 sm:p-6">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-forest">Course unlocked</p>
        <h2 className="mt-1 text-3xl font-bold leading-tight sm:text-4xl">Where do you start?</h2>
        <div className="mt-4 grid gap-2 sm:grid-cols-3">
          {course.audience.map((a, i) => (
            <button
              key={a.who}
              type="button"
              onClick={() => setPath(i)}
              aria-pressed={path === i}
              className={`min-h-12 border-2 border-black px-3 py-2 text-left text-lg font-semibold leading-tight transition ${path === i ? "bg-forest text-white" : "bg-white active:bg-forest/10"}`}
            >
              {a.who}
            </button>
          ))}
        </div>
        <p className="mt-3 text-lg leading-snug">{course.audience[path].start}</p>
      </div>

      <ul className="border-t-2 border-black">
        <Row open={open === "before"} onToggle={() => toggle("before")} title="Before you start" meta="What you need and how to study">
          <Label>What you need</Label>
          <ul className="list-disc space-y-2 pl-5 text-lg leading-snug">{course.prerequisites.map((p) => <li key={p}>{p}</li>)}</ul>
          <Label>How to use this course</Label>
          <ul className="space-y-3 text-lg leading-snug">
            {course.how_to_use.map((h) => <li key={h.principle}><b>{h.principle}.</b> {h.detail}</li>)}
          </ul>
        </Row>
      </ul>

      {course.parts.filter((p) => course.modules.some((m) => m.part === p.roman)).map((part) => (
        <div key={part.roman} className="border-t-2 border-black">
          <div className="bg-forest px-4 py-3 text-white sm:px-6">
            <div className="text-xs font-bold uppercase tracking-[0.14em] opacity-80">Part {part.roman} · {part.span.split(" · ")[1]}</div>
            <div className="text-xl font-bold">{part.name}</div>
          </div>
          <ul>
            {course.modules.filter((m) => m.part === part.roman).map((m) => (
              <Row key={m.number} open={open === `m${m.number}`} onToggle={() => toggle(`m${m.number}`)} lead={String(m.number)} title={m.title} meta={`${m.weeks} · ${m.hours}`}>
                <ModuleBody m={m} />
              </Row>
            ))}
          </ul>
        </div>
      ))}

      <div className="border-t-2 border-black">
        <div className="bg-forest px-4 py-3 text-white sm:px-6">
          <div className="text-xs font-bold uppercase tracking-[0.14em] opacity-80">Part V · {course.capstone.weeks}</div>
          <div className="text-xl font-bold">Capstone</div>
        </div>
        <ul>
          <Row open={open === "capstone"} onToggle={() => toggle("capstone")} title="Ship one real agent" meta={course.capstone.hours}>
            <p className="text-lg leading-snug">{course.capstone.intro}</p>
            <Label>Pick one</Label>
            <ul className="space-y-3 text-lg leading-snug">{course.capstone.options.map(([t, d]) => <li key={t}><b>{t}.</b> {d}</li>)}</ul>
            <Label>Hand in</Label>
            <ul className="list-disc space-y-2 pl-5 text-lg leading-snug">{course.capstone.deliverables.map((d) => <li key={d}>{d}</li>)}</ul>
            <Label>How it's graded</Label>
            <ul className="space-y-1 text-lg leading-snug">{course.capstone.rubric.map(([t, w, d]) => <li key={t}><b>{t} ({w}).</b> {d}</li>)}</ul>
          </Row>
          <Row open={open === "grading"} onToggle={() => toggle("grading")} title="How the course is graded" meta="Projects, self-checks, capstone">
            <ul className="space-y-3 text-lg leading-snug">{course.assessment.map((a) => <li key={a.component}><b>{a.component} ({a.weight}).</b> {a.how}</li>)}</ul>
          </Row>
          <Row open={open === "fast"} onToggle={() => toggle("fast")} title="Fast track" meta="For people who already know ML">
            <ul className="space-y-2 text-lg leading-snug">{course.fast_track.map((f) => <li key={f.when}><b>{f.when}:</b> {f.what}</li>)}</ul>
          </Row>
          <Row open={open === "glossary"} onToggle={() => toggle("glossary")} title="Glossary" meta="Plain-English definitions">
            <dl className="space-y-3 text-lg leading-snug">{course.glossary.map((g) => <div key={g.term}><dt className="font-bold">{g.term}</dt><dd>{g.meaning}</dd></div>)}</dl>
          </Row>
        </ul>
      </div>
    </div>
  );
}

/* ───────── page ───────── */

export default function AgentsPage() {
  const [unlocked, setUnlocked] = useState<boolean | null>(null);

  useEffect(() => {
    let saved = false;
    try { saved = localStorage.getItem(STORAGE_KEY) === "1"; } catch {}
    setUnlocked(saved);
  }, []);

  const unlock = () => {
    try { localStorage.setItem(STORAGE_KEY, "1"); } catch {}
    window.scrollTo({ top: 0 });
    setUnlocked(true);
  };

  return (
    <div className="min-h-[100dvh] bg-forest text-white">
      <header className="mx-auto flex max-w-3xl items-center gap-4 px-5 pb-6 pt-[max(1.5rem,env(safe-area-inset-top))] sm:gap-8 sm:pt-10">
        <Cover className="w-28 sm:w-40" />
        <div className="min-w-0">
          <h1 className="text-3xl font-normal leading-[1.05] sm:text-5xl">
            {mainTitle}
            <span className="block">{subTitle}</span>
          </h1>
          <p className="mt-3 text-lg leading-snug text-white/90 sm:text-xl">{agents.tagline}</p>
        </div>
      </header>

      <main className="mx-auto w-full max-w-3xl px-5 pb-[max(2.5rem,env(safe-area-inset-bottom))]">
        {unlocked === null ? (
          <div className="h-64" />
        ) : (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }}>
            {unlocked ? <CourseView /> : <Gate onUnlock={unlock} />}
          </motion.div>
        )}
        <p className="mt-8 flex flex-wrap items-center justify-between gap-x-6 text-base text-white/80">
          <a href={profileUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center underline underline-offset-4">@{profile.handle} on X</a>
          <a href={agents.quantUrl} className="inline-flex min-h-11 items-center underline underline-offset-4">Free quant finance course</a>
        </p>
      </main>
    </div>
  );
}
