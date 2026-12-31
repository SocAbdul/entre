import type { GapId, Lang, Level, MoveId, Relation, Side } from "./types";

type Pair = Record<Lang, string>;

export const ui: Record<
  Lang,
  {
    kicker: string;
    title: string;
    lede: string;
    private: string;
    sideIn: string;
    sideOut: string;
    relation: string;
    placeholderIn: string;
    placeholderOut: string;
    read: string;
    tryNow: string;
    methodTitle: string;
    method: { title: string; body: string }[];
    views: { read: string; atlas: string; archive: string };
    langName: string;
    emptyArchive: string;
    archiveNote: string;
    clearArchive: string;
    open: string;
    remove: string;
    facts: string;
    factsEmpty: string;
    gaps: string;
    moves: string;
    invoiceIn: string;
    invoiceOut: string;
    noInvoice: string;
    reply: string;
    fairIn: string;
    fairOut: string;
    copyReply: string;
    copyActa: string;
    copied: string;
    includeQuotes: string;
    marked: string;
    riskSteps: string[];
    disclaimer: string;
    hours: string;
    precedent: string;
    load: string;
    money: string;
    intensity: string;
    works: string;
    limit: string;
    acta: string;
    reading: string;
    you: string;
    them: string;
  }
> = {
  es: {
    kicker: "Lectura de acuerdo",
    title: "ENTRE",
    lede: "Un mensaje no es un acuerdo. ENTRE separa lo que compromete, lo que deja sin decir y lo que cuesta decir que sí.",
    private: "Sin cuenta. El texto no sale de este navegador.",
    sideIn: "Me lo han enviado",
    sideOut: "Lo voy a enviar",
    relation: "Quién está al otro lado",
    placeholderIn: "Pega el WhatsApp, el mail o el mensaje tal cual.",
    placeholderOut: "Pega lo que estás a punto de enviar.",
    read: "Leer el mensaje",
    tryNow: "O pruébalo ahora, sin escribir nada",
    methodTitle: "Cuatro cosas que un chat casi nunca hace",
    method: [
      { title: "Hechos", body: "Lo que sí queda dicho: cifra, plazo, tarea, enlace." },
      { title: "Huecos", body: "Lo que faltaría para que esto fuera un acuerdo." },
      { title: "Factura", body: "El tiempo, el precedente y la carga de decir que sí." },
      { title: "Cierre", body: "Una respuesta corta que contesta el movimiento, no la prisa." },
    ],
    views: { read: "Lectura", atlas: "Atlas", archive: "Archivo" },
    langName: "EN",
    emptyArchive: "Todavía no hay lecturas. Prueba un caso o pega un mensaje.",
    archiveNote: "El archivo vive solo en este navegador. Borrarlo lo borra de verdad.",
    clearArchive: "Borrar archivo",
    open: "Abrir",
    remove: "Quitar",
    facts: "Lo que sí queda dicho",
    factsEmpty: "Casi ningún hecho comprobable.",
    gaps: "Lo que no queda dicho",
    moves: "Movimientos",
    invoiceIn: "Coste de decir que sí",
    invoiceOut: "Coste de enviarlo así",
    noInvoice: "No hay factura oculta. Se puede leer tal cual.",
    reply: "Respuesta para copiar",
    fairIn: "Cómo se habría pedido limpio",
    fairOut: "Versión que no te ata",
    copyReply: "Copiar respuesta",
    copyActa: "Copiar acta",
    copied: "Copiado",
    includeQuotes: "Incluir citas en el acta",
    marked: "Texto subrayado",
    riskSteps: [
      "No pagues ni envíes códigos por este chat.",
      "No abras el enlace para “comprobar”.",
      "Si esperabas un paquete o un aviso, entra tú en la app o la web que ya tienes guardada.",
    ],
    disclaimer:
      "Lectura orientativa, no asesoramiento legal ni psicológico. A veces alguien escribe mal y no está calculando. El texto no sale de este navegador.",
    hours: "Tiempo",
    precedent: "Precedente",
    load: "Carga",
    money: "Dinero",
    intensity: "Densidad",
    works: "Funciona en español e inglés.",
    limit: "Hasta 8.000 caracteres.",
    acta: "Acta",
    reading: "Lectura",
    you: "Tú",
    them: "Ellos",
  },
  en: {
    kicker: "Agreement reading",
    title: "ENTRE",
    lede: "A message is not an agreement. ENTRE splits what it commits, what it leaves unsaid, and what saying yes costs.",
    private: "No account. The text never leaves this browser.",
    sideIn: "They sent it",
    sideOut: "I'm about to send it",
    relation: "Who is on the other side",
    placeholderIn: "Paste the message exactly as it arrived.",
    placeholderOut: "Paste what you are about to send.",
    read: "Read the message",
    tryNow: "Or try it now, without typing",
    methodTitle: "Four things a chat almost never does",
    method: [
      { title: "Facts", body: "What is actually said: a number, a date, a task, a link." },
      { title: "Gaps", body: "What would still be missing for this to be an agreement." },
      { title: "Invoice", body: "The time, the precedent, and the load of saying yes." },
      { title: "Close", body: "A short reply that answers the move, not the rush." },
    ],
    views: { read: "Reading", atlas: "Atlas", archive: "Archive" },
    langName: "ES",
    emptyArchive: "No readings yet. Try a case or paste a message.",
    archiveNote: "The archive lives only in this browser. Clearing it really clears it.",
    clearArchive: "Clear archive",
    open: "Open",
    remove: "Remove",
    facts: "What is actually said",
    factsEmpty: "Almost no checkable fact.",
    gaps: "What is left unsaid",
    moves: "Moves",
    invoiceIn: "Cost of saying yes",
    invoiceOut: "Cost of sending it like this",
    noInvoice: "No hidden invoice. It can be read as written.",
    reply: "Reply to copy",
    fairIn: "How a clean ask would sound",
    fairOut: "A version that doesn't bind you",
    copyReply: "Copy reply",
    copyActa: "Copy record",
    copied: "Copied",
    includeQuotes: "Include quotes in the record",
    marked: "Marked text",
    riskSteps: [
      "Don't pay or send codes in this chat.",
      "Don't open the link just to check.",
      "If you were expecting a parcel or a notice, open the app or site you already have saved.",
    ],
    disclaimer:
      "A reading aid, not legal or clinical advice. Sometimes people write badly and are not scheming. The text never leaves this browser.",
    hours: "Time",
    precedent: "Precedent",
    load: "Load",
    money: "Money",
    intensity: "Density",
    works: "Works in Spanish and English.",
    limit: "Up to 8,000 characters.",
    acta: "Record",
    reading: "Reading",
    you: "You",
    them: "Them",
  },
};

export const relations: Record<Relation, Pair> = {
  boss: { es: "Jefe", en: "Boss" },
  landlord: { es: "Casero", en: "Landlord" },
  friend: { es: "Amigo", en: "Friend" },
  family: { es: "Familia", en: "Family" },
  stranger: { es: "Desconocido", en: "Stranger" },
  partner: { es: "Pareja", en: "Partner" },
  client: { es: "Cliente", en: "Client" },
  classmate: { es: "Compañero", en: "Classmate" },
};

export const levels: Record<Level, { name: Pair; line: Record<Side, Pair> }> = {
  clear: {
    name: { es: "Limpia", en: "Clear" },
    line: {
      inbound: {
        es: "Se puede leer tal cual. No pide un sí más grande que la frase.",
        en: "It can be read as written. It doesn't ask for a bigger yes than the sentence.",
      },
      outbound: {
        es: "Puedes enviarlo. No te ata más de lo que dice.",
        en: "You can send it. It doesn't bind you past what it says.",
      },
    },
  },
  nuance: {
    name: { es: "Con matices", en: "With a catch" },
    line: {
      inbound: {
        es: "Hay una presión suave. Se puede contestar sin ceder el marco.",
        en: "There's a soft pressure. You can answer without handing over the frame.",
      },
      outbound: {
        es: "Casi está. Una frase todavía te ata, o te esconde.",
        en: "Almost. One sentence still binds you, or hides you.",
      },
    },
  },
  pressure: {
    name: { es: "Con presión", en: "Under pressure" },
    line: {
      inbound: {
        es: "Si dices que sí, aceptas más de lo que el mensaje nombra.",
        en: "If you say yes, you accept more than the message names.",
      },
      outbound: {
        es: "Si lo envías así, o te comprometes de más, o debilitas lo que pides.",
        en: "Sent like this, you either over-commit or you weaken the ask.",
      },
    },
  },
  risk: {
    name: { es: "Con riesgo", en: "At risk" },
    line: {
      inbound: {
        es: "Esto no es un acuerdo. Te pide dinero, datos o un enlace que no puedes verificar.",
        en: "This is not an agreement. It asks for money, data, or a link you can't verify.",
      },
      outbound: {
        es: "Estás a punto de pedir o mandar algo por un canal inseguro.",
        en: "You are about to ask for or send something on an unsafe channel.",
      },
    },
  },
};

export const precedentLabel: Record<0 | 1 | 2 | 3, Pair> = {
  0: { es: "Ninguno", en: "None" },
  1: { es: "Bajo", en: "Low" },
  2: { es: "Medio", en: "Medium" },
  3: { es: "Alto", en: "High" },
};

export const loadLabel: Record<0 | 1 | 2 | 3, Pair> = {
  0: { es: "Leve", en: "Light" },
  1: { es: "Leve", en: "Light" },
  2: { es: "Media", en: "Medium" },
  3: { es: "Alta", en: "High" },
};

export const moves: Record<MoveId, { name: Pair; does: Pair; sample: Pair }> = {
  scope_fog: {
    name: { es: "Niebla de alcance", en: "Scope fog" },
    does: {
      es: "Nombra un esfuerzo minúsculo para que aceptes una tarea que no cabe ahí.",
      en: "Names a tiny effort so you'll accept a task that doesn't fit inside it.",
    },
    sample: { es: "Es un momentito: monta la presentación.", en: "Real quick: build the deck." },
  },
  guilt: {
    name: { es: "Palanca de culpa", en: "Guilt lever" },
    does: {
      es: "Convierte tu relación en la razón para no poder negarte.",
      en: "Turns the relationship into the reason you can't refuse.",
    },
    sample: { es: "Eres el único. No me hagas esto.", en: "You're the only one. Don't do this to me." },
  },
  urgency: {
    name: { es: "Urgencia sin reloj", en: "Urgency without a clock" },
    does: {
      es: "Aprieta el ahora para que no pidas el plazo real.",
      en: "Squeezes the now so you never ask what the real deadline is.",
    },
    sample: { es: "Lo necesito antes de las 21.", en: "I need it before 9." },
  },
  dump: {
    name: { es: "Dejar el muerto", en: "Responsibility dump" },
    does: {
      es: "Te entrega la decisión y se queda con el derecho a quejarse del resultado.",
      en: "Hands you the decision and keeps the right to blame the result.",
    },
    sample: { es: "Como tú veas.", en: "Up to you." },
  },
  shift: {
    name: { es: "Cambio de términos", en: "Term shift" },
    does: {
      es: "Añade trabajo nuevo como si ya estuviera dentro del sí.",
      en: "Adds new work as if it were already inside the yes.",
    },
    sample: { es: "Ya que estás, mete también el presupuesto.", en: "While you're at it, add the budget." },
  },
  precedent: {
    name: { es: "Precedente", en: "Precedent" },
    does: {
      es: "Usa que ya dijiste que sí una vez como contrato indefinido.",
      en: "Uses a past yes as an open-ended contract.",
    },
    sample: { es: "Siempre lo haces tú.", en: "You always do it." },
  },
  flattery: {
    name: { es: "Halago con gancho", en: "Flattery hook" },
    does: {
      es: "El elogio llega justo antes del pedido, para que negarse suene a ingratitud.",
      en: "The praise lands just before the ask, so a no sounds ungrateful.",
    },
    sample: { es: "Se te da genial, por eso lo presentas tú.", en: "You're brilliant, so you present it." },
  },
  public: {
    name: { es: "Presión pública", en: "Public pressure" },
    does: {
      es: "Cierra tu respuesta delante de otros, antes de que hayas dicho nada.",
      en: "Closes your answer in front of other people before you've said a word.",
    },
    sample: { es: "Ya he dicho en el grupo que lo haces tú.", en: "I already told the group it's you." },
  },
  money_fog: {
    name: { es: "Dinero sin cifra", en: "Money without a number" },
    does: {
      es: "Habla de valor y esconde el pago. La exposición no es un salario.",
      en: "Talks about value and hides the fee. Exposure is not a wage.",
    },
    sample: { es: "No es por dinero, es por la exposición.", en: "It's not about money, it's for the exposure." },
  },
  authority: {
    name: { es: "Norma sin cita", en: "Uncited rule" },
    does: {
      es: "Invoca la ley o la normativa y no dice cuál, para que no la compruebes.",
      en: "Invokes the law or the policy and doesn't say which, so you won't check.",
    },
    sample: { es: "La normativa es clara y no hay otra.", en: "The policy is clear and there's no other way." },
  },
  affection: {
    name: { es: "Cariño con factura", en: "Affection with a bill" },
    does: {
      es: "El te quiero llega pegado a un pedido de dinero, tiempo o lealtad.",
      en: "The I-love-you arrives glued to a request for money, time, or loyalty.",
    },
    sample: { es: "Sabes que te quiero. ¿Me ingresas este mes?", en: "You know I love you. Can you cover this month?" },
  },
  sunk: {
    name: { es: "Coste hundido", en: "Sunk cost" },
    does: {
      es: "El tiempo ya gastado se usa como deuda tuya.",
      en: "Time already spent is treated as your debt.",
    },
    sample: { es: "Llevo esperando toda la semana.", en: "I've been waiting all week." },
  },
  dichotomy: {
    name: { es: "Falsa disyuntiva", en: "False choice" },
    does: {
      es: "Solo hay dos salidas, y las dos las ha escrito quien pide.",
      en: "There are only two exits, and the person asking wrote both.",
    },
    sample: { es: "O estás conmigo o no.", en: "You're with me or you're not." },
  },
  trap: {
    name: { es: "Canal inseguro", en: "Unsafe channel" },
    does: {
      es: "Pide pago, clave o documento por un mensaje que no puedes comprobar.",
      en: "Asks for payment, a code, or a document in a message you can't verify.",
    },
    sample: { es: "Pague por Bizum y confirme el código SMS.", en: "Pay by transfer and confirm the SMS code." },
  },
  ambiguity: {
    name: { es: "Promesa blanda", en: "Soft promise" },
    does: {
      es: "Suena a sí y no ata ni fecha, ni cifra, ni alcance.",
      en: "Sounds like a yes and binds no date, no number, no scope.",
    },
    sample: { es: "En principio sí, ya veremos el pago.", en: "In principle yes, we'll see about payment." },
  },
  apology: {
    name: { es: "Impuesto de disculpa", en: "Apology tax" },
    does: {
      es: "Te disculpas tanto que la petición llega ya derrotada, o escondes un compromiso dentro del perdón.",
      en: "You apologize so much the ask arrives already beaten, or you hide a promise inside the sorry.",
    },
    sample: { es: "Perdón por molestar, soy un desastre, olvídalo.", en: "Sorry to bother you, I'm a mess, forget it." },
  },
  bind: {
    name: { es: "Contrato accidental", en: "Accidental contract" },
    does: {
      es: "Una frase tuya ya es una entrega cerrada. Todavía no lo es hasta que tú la confirmes con condición.",
      en: "One sentence of yours is already a closed delivery. It isn't, until you confirm it with a condition.",
    },
    sample: { es: "Te lo tengo el lunes seguro. Cuenta conmigo.", en: "You'll have it Monday for sure. Count on me." },
  },
};

export const gaps: Record<GapId, { name: Pair; ask: Pair }> = {
  mismatch: {
    name: { es: "El tiempo no cabe en la tarea", en: "The time doesn't fit the task" },
    ask: {
      es: "El tiempo que nombras no cabe en la tarea. Dime el plazo real.",
      en: "The time you named doesn't fit the task. Tell me the real window.",
    },
  },
  no_scope: {
    name: { es: "El alcance no está cerrado", en: "The scope isn't closed" },
    ask: {
      es: "Dime qué entra y qué se queda fuera.",
      en: "Tell me what is in and what stays out.",
    },
  },
  no_price: {
    name: { es: "No hay cifra", en: "There is no number" },
    ask: {
      es: "Dime la cifra, cuándo se paga y por dónde.",
      en: "Tell me the number, when it's paid, and how.",
    },
  },
  no_deadline: {
    name: { es: "No hay plazo", en: "There is no deadline" },
    ask: {
      es: "Dime el día. Si no hay plazo, no es urgente.",
      en: "Tell me the day. If there's no deadline, it isn't urgent.",
    },
  },
  no_exit: {
    name: { es: "No cabe un no", en: "A no doesn't fit" },
    ask: {
      es: "Si no puedo, ¿qué pasa? Necesito que quepa un no.",
      en: "If I can't, what happens? A no has to fit.",
    },
  },
  unsafe_pay: {
    name: { es: "Pide pagar o identificarte aquí", en: "It asks you to pay or identify yourself here" },
    ask: {
      es: "No envío dinero, documentos ni códigos por aquí.",
      en: "I won't send money, documents, or codes here.",
    },
  },
  uncited_rule: {
    name: { es: "Invoca una norma y no dice cuál", en: "It cites a rule and doesn't name it" },
    ask: {
      es: "Dime la norma exacta, o lo miro yo en la fuente oficial.",
      en: "Name the exact rule, or I'll check the official source myself.",
    },
  },
};

export const exampleMeta: Record<string, { title: Pair; blurb: Pair }> = {
  boss: {
    title: { es: "El domingo del jefe", en: "The boss on Sunday" },
    blurb: { es: "Un momentito que no cabe en una presentación.", en: "A minute that can't hold a deck." },
  },
  landlord: {
    title: { es: "La fianza", en: "The deposit" },
    blurb: { es: "La normativa, sin artículo, y un recibo de más.", en: "A policy with no article, plus an extra bill." },
  },
  friend: {
    title: { es: "Por la exposición", en: "For the exposure" },
    blurb: { es: "Un vídeo y un logo, y el dinero para luego.", en: "A video and a logo, money later." },
  },
  partner: {
    title: { es: "El ultimátum", en: "The ultimatum" },
    blurb: { es: "Dos opciones, ninguna escrita por ti.", en: "Two options, neither written by you." },
  },
  parcel: {
    title: { es: "Paquete retenido", en: "Held parcel" },
    blurb: { es: "Un Bizum y un código donde no toca.", en: "A payment and a code in the wrong place." },
  },
  class: {
    title: { es: "El grupo de clase", en: "The class group" },
    blurb: { es: "Ya han dicho que presentas. Tú no.", en: "They already said you present. You didn't." },
  },
  outbound: {
    title: { es: "Antes de enviarlo", en: "Before you send it" },
    blurb: { es: "La disculpa esconde un contrato.", en: "The apology is hiding a contract." },
  },
  clean: {
    title: { es: "Un mensaje limpio", en: "A clean message" },
    blurb: { es: "Alcance, tiempo y una salida. Así sí.", en: "Scope, time, and an exit. This is one." },
  },
};

export function hoursLabel(min: number, max: number, lang: Lang): string {
  if (max <= 0) return lang === "es" ? "No es tiempo" : "Not time";
  if (min === max) return `~${min} h`;
  return `${min}–${max} h`;
}
