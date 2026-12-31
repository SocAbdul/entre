import type {
  FoundMove,
  GapId,
  Hints,
  Invoice,
  Level,
  MoveId,
  Range,
  Reading,
  Relation,
  Side,
} from "./types";

type Pattern = {
  move: MoveId;
  side: Side | "both";
  re: RegExp;
  weight: number;
};

const PATTERNS: Pattern[] = [
  {
    move: "scope_fog",
    side: "both",
    weight: 18,
    re: /un momentit[oa]|un momento\b|una cosita|es rapid[ií]sim[oa]|rapidit[oa]|no es nada|no te llevar[aá]|real quick|just a (?:small|sec|minute)|won'?t take long|tiny favor|super r[aá]pid[oa]|s[oó]lo tienes que|solo es\b|\bson \d{1,2} minutos\b|\b\d{1,2} minutes\b/i,
  },
  {
    move: "guilt",
    side: "inbound",
    weight: 16,
    re: /eres el [uú]nico|eres la [uú]nica|you'?re the only one|despu[eé]s de todo lo que|after everything i|contaba contigo|pens[eé] que pod[ií]a contar|i thought i could count|no me hagas esto|don'?t do this to me|si me quisieras|if you (?:really )?loved me|con todo lo que he hecho|yo por ti (?:siempre|s[ií])|me vas a fallar/i,
  },
  {
    move: "urgency",
    side: "both",
    weight: 14,
    re: /ahora mismo|ya mismo|right now|hoy s[ií] o s[ií]|[uú]ltim[oa] (?:d[ií]a|oportunidad|aviso)|last chance|\burgente?\b|\basap\b|ahora o nunca|antes de que (?:cierre|caduque|se devuelva)|lo necesito (?:hoy|ya|antes)|i need it before|antes de las \d|se devolver[aá]/i,
  },
  {
    move: "dump",
    side: "inbound",
    weight: 14,
    re: /como t[uú] veas|como veas|up to you|t[uú] decides|you decide|haz lo que puedas|do what you can|lo dejo en tus manos|t[uú] sabr[aá]s|all[aá] t[uú]/i,
  },
  {
    move: "shift",
    side: "inbound",
    weight: 18,
    re: /ya que est[aá]s|while you(?:'|’)?re at it|al final tambi[eé]n|aprovecha y|ya puestos|mejor si tambi[eé]n|una cosa m[aá]s|one more thing|y de paso/i,
  },
  {
    move: "precedent",
    side: "inbound",
    weight: 12,
    re: /siempre lo (?:has hecho|haces)|you always do it|la otra vez tambi[eé]n|last time too|total, te gusta|a ti se te da bien|t[uú] que sabes|siempre me ayudas/i,
  },
  {
    move: "flattery",
    side: "both",
    weight: 8,
    re: /se te da genial|you'?re the best|nadie lo hace como t[uú]|nobody does it like you|conf[ií]o plenamente|qu[eé] crack|eres un genio|te va a venir genial/i,
  },
  {
    move: "public",
    side: "inbound",
    weight: 16,
    re: /ya (?:se lo )?he dicho|i already told (?:the|everyone)|en el grupo|in the group|te etiqueto|i(?:'|’)?ll tag you|todos cuentan contigo|delante de (?:todos|la clase|el equipo)/i,
  },
  {
    move: "money_fog",
    side: "both",
    weight: 22,
    re: /el dinero luego|we(?:'|’)?ll talk money later|ya (?:lo )?hablamos de(?:l)? dinero|por la exposici[oó]n|for the exposure|te doy visibilidad|visibility|no es por dinero|not about the money|sin [aá]nimo de lucro|colaboraci[oó]n|lo del pago (?:luego|ya veremos)|ya veremos (?:lo del |el )?pago/i,
  },
  {
    move: "authority",
    side: "inbound",
    weight: 14,
    re: /la normativa|seg[uú]n la ley|the policy says|it'?s the law|est[aá] prohibido|es ilegal que|departamento de|aviso oficial|official notice|direcci[oó]n general/i,
  },
  {
    move: "affection",
    side: "inbound",
    weight: 12,
    re: /\bte quiero\b|sabes que te quiero|por el cari[nñ]o|mi vida\b/i,
  },
  {
    move: "sunk",
    side: "inbound",
    weight: 12,
    re: /llevo esperando|i(?:'|’)?ve been waiting|ya hemos hablado|despu[eé]s de todo este tiempo|ya empec[eé]|no me dejes a medias|don'?t leave me hanging|toda la semana/i,
  },
  {
    move: "dichotomy",
    side: "inbound",
    weight: 20,
    re: /o est[aá]s conmigo o\b|you(?:'|’)?re with me or|o lo haces o\b|si no (?:me quieres|me quisieras|puedes es que|lo haces se acaba)|no hay otra(?: opci[oó]n| salida)?\b|o esto o se acaba|there is no other option/i,
  },
  {
    move: "trap",
    side: "both",
    weight: 40,
    re: /bizum|n[uú]mero de cuenta|\biban\b|contrase[nñ]a|password|clave\b|c[oó]digo sms|one-time code|anydesk|teamviewer|pin de|pague\b|paquete (?:est[aá] )?retenido|cuenta bloqueada|hacienda le debe|agencia tributaria|gift cards?/i,
  },
  {
    move: "ambiguity",
    side: "inbound",
    weight: 14,
    re: /\bsi eso\b|ya veremos|en principio|m[aá]s adelante lo vemos|no te preocupes por (?:el pago|el dinero|la pasta)/i,
  },
  {
    move: "apology",
    side: "outbound",
    weight: 16,
    re: /perd[oó]n por molestar|sorry to bother|siento mucho molestar|soy un desastre|i(?:'|’)?m a mess|si no puedes no pasa nada|if you can'?t just forget|olv[ií]dalo|no quiero molestar/i,
  },
  {
    move: "bind",
    side: "outbound",
    weight: 22,
    re: /te lo tengo|te lo dejo hecho|el lunes lo tienes|i(?:'|’)?ll have it monday|cuenta conmigo|count on me|me comprometo|te ingreso|el informe entero|i promise it(?:'|’)?s done|seguro que lo tengo/i,
  },
];

const ASK =
  /puedes|podr[ií]as|can you|could you|necesito|me (?:montas|preparas|haces|revisas|pasas|echas)|m[aá]ndame|env[ií]a|paga|transfiere|confirma|pres[eé]nta|rev[ií]sa|enc[aá]rgate|lo necesito|cuenta conmigo|te lo tengo|te ingreso|colabor|help me|i need you/i;

const HEAVY =
  /presentaci[oó]n|informe|mudanza|proyecto|fianza|contrato|declaraci[oó]n|campa[nñ]a|p[aá]gina web|\blogo\b|\btfm\b|examen|presupuesto|v[ií]deos?|\bvideo\b|fin de semana|domingo|comunidad|presentation|budget|report|deposit/i;

const LIGHT =
  /momentit|un momento|rapidit|cosita|cinco minutos|\b[0-9]{1,2}\s*minutos?\b|\b[0-9]{1,2}\s*minutes?\b|real quick|just a (?:small|sec)|super r[aá]pido|no es nada|no te llevar[aá]|tiny favor|won'?t take long/i;

const CLARITY = [
  /no hace falta/i,
  /si (?:hoy )?no puedes,? d[ií]melo/i,
  /if you can'?t,? (?:just )?tell me/i,
  /calculo (?:una|1) hora/i,
  /about an hour/i,
  /te aviso/i,
  /i(?:'|’)?ll tell you/i,
  /queda fuera/i,
  /el precio es/i,
  /the (?:price|fee) is/i,
  /puedes decir que no/i,
];

const DATE =
  /\blunes\b|\bmartes\b|\bmi[eé]rcoles\b|\bjueves\b|\bviernes\b|\bs[aá]bado\b|\bdomingo\b|\bmañana\b|\bhoy\b|\btonight\b|\btomorrow\b|\bmonday\b|\btuesday\b|\bwednesday\b|\bthursday\b|\bfriday\b|antes de las \d|\b\d{1,2}:\d{2}\b|\b\d{1,2}\s*(?:am|pm)\b/i;

const PRICE =
  /\d{1,3}(?:[.\s]\d{3})*(?:[.,]\d{1,2})?\s*(?:€|euros?)|(?:€|eur)\s*\d+/i;

const URL_RE = /https?:\/\/[^\s)]+/gi;

const BRAND =
  /correos|hacienda|agencia tributaria|seguridad social|\bbbva\b|santander|caixabank|paypal|amazon|netflix|microsoft|\bapple\b|\bdhl\b|whatsapp/i;

const OFFICIAL =
  /(^|\.)((correos|bbva|bancosantander|caixabank|paypal|amazon|netflix|microsoft|apple|dhl|whatsapp)\.(es|com)|agenciatributaria\.gob\.es|seg-social\.es)$/i;

const HOURS: Record<MoveId, [number, number]> = {
  scope_fog: [1, 4],
  guilt: [0, 1],
  urgency: [0, 1],
  dump: [1, 3],
  shift: [1, 5],
  precedent: [0, 2],
  flattery: [0, 1],
  public: [1, 3],
  money_fog: [2, 6],
  authority: [1, 3],
  affection: [0, 1],
  sunk: [1, 2],
  dichotomy: [0, 1],
  trap: [0, 0],
  ambiguity: [0, 2],
  apology: [0, 0],
  bind: [2, 8],
};

const PRECEDENT: Record<MoveId, 0 | 1 | 2 | 3> = {
  scope_fog: 2,
  guilt: 2,
  urgency: 1,
  dump: 2,
  shift: 3,
  precedent: 3,
  flattery: 1,
  public: 2,
  money_fog: 2,
  authority: 2,
  affection: 1,
  sunk: 2,
  dichotomy: 2,
  trap: 0,
  ambiguity: 1,
  apology: 1,
  bind: 3,
};

const LOAD: Record<MoveId, 0 | 1 | 2 | 3> = {
  scope_fog: 1,
  guilt: 3,
  urgency: 2,
  dump: 2,
  shift: 2,
  precedent: 1,
  flattery: 0,
  public: 2,
  money_fog: 2,
  authority: 1,
  affection: 3,
  sunk: 2,
  dichotomy: 3,
  trap: 2,
  ambiguity: 1,
  apology: 2,
  bind: 2,
};

const SEVERE = new Set<MoveId>(["trap", "dichotomy", "money_fog", "shift", "bind"]);

const TASKS: [RegExp, string][] = [
  [/presentaci[oó]n|presentation/i, "la presentación"],
  [/presupuesto|budget/i, "el presupuesto"],
  [/informe|report/i, "el informe"],
  [/\btfm\b/i, "el TFM"],
  [/fianza|deposit/i, "la fianza"],
  [/\blogo\b/i, "el logo"],
  [/v[ií]deos?|\bvideo\b/i, "el vídeo"],
  [/campa[nñ]a/i, "la campaña"],
  [/diapositivas/i, "las diapositivas"],
  [/paquete/i, "el paquete"],
  [/mudanza/i, "la mudanza"],
  [/comunidad/i, "el recibo de la comunidad"],
];

type Hit = {
  start: number;
  end: number;
  quote: string;
  move: MoveId;
  weight: number;
};

function collect(text: string, re: RegExp): { start: number; end: number; quote: string }[] {
  const flags = re.flags.includes("g") ? re.flags : `${re.flags}g`;
  const r = new RegExp(re.source, flags);
  const out: { start: number; end: number; quote: string }[] = [];
  let m: RegExpExecArray | null;
  while ((m = r.exec(text))) {
    if (m[0].length === 0) {
      r.lastIndex += 1;
      continue;
    }
    out.push({ start: m.index, end: m.index + m[0].length, quote: m[0] });
  }
  return out;
}

function suspiciousUrl(raw: string): boolean {
  let host = "";
  try {
    host = new URL(raw).hostname.toLowerCase();
  } catch {
    return true;
  }
  if (/^\d{1,3}(\.\d{1,3}){3}$/.test(host)) return true;
  if (host.startsWith("xn--")) return true;
  if (/\.(top|xyz|click|gq|zip|mov|rest|country|support|loan)$/i.test(host)) return true;
  if ((host.match(/\./g) ?? []).length >= 3) return true;
  const brand = BRAND.test(host) || BRAND.test(raw);
  if (brand && !OFFICIAL.test(host)) return true;
  return false;
}

function moneyTalk(text: string): boolean {
  return /dinero|pago|fianza|recibo|€|euro|bizum|price|unpaid|exposici[oó]n|colabor/i.test(text);
}

function keepHits(hits: Hit[]): Hit[] {
  const sorted = [...hits].sort((a, b) => a.start - b.start || b.weight - a.weight || b.end - b.start - (a.end - a.start));
  const kept: Hit[] = [];
  for (const hit of sorted) {
    const overlap = kept.find((k) => hit.start < k.end && hit.end > k.start);
    if (!overlap) {
      kept.push(hit);
      continue;
    }
    if (hit.weight > overlap.weight) {
      kept.splice(kept.indexOf(overlap), 1, hit);
    }
  }
  return kept.sort((a, b) => a.start - b.start);
}

function hintsFrom(text: string, shifted: boolean): Hints {
  const found = TASKS.filter(([re]) => re.test(text)).map(([, label]) => label);
  const when = text.match(DATE)?.[0] ?? null;
  const price = text.match(PRICE)?.[0] ?? null;
  return {
    task: found[0] ?? null,
    extraTask: shifted && found[1] ? found[1] : null,
    when,
    price,
  };
}

function levelFor(moves: MoveId[], intensity: number): Level {
  if (moves.includes("trap")) return "risk";
  if (moves.length === 0 || (intensity < 12 && !moves.some((id) => SEVERE.has(id)))) return "clear";
  if (intensity >= 34 || moves.some((id) => SEVERE.has(id)) || moves.length >= 3) return "pressure";
  return "nuance";
}

function invoiceFor(moves: MoveId[], text: string): Invoice {
  const ranked = [...moves].sort((a, b) => HOURS[b][1] - HOURS[a][1] || HOURS[b][0] - HOURS[a][0]);
  const top = ranked[0] ? HOURS[ranked[0]] : [0, 0];
  const second = ranked[1] ? HOURS[ranked[1]] : null;
  let hoursMin = top[0] + (second ? Math.round(second[0] / 2) : 0);
  let hoursMax = top[1] + (second ? Math.round(second[1] / 2) : 0);
  if (hoursMax < hoursMin) hoursMax = hoursMin;
  let precedent: 0 | 1 | 2 | 3 = 0;
  let load: 0 | 1 | 2 | 3 = 0;
  for (const id of moves) {
    precedent = Math.max(precedent, PRECEDENT[id]) as 0 | 1 | 2 | 3;
    load = Math.max(load, LOAD[id]) as 0 | 1 | 2 | 3;
  }
  return {
    hoursMin: Math.min(hoursMin, 12),
    hoursMax: Math.min(Math.max(hoursMax, hoursMin), 16),
    precedent,
    load,
    money: moves.includes("money_fog") || moves.includes("trap") || (moves.includes("bind") && moneyTalk(text)),
  };
}

function gapsFor(text: string, moves: MoveId[], level: Level, relation: Relation, side: Side): GapId[] {
  if (level === "clear") return [];
  const gaps: GapId[] = [];
  const heavy = HEAVY.test(text);
  const ask = ASK.test(text) || heavy;
  const mismatch = LIGHT.test(text) && heavy;
  if (mismatch) gaps.push("mismatch");
  if (moves.includes("trap") || (BRAND.test(text) && collect(text, URL_RE).some((u) => suspiciousUrl(u.quote)))) {
    gaps.push("unsafe_pay");
  }
  if (moves.includes("authority")) gaps.push("uncited_rule");
  if (side === "inbound" && (ask || moves.includes("dichotomy") || moves.includes("guilt")) && !CLARITY.some((re) => re.test(text))) {
    gaps.push("no_exit");
  }
  if (side === "inbound" && (ask || moves.includes("urgency")) && !DATE.test(text)) gaps.push("no_deadline");
  if (
    side === "inbound" &&
    (mismatch ||
      moves.includes("shift") ||
      (heavy && !/\bsolo\b|\bsólo\b|nada m[aá]s|only the|just the \d/i.test(text) && moves.length > 0))
  ) {
    if (!gaps.includes("no_scope")) gaps.push("no_scope");
  }
  const priced = PRICE.test(text);
  const commercial =
    moves.includes("money_fog") ||
    ((relation === "friend" || relation === "client" || relation === "stranger" || relation === "landlord") &&
      /colabor|exposici|fianza|recibo|presupuesto|logo|v[ií]deo| unpaid|invoice/i.test(text));
  if (commercial && !priced && !moves.includes("trap")) gaps.push("no_price");
  return gaps;
}

function commitsFor(text: string): string[] {
  const found = new Set<string>();
  const price = text.match(PRICE);
  if (price) found.add(price[0]);
  const when = text.match(DATE);
  if (when) found.add(when[0]);
  for (const [, label] of TASKS) {
    const re = TASKS.find(([, l]) => l === label)?.[0];
    if (re?.test(text)) found.add(label);
  }
  for (const url of collect(text, URL_RE)) found.add(url.quote.replace(/[.,]+$/, ""));
  return [...found].slice(0, 6);
}

export function analyze(input: { text: string; side: Side; relation: Relation }): Reading {
  const text = input.text.trim();
  if (!text) {
    return {
      level: "clear",
      intensity: 0,
      moves: [],
      ranges: [],
      gaps: [],
      commits: [],
      hints: { task: null, extraTask: null, when: null, price: null },
      invoice: { hoursMin: 0, hoursMax: 0, precedent: 0, load: 0, money: false },
      clarity: 0,
    };
  }

  const ask = ASK.test(text);
  const heavy = HEAVY.test(text);
  const hits: Hit[] = [];

  for (const pattern of PATTERNS) {
    if (pattern.side !== "both" && pattern.side !== input.side) continue;
    for (const match of collect(text, pattern.re)) {
      hits.push({ ...match, move: pattern.move, weight: pattern.weight });
    }
  }

  const brandBait = BRAND.test(text);
  const badUrl = collect(text, URL_RE).some((u) => suspiciousUrl(u.quote));
  if ((brandBait && (badUrl || /pague|retenido|bloqueada|bizum|c[oó]digo/i.test(text))) || badUrl && moneyTalk(text)) {
    if (!hits.some((h) => h.move === "trap")) {
      const url = collect(text, URL_RE)[0];
      const quote = url?.quote ?? (text.match(BRAND)?.[0] ?? "enlace");
      const start = url?.start ?? Math.max(0, text.toLowerCase().indexOf(quote.toLowerCase()));
      hits.push({
        start,
        end: start + quote.length,
        quote,
        move: "trap",
        weight: 40,
      });
    }
  }

  if (LIGHT.test(text) && heavy && !hits.some((h) => h.move === "scope_fog")) {
    const light = collect(text, LIGHT)[0];
    if (light) hits.push({ ...light, move: "scope_fog", weight: 18 });
  }

  let kept = keepHits(hits);
  const present = new Set(kept.map((h) => h.move));
  if (present.has("flattery") && !ask && !heavy) {
    kept = kept.filter((h) => h.move !== "flattery");
    present.delete("flattery");
  }
  if (present.has("affection") && !ask && !moneyTalk(text) && !present.has("dichotomy") && !present.has("guilt")) {
    kept = kept.filter((h) => h.move !== "affection");
    present.delete("affection");
  }
  if (present.has("money_fog") && PRICE.test(text) && !/luego|ya veremos|exposici|visibilidad|no es por dinero|colabor/i.test(text)) {
    kept = kept.filter((h) => h.move !== "money_fog");
    present.delete("money_fog");
  }

  const byMove = new Map<MoveId, FoundMove>();
  for (const hit of kept) {
    const current = byMove.get(hit.move);
    if (!current) {
      byMove.set(hit.move, { id: hit.move, quotes: [hit.quote], weight: hit.weight });
    } else if (current.quotes.length < 3 && !current.quotes.includes(hit.quote)) {
      current.quotes.push(hit.quote);
    }
  }

  const moves = [...byMove.values()].sort((a, b) => b.weight - a.weight);
  const clarity = CLARITY.reduce((n, re) => n + (re.test(text) ? 1 : 0), 0);
  let intensity = moves.reduce((n, m) => n + m.weight, 0) - clarity * 12;
  intensity = Math.max(0, Math.min(100, intensity));
  const level = levelFor(
    moves.map((m) => m.id),
    intensity,
  );
  const ids = moves.map((m) => m.id);
  const hints = hintsFrom(text, ids.includes("shift"));

  return {
    level,
    intensity,
    moves,
    ranges: kept.map((h) => ({ start: h.start, end: h.end, move: h.move })),
    gaps: gapsFor(text, ids, level, input.relation, input.side),
    commits: commitsFor(text),
    hints,
    invoice: invoiceFor(ids, text),
    clarity,
  };
}

export const MOVE_ORDER: MoveId[] = [
  "scope_fog",
  "money_fog",
  "shift",
  "dump",
  "guilt",
  "public",
  "precedent",
  "flattery",
  "urgency",
  "dichotomy",
  "sunk",
  "affection",
  "authority",
  "ambiguity",
  "apology",
  "bind",
  "trap",
];
