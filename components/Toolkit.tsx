"use client";

import { useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { profile, hero, featured, aiTools, repos, workflows, gate, type Link } from "@/content/site";
import course from "@/content/course.json";
import Course from "@/components/Course";

const ease = [0.22, 1, 0.36, 1] as const;
const profileUrl = `https://x.com/${profile.handle}`;
const followUrl = `https://x.com/intent/follow?screen_name=${profile.handle}`;
const STORAGE_KEY = "creator-toolkit-unlocked";

/* ───────── primitives ───────── */

function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, ease, delay }}
    >
      {children}
    </motion.div>
  );
}

function Section({ id, eyebrow, title, children }: { id?: string; eyebrow: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
      <Reveal>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-coral">{eyebrow}</p>
        <h2 className="mt-3 max-w-3xl text-4xl font-bold leading-[1.02] tracking-tight sm:text-6xl">{title}</h2>
      </Reveal>
      <div className="mt-10 sm:mt-14">{children}</div>
    </section>
  );
}

const Arrow = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

function ExtLink({ href, className, children, onClick }: { href: string; className?: string; children: ReactNode; onClick?: () => void }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className} onClick={onClick}>
      {children}
    </a>
  );
}

function LinkCard({ item, i }: { item: Link; i: number }) {
  return (
    <Reveal delay={(i % 3) * 0.06}>
      <ExtLink
        href={item.href}
        className="group flex h-full flex-col justify-between rounded-3xl border border-line bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-ink hover:shadow-[0_18px_40px_-24px_rgba(0,0,0,0.35)]"
      >
        <div>
          <div className="flex items-center justify-between gap-3">
            {item.tag ? <span className="rounded-full bg-coral-soft px-3 py-1 text-xs font-semibold text-coral">{item.tag}</span> : <span />}
            <Arrow />
          </div>
          <h3 className="mt-5 text-xl font-bold leading-tight tracking-tight break-words">{item.title}</h3>
          <p className="mt-2 text-[15px] leading-relaxed text-muted">{item.description}</p>
        </div>
      </ExtLink>
    </Reveal>
  );
}

/* ───────── sections ───────── */

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-white/80 pt-[env(safe-area-inset-top)] backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <ExtLink href={profileUrl} className="group flex min-h-11 min-w-0 items-center gap-3">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-ink text-sm font-bold text-white">
            {profile.name.charAt(0)}
          </span>
          <span className="min-w-0 leading-tight">
            <span className="block truncate text-sm font-bold">{profile.name}</span>
            <span className="block truncate text-xs text-muted group-hover:text-coral">@{profile.handle}</span>
          </span>
        </ExtLink>
        <nav className="hidden items-center gap-6 text-sm font-medium text-muted md:flex" aria-label="Sections">
          <a href="#resources" className="hover:text-ink">Resources</a>
          <a href="#ai-tools" className="hover:text-ink">AI tools</a>
          <a href="#repos" className="hover:text-ink">GitHub</a>
          <a href="#workflows" className="hover:text-ink">Workflows</a>
        </nav>
        <ExtLink href={followUrl} className="inline-flex min-h-11 items-center rounded-full bg-ink px-5 text-sm font-semibold text-white transition hover:bg-coral">
          Follow
        </ExtLink>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative mx-auto max-w-6xl overflow-x-clip px-5 pb-12 pt-14 sm:px-8 sm:pb-20 sm:pt-24">
      <motion.div aria-hidden className="pointer-events-none absolute -right-24 top-10 -z-10 h-72 w-72 rounded-full bg-coral/15 blur-3xl sm:h-[28rem] sm:w-[28rem]" animate={{ scale: [1, 1.12, 1] }} transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }} />
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }} className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em]">
        <span className="h-2 w-2 rounded-full bg-coral" /> {hero.eyebrow}
      </motion.p>
      <h1 className="mt-7 text-[3.4rem] font-extrabold leading-[0.92] tracking-[-0.04em] sm:text-8xl lg:text-[9.5rem]">
        {hero.headline.map((line, li) => (
          <span key={li} className="block overflow-hidden pb-[0.08em]">
            <motion.span className="block" initial={{ y: "105%" }} animate={{ y: 0 }} transition={{ duration: 0.9, ease, delay: 0.1 + li * 0.12 }}>
              {line.split(" ").map((w, wi) => (
                <span key={wi} className={w === hero.accentWord ? "font-serif font-normal italic text-coral" : ""}>
                  {wi > 0 && " "}
                  {w}
                </span>
              ))}
            </motion.span>
          </span>
        ))}
      </h1>
      <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease, delay: 0.5 }} className="mt-8 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
        {hero.description}
      </motion.p>
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease, delay: 0.62 }} className="mt-9 flex flex-col gap-3 sm:flex-row">
        <a href={hero.primaryCta.href} className="rounded-full bg-ink px-7 py-4 text-center text-base font-semibold text-white transition hover:bg-coral">{hero.primaryCta.label}</a>
        <a href={hero.secondaryCta.href} className="rounded-full border border-line px-7 py-4 text-center text-base font-semibold transition hover:border-ink">{hero.secondaryCta.label}</a>
      </motion.div>
    </section>
  );
}

function Featured() {
  return (
    <Section id="resources" eyebrow="01 — Featured" title="Start with the essentials.">
      <div className="grid gap-4 sm:grid-cols-2">
        {featured.map((f, i) => <LinkCard key={f.href} item={f} i={i} />)}
      </div>
    </Section>
  );
}

function AITools() {
  return (
    <Section id="ai-tools" eyebrow="02 — AI tools" title="Four assistants, one workflow.">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {aiTools.map((t, i) => (
          <Reveal key={t.name} delay={i * 0.06}>
            <ExtLink href={t.href} className="group flex h-full flex-col rounded-3xl border border-line p-6 transition-all duration-300 hover:-translate-y-1 hover:border-coral hover:bg-coral-soft">
              <span className="text-xs font-semibold uppercase tracking-widest text-muted">{t.maker}</span>
              <span className="mt-2 flex items-center justify-between text-3xl font-extrabold tracking-tight">{t.name}<Arrow /></span>
              <span className="mt-3 text-[15px] leading-relaxed text-muted">{t.use}</span>
            </ExtLink>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function Repos() {
  return (
    <Section id="repos" eyebrow="03 — Open source" title="GitHub repos worth starring.">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {repos.map((r, i) => <LinkCard key={r.href} item={r} i={i} />)}
      </div>
    </Section>
  );
}

function CopyButton({ text }: { text: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setDone(true);
          setTimeout(() => setDone(false), 1800);
        } catch {
          window.prompt("Copy this prompt:", text);
        }
      }}
      className="min-h-11 rounded-full border border-line px-5 py-2 text-sm font-semibold transition hover:border-ink active:scale-95"
    >
      {done ? "Copied ✓" : "Copy prompt"}
    </button>
  );
}

function Workflows() {
  return (
    <Section id="workflows" eyebrow="04 — Workflows" title="Prompts you can paste right now.">
      <div className="grid gap-4 lg:grid-cols-2">
        {workflows.map((w, i) => (
          <Reveal key={w.title} delay={(i % 2) * 0.06}>
            <article className="flex h-full flex-col rounded-3xl border border-line p-6 sm:p-8">
              <span className="font-serif text-5xl italic leading-none text-coral">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-4 text-2xl font-bold tracking-tight">{w.title}</h3>
              <p className="mt-1 text-muted">{w.goal}</p>
              <ol className="mt-5 flex flex-wrap gap-2 text-xs font-semibold">
                {w.steps.map((s, si) => (
                  <li key={s} className="rounded-full bg-coral-soft px-3 py-1.5 text-ink">{si + 1}. {s}</li>
                ))}
              </ol>
              <pre className="mt-5 flex-1 whitespace-pre-wrap break-words rounded-2xl bg-ink p-4 font-sans text-[13px] leading-relaxed text-white/90">{w.prompt}</pre>
              <div className="mt-4"><CopyButton text={w.prompt} /></div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function Stats() {
  const urls = new Set<string>();
  course.modules.forEach((m) => [...m.lectures, ...m.readings].forEach((r) => urls.add(r.url)));
  const stats = [
    { n: featured.length, l: "Featured resources" },
    { n: aiTools.length, l: "AI tools" },
    { n: repos.length, l: "GitHub repos" },
    { n: workflows.length, l: "Prompt workflows" },
    { n: course.modules.length, l: "Course modules" },
    { n: urls.size, l: "Unique course links" },
  ];
  return (
    <Section eyebrow="05 — By the numbers" title="What's inside the toolkit.">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
        {stats.map((s, i) => (
          <Reveal key={s.l} delay={i * 0.05}>
            <div className="h-full rounded-3xl border border-line p-5 sm:p-6">
              <div className="text-5xl font-extrabold tracking-tighter sm:text-6xl">{s.n}</div>
              <div className="mt-2 text-sm font-medium text-muted">{s.l}</div>
            </div>
          </Reveal>
        ))}
      </div>
      <p className="mt-5 text-sm text-muted">These figures are counted from this page's own content, nothing more.</p>
    </Section>
  );
}

const POST_URL_RE = /^https?:\/\/(www\.)?(x|twitter)\.com\/[A-Za-z0-9_]{1,15}\/status\/\d+/i;
const FOLLOW_WAIT = 10; // seconds before the "I've followed" button can be pressed

function StepRow({ n, done, active, title, children }: { n: number; done: boolean; active: boolean; title: string; children: ReactNode }) {
  return (
    <li className={`rounded-2xl border p-5 transition ${done ? "border-coral/60 bg-white/10" : active ? "border-white/40" : "border-white/10 opacity-50"}`}>
      <div className="flex items-center gap-3">
        <span className={`grid h-7 w-7 place-items-center rounded-full text-sm font-bold ${done ? "bg-coral text-white" : "border border-white/40"}`}>{done ? "✓" : n}</span>
        <span className="font-bold">{title}</span>
      </div>
      <div className="mt-4">{children}</div>
    </li>
  );
}

function GatePage({ onUnlock }: { onUnlock: () => void }) {
  const [link, setLink] = useState("");
  const [linkOk, setLinkOk] = useState(false);
  const [linkError, setLinkError] = useState("");
  const [followedAt, setFollowedAt] = useState<number | null>(null);
  const [left, setLeft] = useState(FOLLOW_WAIT);
  const [tried, setTried] = useState(false);

  useEffect(() => {
    if (followedAt === null) return;
    const id = setInterval(() => setLeft(Math.max(0, FOLLOW_WAIT - Math.floor((Date.now() - followedAt) / 1000))), 500);
    return () => clearInterval(id);
  }, [followedAt]);

  const submitLink = () => {
    if (POST_URL_RE.test(link.trim())) {
      setLinkOk(true);
      setLinkError("");
    } else {
      setLinkError("That doesn't look like an X post link. It should look like https://x.com/username/status/123456789");
    }
  };

  const btn = "rounded-full px-6 py-3 text-center text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-40";
  const canUnlock = followedAt !== null && left === 0;

  return (
    <main className="relative grid min-h-[100dvh] place-items-center overflow-hidden bg-ink px-5 py-10 pb-[max(2.5rem,env(safe-area-inset-bottom))] pt-[max(2.5rem,env(safe-area-inset-top))] text-white">
      <motion.div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-coral/40 blur-3xl" animate={{ scale: [1, 1.15, 1] }} transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }} />
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }} className="relative w-full max-w-xl">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-coral">@{profile.handle} · {hero.eyebrow}</p>
        <h1 className="mt-3 text-5xl font-extrabold leading-[0.95] tracking-tight sm:text-7xl">{gate.title}</h1>
        <p className="mt-5 text-lg text-white/70">{gate.description}</p>

        <ol className="mt-8 grid gap-3">
          <StepRow n={1} done={linkOk} active={!linkOk} title="Paste the link of the X post">
            <form onSubmit={(e) => { e.preventDefault(); submitLink(); }}>
              <input
                value={link}
                onChange={(e) => { setLink(e.target.value); setLinkOk(false); }}
                inputMode="url" autoCapitalize="none" autoCorrect="off" spellCheck={false} autoComplete="off"
                placeholder="https://x.com/username/status/…"
                aria-label="Link of the X post"
                className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-base text-white placeholder:text-white/40 focus:border-coral sm:text-sm focus:outline-none"
              />
              {linkError && <p className="mt-2 text-sm text-coral">{linkError}</p>}
              <button type="submit" disabled={!link.trim()} className={`${btn} mt-3 w-full bg-coral text-white enabled:hover:brightness-110 sm:w-auto`}>
                {linkOk ? "Link accepted ✓" : "Continue"}
              </button>
            </form>
          </StepRow>

          <StepRow n={2} done={followedAt !== null} active={linkOk && followedAt === null} title={`Follow @${profile.handle} on X`}>
            <button
              type="button"
              disabled={!linkOk}
              onClick={() => { window.open(followUrl, "_blank", "noopener,noreferrer"); setFollowedAt(Date.now()); setLeft(FOLLOW_WAIT); }}
              className={`${btn} w-full bg-coral text-white enabled:hover:brightness-110 sm:w-auto`}
            >
              {followedAt !== null ? "Open the follow page again" : "Open X and follow"}
            </button>
          </StepRow>

          <StepRow n={3} done={false} active={followedAt !== null} title="Unlock the course">
            <button
              type="button"
              disabled={followedAt === null}
              onClick={() => (canUnlock ? onUnlock() : setTried(true))}
              className={`${btn} w-full border border-white/30 enabled:hover:bg-white enabled:hover:text-ink sm:w-auto`}
            >
              {followedAt !== null && left > 0 ? `I've followed (${left}s)` : "I've followed. Unlock now"}
            </button>
            {tried && !canUnlock && <p className="mt-3 text-sm text-coral">Please follow @{profile.handle} on X first, then come back and press unlock.</p>}
          </StepRow>
        </ol>

        <p className="mt-6 text-xs text-white/50">
          Note: X doesn't let a website check who follows an account without a login, so this step runs on trust. Following is how you support the creator.
        </p>
      </motion.div>
    </main>
  );
}

function Library() {
  return (
    <Section id="library" eyebrow="06 — Course" title="The full quant course.">
      <Course />
    </Section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-1 px-5 pt-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-sm text-muted sm:flex-row sm:justify-between sm:px-8">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <ExtLink href={profileUrl} className="inline-flex min-h-11 items-center hover:text-coral">@{profile.handle} on X</ExtLink>
      </div>
    </footer>
  );
}

/* ───────── page ───────── */

export default function Toolkit() {
  // null = still checking localStorage (avoids flashing the gate for returning visitors)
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

  if (unlocked === null) return <div className="min-h-[100dvh] bg-ink" />;
  if (!unlocked) return <GatePage onUnlock={unlock} />;

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Featured />
        <AITools />
        <Repos />
        <Workflows />
        <Stats />
        <Library />
      </main>
      <Footer />
    </>
  );
}
