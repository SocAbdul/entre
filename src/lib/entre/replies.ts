import { gaps, moves } from "./copy";
import type { GapId, Hints, Lang, Level, MoveId, Reading, Relation, Side } from "./types";

const OPENER: Record<Relation, Record<Lang, string>> = {
  boss: {
    es: "Puedo hacerlo, pero no con este marco.",
    en: "I can do it, but not inside this frame.",
  },
  landlord: {
    es: "Para que no se malinterprete, lo dejo cerrado así:",
    en: "So this can't be misread, I'll close it like this:",
  },
  friend: {
    es: "Me importas, y por eso no quiero un sí a ciegas.",
    en: "You matter to me, which is why I won't give a blind yes.",
  },
  family: {
    es: "Os quiero. Antes de decir que sí, lo dejo claro:",
    en: "I love you. Before I say yes, I'll make it plain:",
  },
  stranger: {
    es: "No sigo por este mensaje.",
    en: "I'm not continuing in this message.",
  },
  partner: {
    es: "Quiero cuidarnos, y no decido con un ultimátum.",
    en: "I want to take care of us, and I won't decide under an ultimatum.",
  },
  client: {
    es: "Puedo hacerlo cuando el alcance y el precio estén escritos.",
    en: "I can do it once the scope and the price are written down.",
  },
  classmate: {
    es: "Puedo con una parte. No asumo el resto en este mensaje.",
    en: "I can take one part. I won't take the rest in this message.",
  },
};

const MOVE_LINE: Partial<Record<MoveId, Record<Lang, string>>> = {
  shift: {
    es: "Lo nuevo lo trato aparte, no como parte de lo ya hablado.",
    en: "Anything new is a separate ask, not part of what we already discussed.",
  },
  guilt: {
    es: "Que cuentes conmigo no convierte esto en una obligación.",
    en: "Counting on me doesn't turn this into an obligation.",
  },
  public: {
    es: "No acepto que el grupo cierre por mí.",
    en: "I don't accept the group closing this for me.",
  },
  dichotomy: {
    es: "No son las dos únicas salidas. Cabe un no, y cabe un plazo.",
    en: "Those aren't the only two exits. A no fits, and so does a real deadline.",
  },
  precedent: {
    es: "Que lo hiciera antes no lo deja cerrado para siempre.",
    en: "That I did it before doesn't leave it closed forever.",
  },
  sunk: {
    es: "El tiempo que ya pasó no es una deuda mía.",
    en: "Time already spent is not a debt of mine.",
  },
  ambiguity: {
    es: "Un “ya veremos” no me sirve. Hace falta un sí con cifra o un no.",
    en: "A “we'll see” isn't enough. I need a yes with a number, or a no.",
  },
};

function linesFor(ids: GapId[], moveIds: MoveId[], lang: Lang): string[] {
  const out: string[] = [];
  const gapOrder: GapId[] = ["unsafe_pay", "mismatch", "no_price", "no_scope", "no_deadline", "no_exit", "uncited_rule"];
  for (const id of gapOrder) {
    if (ids.includes(id)) out.push(gaps[id].ask[lang]);
  }
  for (const id of moveIds) {
    const line = MOVE_LINE[id];
    if (line && !out.includes(line[lang])) out.push(line[lang]);
  }
  return out.slice(0, 3);
}

export function composeReply(input: {
  lang: Lang;
  side: Side;
  relation: Relation;
  reading: Reading;
}): { reply: string; fair: string } {
  const { lang, side, relation, reading } = input;
  if (reading.level === "clear" && side === "outbound") {
    return {
      reply: lang === "es" ? "Puedes enviarlo así." : "You can send it like this.",
      fair: lang === "es" ? "No hace falta reescribirlo." : "It doesn't need a rewrite.",
    };
  }
  if (reading.level === "clear") {
    return {
      reply:
        lang === "es"
          ? "Gracias, lo miro. Si algo no me encaja te lo digo."
          : "Thanks, I'll look. If something doesn't fit I'll say so.",
      fair: lang === "es" ? "El pedido ya nombra alcance, tiempo y salida." : "The ask already names scope, time, and an exit.",
    };
  }

  if (reading.moves.some((m) => m.id === "trap")) {
    const reply =
      lang === "es"
        ? "No voy a pagar, ni a enviar DNI, claves ni códigos por aquí. Si es real, lo compruebo yo desde la app o la web oficial que ya tengo guardada."
        : "I won't pay, or send an ID, passwords, or codes here. If it's real, I'll check it myself from the official app or site I already have saved.";
    return { reply, fair: reply };
  }

  if (side === "outbound") {
    return {
      reply: outboundReply(lang, reading.hints, reading.moves.some((m) => m.id === "apology")),
      fair: outboundReply(lang, reading.hints, false),
    };
  }

  const body = linesFor(
    reading.gaps,
    reading.moves.map((m) => m.id),
    lang,
  );
  const close =
    lang === "es" ? "Si encaja, sigo. Si no, mi respuesta es no." : "If that fits, I'll do it. If not, my answer is no.";
  const reply = [OPENER[relation][lang], ...body, close].join("\n");
  return { reply, fair: fairAsk(lang, reading) };
}

function outboundReply(lang: Lang, hints: Hints, apology: boolean): string {
  const task = hints.task ?? (lang === "es" ? "el encargo" : "the work");
  const lead = apology ? (lang === "es" ? "Te lo digo directo." : "I'll say it straight.") : "";
  const core =
    lang === "es"
      ? `Puedo encargarme de ${task}. Te confirmo el día laborable anterior si llego; si veo que no, te aviso con margen. Hasta ese aviso, no lo tomes como hecho.`
      : `I can take ${task}. I'll confirm the weekday before if I'm on track; if I'm not, I'll warn you with room to spare. Until that note, don't take it as done.`;
  return [lead, core].filter(Boolean).join(" ");
}

function fairAsk(lang: Lang, reading: Reading): string {
  const task = reading.hints.task ?? (lang === "es" ? "esto" : "this");
  const mismatch = reading.gaps.includes("mismatch");
  const when = mismatch
    ? lang === "es"
      ? "un plazo laborable que sí quepa"
      : "a weekday window that actually fits"
    : reading.hints.when ?? (lang === "es" ? "un día concreto" : "a specific day");
  const extra = reading.hints.extraTask
    ? lang === "es"
      ? ` ${reading.hints.extraTask} lo pedimos aparte, con su tiempo.`
      : ` We ask for ${reading.hints.extraTask} separately, with its own time.`
    : "";
  const price = reading.gaps.includes("no_price")
    ? lang === "es"
      ? " El pago es esta cifra, en esta fecha."
      : " The fee is this amount, on this date."
    : "";
  if (lang === "es") {
    return `¿Puedes hacer ${task}, solo eso, para ${when}? Si no puedes, dímelo y busco otra salida.${extra}${price}`;
  }
  return `Can you do ${task}, only that, by ${when}? If you can't, say so and I'll find another way.${extra}${price}`;
}

export function actaText(input: {
  lang: Lang;
  side: Side;
  relationLabel: string;
  reading: Reading;
  includeQuotes: boolean;
}): string {
  const { lang, side, relationLabel, reading, includeQuotes } = input;
  const moveNames = reading.moves.map((m) => moves[m.id].name[lang]);
  const levelName =
    lang === "es"
      ? { clear: "limpia", nuance: "con matices", pressure: "con presión", risk: "con riesgo" }[reading.level]
      : { clear: "clear", nuance: "with a catch", pressure: "under pressure", risk: "at risk" }[reading.level];
  const cost =
    reading.level === "clear"
      ? lang === "es"
        ? "Sin factura oculta."
        : "No hidden invoice."
      : reading.invoice.hoursMax > 0
        ? lang === "es"
          ? `Factura: ${reading.invoice.hoursMin}–${reading.invoice.hoursMax} h · precedente ${["ninguno", "bajo", "medio", "alto"][reading.invoice.precedent]}.`
          : `Invoice: ${reading.invoice.hoursMin}–${reading.invoice.hoursMax} h · precedent ${["none", "low", "medium", "high"][reading.invoice.precedent]}.`
        : lang === "es"
          ? "La factura no es de tiempo: es de margen, datos o dinero."
          : "The invoice isn't time: it's leverage, data, or money.";
  const who = side === "inbound" ? (lang === "es" ? "Recibido" : "Received") : lang === "es" ? "Por enviar" : "Outgoing";
  const quotes = includeQuotes
    ? reading.moves
        .flatMap((m) => m.quotes.slice(0, 1).map((q) => `“${q}”`))
        .slice(0, 2)
        .join(" ")
    : "";
  const tail =
    lang === "es"
      ? "Un mensaje no es un acuerdo hasta que el alcance, el tiempo y la salida están escritos.\n\nENTRE — lo que pide, no lo que dice."
      : "A message is not an agreement until the scope, the time, and the exit are written down.\n\nENTRE — what it asks, not what it says.";
  return [
    `ENTRE · ${lang === "es" ? "acta" : "record"}`,
    `${who} · ${relationLabel}`,
    `${lang === "es" ? "Lectura" : "Reading"}: ${levelName}`,
    moveNames.length
      ? `${lang === "es" ? "Movimientos" : "Moves"}: ${moveNames.join(", ")}`
      : lang === "es"
        ? "Sin movimientos de presión."
        : "No pressure moves.",
    cost,
    quotes,
    tail,
  ]
    .filter(Boolean)
    .join("\n");
}

export function levelRank(level: Level): number {
  return { clear: 0, nuance: 1, pressure: 2, risk: 3 }[level];
}
