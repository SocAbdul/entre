import { useEffect, useState } from "react";
import { ATLAS_SAMPLE, EXAMPLES } from "@/lib/entre/examples";
import { analyze, MOVE_ORDER } from "@/lib/entre/engine";
import { actaText, composeReply } from "@/lib/entre/replies";
import {
  exampleMeta,
  gaps,
  hoursLabel,
  levels,
  loadLabel,
  moves,
  precedentLabel,
  relations,
  ui,
} from "@/lib/entre/copy";
import type { Lang, Level, MoveId, Range, Reading, Relation, Side } from "@/lib/entre/types";
import { Button, cn } from "@/components/ui/button";

const ARCHIVE_KEY = "entre.archive.v1";
const LANG_KEY = "entre.lang";
const LIMIT = 8000;

type View = "read" | "atlas" | "archive";

type Saved = {
  id: string;
  at: number;
  side: Side;
  relation: Relation;
  text: string;
  level: Level;
  moves: MoveId[];
};

const RELATIONS: Relation[] = ["boss", "landlord", "friend", "family", "stranger", "partner", "client", "classmate"];

function levelSkin(level: Level): string {
  if (level === "risk") return "border-pencil bg-pencil text-paper";
  if (level === "pressure") return "border-pencil bg-pencil-soft text-ink";
  if (level === "nuance") return "border-pencil bg-card text-ink";
  return "border-ink bg-card text-ink";
}

function Marked({ text, ranges }: { text: string; ranges: Range[] }) {
  const sorted = [...ranges].sort((a, b) => a.start - b.start);
  const parts: { text: string; on: boolean }[] = [];
  let cursor = 0;
  for (const range of sorted) {
    const start = Math.max(range.start, cursor);
    const end = Math.max(range.end, start);
    if (start > cursor) parts.push({ text: text.slice(cursor, start), on: false });
    if (end > start) parts.push({ text: text.slice(start, end), on: true });
    cursor = end;
  }
  if (cursor < text.length) parts.push({ text: text.slice(cursor), on: false });
  return (
    <p className="whitespace-pre-wrap break-words text-base leading-relaxed">
      {parts.map((part, index) =>
        part.on ? (
          <mark key={index} className="bg-pencil-soft text-ink underline decoration-pencil decoration-2">
            {part.text}
          </mark>
        ) : (
          <span key={index}>{part.text}</span>
        ),
      )}
    </p>
  );
}

export function EntreApp() {
  const [lang, setLang] = useState<Lang>("es");
  const [view, setView] = useState<View>("read");
  const [side, setSide] = useState<Side>("inbound");
  const [relation, setRelation] = useState<Relation>("boss");
  const [draft, setDraft] = useState("");
  const [reading, setReading] = useState<Reading | null>(null);
  const [archive, setArchive] = useState<Saved[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [quotesOn, setQuotesOn] = useState(false);
  const [copied, setCopied] = useState<"reply" | "acta" | null>(null);
  const [frame, setFrame] = useState<{ side: Side; relation: Relation }>({ side: "inbound", relation: "boss" });

  const t = ui[lang];

  useEffect(() => {
    try {
      const storedLang = localStorage.getItem(LANG_KEY);
      if (storedLang === "en" || storedLang === "es") setLang(storedLang);
      const raw = localStorage.getItem(ARCHIVE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Saved[];
        if (Array.isArray(parsed)) setArchive(parsed.slice(0, 24));
      }
    } catch {
      /* private mode or bad json */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(LANG_KEY, lang);
    document.documentElement.lang = lang;
  }, [lang, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(ARCHIVE_KEY, JSON.stringify(archive));
  }, [archive, hydrated]);

  function persist(next: { text: string; side: Side; relation: Relation; reading: Reading }) {
    if (!next.text.trim()) return;
    const item: Saved = {
      id: crypto.randomUUID(),
      at: Date.now(),
      side: next.side,
      relation: next.relation,
      text: next.text,
      level: next.reading.level,
      moves: next.reading.moves.map((move) => move.id),
    };
    setArchive((prev) => {
      const dup = prev[0] && prev[0].text === item.text && prev[0].relation === item.relation && prev[0].side === item.side;
      const base = dup ? prev.slice(1) : prev;
      return [item, ...base].slice(0, 24);
    });
  }

  function run(text: string, nextSide: Side, nextRelation: Relation, store: boolean) {
    const clipped = text.slice(0, LIMIT);
    const next = analyze({ text: clipped, side: nextSide, relation: nextRelation });
    setDraft(clipped);
    setSide(nextSide);
    setRelation(nextRelation);
    setReading(next);
    setFrame({ side: nextSide, relation: nextRelation });
    setView("read");
    setCopied(null);
    if (store) persist({ text: clipped, side: nextSide, relation: nextRelation, reading: next });
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.setTimeout(() => {
      document.getElementById("acta")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    }, 30);
  }

  async function copy(kind: "reply" | "acta", value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(kind);
    } catch {
      setCopied(null);
    }
  }

  const composed =
    reading &&
    composeReply({
      lang,
      side: frame.side,
      relation: frame.relation,
      reading,
    });

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-10 border-b border-line bg-paper">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-4 py-3 md:px-8">
          <a href="#lectura" className="mr-auto font-display text-2xl leading-none">
            ENTRE
          </a>
          <nav className="flex gap-1" aria-label={t.views.read}>
            {(
              [
                ["read", t.views.read],
                ["atlas", t.views.atlas],
                ["archive", t.views.archive],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                aria-pressed={view === id}
                onClick={() => setView(id)}
                className={cn(
                  "min-h-11 rounded-full px-4 text-sm font-medium",
                  view === id ? "bg-ink text-paper" : "text-ink hover:bg-pencil-soft",
                )}
              >
                {label}
              </button>
            ))}
          </nav>
          <button
            type="button"
            className="min-h-11 rounded-full border border-line px-4 text-sm font-medium"
            onClick={() => setLang((current) => (current === "es" ? "en" : "es"))}
          >
            {t.langName}
          </button>
        </div>
      </header>

      <main id="lectura" className="mx-auto max-w-6xl px-4 py-8 md:px-8 md:py-12">
        {view === "read" && (
          <div className="grid gap-10 lg:grid-cols-12">
            <section className="lg:col-span-5">
              <p className="text-xs font-medium tracking-widest text-muted uppercase">{t.kicker}</p>
              <h1 className="mt-2 font-display text-4xl leading-tight md:text-5xl">{t.title}</h1>
              <p className="mt-4 max-w-prose text-lg leading-relaxed text-ink">{t.lede}</p>
              <p className="mt-3 text-sm text-muted">
                {t.private} {t.works}
              </p>
              <p className="mt-2 text-sm">
                <a
                  className="underline decoration-pencil underline-offset-4"
                  href="https://github.com/SocAbdul/entre"
                >
                  {lang === "es" ? "Código en GitHub" : "Code on GitHub"}
                </a>
              </p>

              <div className="mt-8 grid grid-cols-2 gap-2" role="group" aria-label={t.sideIn}>
                {(
                  [
                    ["inbound", t.sideIn],
                    ["outbound", t.sideOut],
                  ] as const
                ).map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={side === id}
                    onClick={() => setSide(id)}
                    className={cn(
                      "min-h-11 rounded-full border px-3 text-sm font-medium",
                      side === id ? "border-ink bg-ink text-paper" : "border-line bg-card text-ink",
                    )}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <p className="mt-6 text-sm font-medium">{t.relation}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {RELATIONS.map((id) => (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={relation === id}
                    onClick={() => setRelation(id)}
                    className={cn(
                      "min-h-11 rounded-full border px-4 text-sm",
                      relation === id ? "border-ink bg-ink text-paper" : "border-line bg-card text-ink",
                    )}
                  >
                    {relations[id][lang]}
                  </button>
                ))}
              </div>

              <label className="mt-6 block">
                <span className="sr-only">{side === "inbound" ? t.placeholderIn : t.placeholderOut}</span>
                <textarea
                  value={draft}
                  maxLength={LIMIT}
                  onChange={(event) => setDraft(event.target.value)}
                  onKeyDown={(event) => {
                    if ((event.metaKey || event.ctrlKey) && event.key === "Enter" && draft.trim()) {
                      event.preventDefault();
                      run(draft, side, relation, true);
                    }
                  }}
                  placeholder={side === "inbound" ? t.placeholderIn : t.placeholderOut}
                  className="mt-2 min-h-44 w-full resize-y rounded-2xl border border-line bg-card px-4 py-3 text-base leading-relaxed text-ink"
                />
              </label>
              <div className="mt-2 flex items-center justify-between gap-3">
                <p className="text-sm text-muted tabular-nums">
                  {draft.length}/{LIMIT}
                </p>
                <Button variant="pencil" disabled={!draft.trim()} onClick={() => run(draft, side, relation, true)}>
                  {t.read}
                </Button>
              </div>

              <h2 className="mt-10 font-display text-2xl">{t.tryNow}</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                {EXAMPLES.map((example) => (
                  <button
                    key={example.id}
                    type="button"
                    onClick={() => run(example.text, example.side, example.relation, true)}
                    className="rounded-2xl border border-line bg-card p-4 text-left hover:border-ink"
                  >
                    <span className="block font-medium">{exampleMeta[example.id].title[lang]}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-muted">{exampleMeta[example.id].blurb[lang]}</span>
                  </button>
                ))}
              </div>
            </section>

            <section className="lg:col-span-7">
              {!reading && (
                <div className="rounded-2xl border border-line bg-card p-6 md:p-8">
                  <h2 className="font-display text-3xl">{t.methodTitle}</h2>
                  <ol className="mt-6 grid gap-5">
                    {t.method.map((step, index) => (
                      <li key={step.title} className="grid grid-cols-[auto_1fr] gap-4">
                        <span className="font-display text-2xl text-pencil tabular-nums">0{index + 1}</span>
                        <span>
                          <span className="block font-medium">{step.title}</span>
                          <span className="mt-1 block text-sm leading-relaxed text-muted">{step.body}</span>
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              {reading && composed && (
                <div className="grid gap-6">
                  <article id="acta" className={cn("scroll-mt-24 border-2 p-1", levelSkin(reading.level))}>
                    <div className={cn("border p-5 md:p-8", reading.level === "risk" ? "border-paper" : "border-ink")}>
                      <div className="flex items-start justify-between gap-4">
                        <p className="text-xs font-medium tracking-widest uppercase">
                          ENTRE · {t.acta}
                        </p>
                        <p className="font-display text-2xl italic">{levels[reading.level].name[lang]}</p>
                      </div>
                      <h2 className="mt-4 font-display text-3xl leading-tight md:text-4xl">
                        {levels[reading.level].line[frame.side][lang]}
                      </h2>
                      <p className="mt-3 text-sm">
                        {frame.side === "inbound" ? t.them : t.you}
                        {" · "}
                        {relations[frame.relation][lang]}
                        {" · "}
                        <span className="tabular-nums">
                          {t.intensity} {reading.intensity}
                        </span>
                      </p>
                      {reading.level === "clear" ? (
                        <p className="mt-6 text-base">{t.noInvoice}</p>
                      ) : (
                        <dl className="mt-6 grid grid-cols-3 gap-3">
                          <div>
                            <dt className="text-xs tracking-wide uppercase">{t.hours}</dt>
                            <dd className="mt-1 font-display text-2xl tabular-nums">
                              {reading.moves.some((move) => move.id === "trap")
                                ? t.money
                                : hoursLabel(reading.invoice.hoursMin, reading.invoice.hoursMax, lang)}
                            </dd>
                          </div>
                          <div>
                            <dt className="text-xs tracking-wide uppercase">{t.precedent}</dt>
                            <dd className="mt-1 font-display text-2xl">{precedentLabel[reading.invoice.precedent][lang]}</dd>
                          </div>
                          <div>
                            <dt className="text-xs tracking-wide uppercase">{t.load}</dt>
                            <dd className="mt-1 font-display text-2xl">{loadLabel[reading.invoice.load][lang]}</dd>
                          </div>
                        </dl>
                      )}
                      {reading.moves.length > 0 && (
                        <p className="mt-6 text-sm leading-relaxed">
                          {reading.moves.map((move) => moves[move.id].name[lang]).join(" · ")}
                        </p>
                      )}
                    </div>
                  </article>

                  {reading.level === "risk" && (
                    <div className="rounded-2xl border border-pencil bg-pencil-soft p-5">
                      <ol className="grid gap-2 text-sm leading-relaxed">
                        {t.riskSteps.map((step) => (
                          <li key={step}>{step}</li>
                        ))}
                      </ol>
                    </div>
                  )}

                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="rounded-2xl border border-line bg-card p-5">
                      <h3 className="font-display text-xl">{t.facts}</h3>
                      {reading.commits.length === 0 ? (
                        <p className="mt-3 text-sm text-muted">{t.factsEmpty}</p>
                      ) : (
                        <ul className="mt-3 flex flex-wrap gap-2">
                          {reading.commits.map((item) => (
                            <li key={item} className="rounded-full border border-line px-3 py-2 text-sm break-all">
                              {item}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                    <div className="rounded-2xl border border-line bg-card p-5">
                      <h3 className="font-display text-xl">{t.gaps}</h3>
                      {reading.gaps.length === 0 ? (
                        <p className="mt-3 text-sm text-muted">{reading.level === "clear" ? t.noInvoice : "—"}</p>
                      ) : (
                        <ul className="mt-3 grid gap-2">
                          {reading.gaps.map((gap) => (
                            <li key={gap} className="text-sm leading-relaxed">
                              {gaps[gap].name[lang]}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>

                  <div className="rounded-2xl border border-line bg-card p-5">
                    <h3 className="font-display text-xl">{t.marked}</h3>
                    <div className="mt-4">
                      <Marked text={draft} ranges={reading.ranges} />
                    </div>
                  </div>

                  {reading.moves.length > 0 && (
                    <div className="grid gap-3">
                      <h3 className="font-display text-xl">{t.moves}</h3>
                      {reading.moves.map((move) => (
                        <article key={move.id} className="rounded-2xl border border-line bg-card p-5">
                          <h4 className="font-medium">{moves[move.id].name[lang]}</h4>
                          <p className="mt-2 text-sm leading-relaxed text-muted">{moves[move.id].does[lang]}</p>
                          <ul className="mt-3 grid gap-1">
                            {move.quotes.map((quote) => (
                              <li key={quote} className="text-sm italic">
                                “{quote}”
                              </li>
                            ))}
                          </ul>
                        </article>
                      ))}
                    </div>
                  )}

                  <div className="rounded-2xl border border-ink bg-card p-5">
                    <h3 className="font-display text-xl">{t.reply}</h3>
                    <p className="mt-4 whitespace-pre-wrap text-base leading-relaxed">{composed.reply}</p>
                    <div className="mt-4">
                      <Button variant="primary" onClick={() => copy("reply", composed.reply)}>
                        {copied === "reply" ? t.copied : t.copyReply}
                      </Button>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-line bg-card p-5">
                    <h3 className="font-display text-xl">{frame.side === "inbound" ? t.fairIn : t.fairOut}</h3>
                    <p className="mt-4 whitespace-pre-wrap text-base leading-relaxed">{composed.fair}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <Button
                      variant="ghost"
                      onClick={() =>
                        copy(
                          "acta",
                          actaText({
                            lang,
                            side: frame.side,
                            relationLabel: relations[frame.relation][lang],
                            reading,
                            includeQuotes: quotesOn,
                          }),
                        )
                      }
                    >
                      {copied === "acta" ? t.copied : t.copyActa}
                    </Button>
                    <label className="flex min-h-11 items-center gap-2 text-sm">
                      <input
                        type="checkbox"
                        checked={quotesOn}
                        onChange={(event) => setQuotesOn(event.target.checked)}
                        className="size-4 accent-pencil"
                      />
                      {t.includeQuotes}
                    </label>
                  </div>
                </div>
              )}
            </section>
          </div>
        )}

        {view === "atlas" && (
          <section>
            <p className="text-xs font-medium tracking-widest text-muted uppercase">{t.kicker}</p>
            <h1 className="mt-2 font-display text-4xl">{t.views.atlas}</h1>
            <p className="mt-4 max-w-prose text-lg leading-relaxed">
              {lang === "es"
                ? "No reescribe para sonar amable. No puntúa si “parece estafa”. Nombra el movimiento, la frase que lo delata y lo que un acuerdo todavía tendría que decir."
                : "It doesn't rewrite you into sounding nice. It doesn't score whether something “looks like a scam”. It names the move, the sentence that gives it away, and what an agreement would still have to say."}
            </p>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {MOVE_ORDER.map((id) => {
                const sample = ATLAS_SAMPLE[id];
                return (
                  <article key={id} className="flex flex-col rounded-2xl border border-line bg-card p-5">
                    <h2 className="font-display text-2xl">{moves[id].name[lang]}</h2>
                    <p className="mt-3 text-sm leading-relaxed text-muted">{moves[id].does[lang]}</p>
                    <p className="mt-4 text-sm italic">“{moves[id].sample[lang]}”</p>
                    <div className="mt-5">
                      <Button
                        variant="ghost"
                        onClick={() => {
                          if (sample?.exampleId) {
                            const example = EXAMPLES.find((item) => item.id === sample.exampleId);
                            if (example) run(example.text, example.side, example.relation, true);
                            return;
                          }
                          if (sample?.text && sample.side && sample.relation) {
                            run(sample.text, sample.side, sample.relation, true);
                          }
                        }}
                      >
                        {t.read}
                      </Button>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {view === "archive" && (
          <section>
            <p className="text-xs font-medium tracking-widest text-muted uppercase">{t.kicker}</p>
            <h1 className="mt-2 font-display text-4xl">{t.views.archive}</h1>
            <p className="mt-4 max-w-prose text-sm leading-relaxed text-muted">{t.archiveNote}</p>
            {archive.length === 0 ? (
              <p className="mt-8 text-lg">{t.emptyArchive}</p>
            ) : (
              <>
                <div className="mt-6">
                  <Button
                    variant="quiet"
                    onClick={() => {
                      setArchive([]);
                    }}
                  >
                    {t.clearArchive}
                  </Button>
                </div>
                <ul className="mt-4 grid gap-3">
                  {archive.map((item) => (
                    <li key={item.id} className="rounded-2xl border border-line bg-card p-4">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="font-medium">
                          {levels[item.level].name[lang]} · {relations[item.relation][lang]}
                        </p>
                        <p className="text-sm text-muted tabular-nums">
                          {new Date(item.at).toLocaleString(lang === "es" ? "es" : "en")}
                        </p>
                      </div>
                      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">{item.text}</p>
                      <p className="mt-2 text-sm">{item.moves.map((id) => moves[id].name[lang]).join(" · ")}</p>
                      <div className="mt-3 flex gap-2">
                        <Button variant="ghost" onClick={() => run(item.text, item.side, item.relation, false)}>
                          {t.open}
                        </Button>
                        <Button variant="quiet" onClick={() => setArchive((prev) => prev.filter((row) => row.id !== item.id))}>
                          {t.remove}
                        </Button>
                      </div>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </section>
        )}

        <p className="mt-12 max-w-prose text-sm leading-relaxed text-muted">{t.disclaimer}</p>
      </main>
    </div>
  );
}
