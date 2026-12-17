export type ConciergeLang = "en" | "nl" | "pap" | "es";

export type ConciergeIntent =
  | "greet"
  | "book"
  | "hours"
  | "transfer"
  | "language"
  | "price"
  | "location"
  | "fallback";

type ReplySet = {
  greet: string;
  book: string;
  hours: string;
  transfer: string;
  language: string;
  price: string;
  location: string;
  fallback: string;
  stay: (detail: string) => string;
  name: (detail: string) => string;
  placeholder: string;
  send: string;
  title: string;
  suggestions: string[];
};

export const conciergeLanguages: { id: ConciergeLang; label: string }[] = [
  { id: "en", label: "English" },
  { id: "nl", label: "Nederlands" },
  { id: "pap", label: "Papiamentu" },
  { id: "es", label: "Español" },
];

export const conciergeReplies: Record<ConciergeLang, ReplySet> = {
  en: {
    title: "Harbour House concierge",
    placeholder: "Ask about a room, hours, or a transfer",
    send: "Send",
    suggestions: ["Book a room", "Restaurant hours", "Airport transfer", "Where are you?"],
    greet: "Good day. I am the Harbour House assistant in Willemstad. How can I help?",
    book: "I can hold a deluxe room. Which date do you arrive, and for how many nights?",
    hours: "Reception is open 24 hours. The restaurant serves from 7:00 to 22:00.",
    transfer: "I can arrange a transfer from Hato. What time does the flight land?",
    language: "I speak English, Dutch, Papiamentu, and Spanish.",
    price: "A deluxe room starts at ANG 320 per night. The rate depends on the date.",
    location: "We are in Pietermaai, Willemstad, Curaçao.",
    fallback: "I did not catch that. Ask about a booking, opening hours, a transfer, or the address.",
    stay: (detail) =>
      `I can hold a deluxe room for ${detail}. What name should the front desk use?`,
    name: (detail) =>
      `Done. ${detail} is on the hold. This demo keeps the note in your browser and does not send it to the hotel.`,
  },
  nl: {
    title: "Harbour House conciërge",
    placeholder: "Vraag naar een kamer, tijden of een transfer",
    send: "Verstuur",
    suggestions: ["Kamer reserveren", "Openingstijden", "Transfer", "Waar zitten jullie?"],
    greet: "Goedendag. Ik ben de assistent van Harbour House in Willemstad. Waarmee kan ik helpen?",
    book: "Ik kan een deluxe kamer vasthouden. Op welke datum komt u aan, en voor hoeveel nachten?",
    hours: "De receptie is 24 uur open. Het restaurant is open van 7:00 tot 22:00.",
    transfer: "Ik kan een transfer vanaf Hato regelen. Hoe laat landt de vlucht?",
    language: "Ik spreek Engels, Nederlands, Papiamentu en Spaans.",
    price: "Een deluxe kamer begint bij ANG 320 per nacht. Het tarief hangt van de datum af.",
    location: "We zitten in Pietermaai, Willemstad, Curaçao.",
    fallback: "Dat heb ik niet helemaal begrepen. Vraag naar een reservering, openingstijden, een transfer of het adres.",
    stay: (detail) =>
      `Ik houd een deluxe kamer vast voor ${detail}. Welke naam noteer ik voor de receptie?`,
    name: (detail) =>
      `Genoteerd. ${detail} staat op de reservering. Deze demo blijft in uw browser en gaat niet naar het hotel.`,
  },
  pap: {
    title: "Asistente di Harbour House",
    placeholder: "Puntra tokante kamber, orario òf transfer",
    send: "Manda",
    suggestions: ["Reserva un kamber", "Orario", "Transfer", "Unda boso ta?"],
    greet: "Bon dia. Mi ta e asistente di Harbour House na Willemstad. Kon mi por yuda bo?",
    book: "Mi por tene un kamber deluxe. Ki fecha bo ta yega, i pa kuantu anochi?",
    hours: "Resepshon ta habri 24 ora. Restorant ta habri di 7:00 di mainta te 10:00 di anochi.",
    transfer: "Mi por regla un transfer for di Hato. Ki ora e buelo ta yega?",
    language: "Mi ta papia Ingles, Hulandes, Papiamentu i Spañó.",
    price: "Un kamber deluxe ta kuminsá na ANG 320 pa anochi. E tarifa ta depende di e fecha.",
    location: "Nos ta na Pietermaai, Willemstad, Kòrsou.",
    fallback: "Mi no a komprondé esei kompletamente. Puntra tokante un reservashon, orario, transfer òf direkshon.",
    stay: (detail) =>
      `Mi por tene un kamber deluxe pa ${detail}. Ki nomber mi mester nota pa resepshon?`,
    name: (detail) =>
      `Kla. ${detail} ta riba e reservashon. E demo aki ta keda den bo browser i no ta bai hotel.`,
  },
  es: {
    title: "Conserje de Harbour House",
    placeholder: "Pregunte por una habitación, horarios o un traslado",
    send: "Enviar",
    suggestions: ["Reservar habitación", "Horarios", "Traslado", "¿Dónde están?"],
    greet: "Buenos días. Soy el asistente de Harbour House en Willemstad. ¿En qué puedo ayudarle?",
    book: "Puedo reservar una habitación deluxe. ¿En qué fecha llega y por cuántas noches?",
    hours: "La recepción está abierta las 24 horas. El restaurante abre de 7:00 a 22:00.",
    transfer: "Puedo coordinar un traslado desde Hato. ¿A qué hora aterriza el vuelo?",
    language: "Hablo inglés, neerlandés, papiamento y español.",
    price: "Una habitación deluxe empieza en ANG 320 por noche, según la fecha.",
    location: "Estamos en Pietermaai, Willemstad, Curazao.",
    fallback: "No entendí del todo. Puede preguntar por una reserva, horarios, un traslado o la dirección.",
    stay: (detail) =>
      `Puedo dejar una habitación deluxe para ${detail}. ¿Qué nombre anoto en recepción?`,
    name: (detail) =>
      `Listo. ${detail} queda en la reserva. Esta demo permanece en su navegador y no se envía al hotel.`,
  },
};

export function detectConciergeIntent(input: string): ConciergeIntent {
  const text = input.toLowerCase();
  if (/book|reserv|kamber|kamer|habitaci|room|reserva/.test(text)) return "book";
  if (/hour|open|orario|opening|horario|habri|restaurant|restorant|tijden/.test(text)) return "hours";
  if (/transfer|airport|vlieg|aeropuerto|hato|buelo|flight|traslado/.test(text)) return "transfer";
  if (/language|taal|idioma|papia|speak|spreek|habl/.test(text)) return "language";
  if (/price|tarifa|prijs|cost|kost|rate|\bang\b/.test(text)) return "price";
  if (/where|address|adres|direk|ubicac|unda|waar|location|pietermaai|willemstad/.test(text)) {
    return "location";
  }
  if (/hello|hi\b|hey|bon dia|goededag|buenos|hola|dank|thanks|gracias/.test(text)) return "greet";
  return "fallback";
}
