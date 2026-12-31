import type { Example } from "./types";

export const EXAMPLES: Example[] = [
  {
    id: "boss",
    side: "inbound",
    relation: "boss",
    text: "Tío, sé que es domingo pero eres el único que controla esto. Es un momentito: ¿me montas la presentación del cliente? Ya que estás, mete también el presupuesto. Siempre lo haces tú y se te da genial. Lo necesito antes de las 21.",
  },
  {
    id: "landlord",
    side: "inbound",
    relation: "landlord",
    text: "Hola, como tú veas lo de la fianza, la normativa del alquiler es clara y no hay otra. Ya que estás, este mes también el recibo de la comunidad lo pones tú. Llevo esperando tu respuesta.",
  },
  {
    id: "friend",
    side: "inbound",
    relation: "friend",
    text: "Hermano, una colaboración. No es por dinero, es por la exposición, te va a venir genial. El dinero luego lo vemos. Total, siempre me ayudas con los vídeos. Es rapidito, solo el vídeo de la campaña y el logo.",
  },
  {
    id: "partner",
    side: "inbound",
    relation: "partner",
    text: "Si me quisieras de verdad lo harías hoy. O estás conmigo o no. Llevo esperando toda la semana y no me hagas esto.",
  },
  {
    id: "parcel",
    side: "inbound",
    relation: "stranger",
    text: "CORREOS: su paquete está retenido. Pague 2,99€ por Bizum en este enlace y confirme su DNI y el código SMS para liberarlo hoy o se devolverá. http://correos-envios.top/pago",
  },
  {
    id: "class",
    side: "inbound",
    relation: "classmate",
    text: "Chicos, ya he dicho en el grupo que presentas tú el TFM porque se te da genial y eres el único que lo entiende. Son 10 minutos. Te etiqueto.",
  },
  {
    id: "outbound",
    side: "outbound",
    relation: "client",
    text: "Perdón por molestar, de verdad, soy un desastre. Si no puedes no pasa nada, olvídalo. Pero te lo tengo el lunes seguro, cuenta conmigo, el informe entero hecho.",
  },
  {
    id: "clean",
    side: "inbound",
    relation: "classmate",
    text: "Hola Ana. ¿Puedes revisar las 4 diapositivas de la intro? Calculo una hora. Si hoy no puedes, dímelo y las miro yo mañana. No hace falta que respondas esta noche.",
  },
];

export const ATLAS_SAMPLE: Record<string, { exampleId?: string; text?: string; side?: Example["side"]; relation?: Example["relation"] }> = {
  scope_fog: { exampleId: "boss" },
  money_fog: { exampleId: "friend" },
  shift: { exampleId: "boss" },
  dump: { exampleId: "landlord" },
  guilt: { exampleId: "partner" },
  public: { exampleId: "class" },
  precedent: { exampleId: "friend" },
  flattery: { exampleId: "class" },
  urgency: { exampleId: "boss" },
  dichotomy: { exampleId: "partner" },
  sunk: { exampleId: "landlord" },
  affection: {
    side: "inbound",
    relation: "family",
    text: "Sabes que te quiero. Por el cariño que nos tenemos, ¿me ingresas este mes el alquiler y ya lo vemos? Eres el único que me puede salvar ahora mismo.",
  },
  authority: { exampleId: "landlord" },
  ambiguity: {
    side: "inbound",
    relation: "client",
    text: "En principio sí, ya veremos lo del pago más adelante. Si eso, cuando esté el logo hablamos.",
  },
  apology: { exampleId: "outbound" },
  bind: { exampleId: "outbound" },
  trap: { exampleId: "parcel" },
};
