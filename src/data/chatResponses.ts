import { SIGNATURE_DISHES, FOOTER, RESERVATION } from "./siteData";

export interface ChatResponse {
  text: string;
  chips?: string[];
  action?: { type: "scroll"; target: string };
}

const menuList = SIGNATURE_DISHES.map((d) => `• **${d.name}** — ${d.description} *(${d.price})*`).join("\n");

const hoursFormatted = FOOTER.hours.map((h) => `${h.days}: ${h.time}`).join("\n");

const timeSlotsSample = RESERVATION.timeSlots.slice(0, 5).join(", ") + "…";

export const CHAT_GREETING: ChatResponse = {
  text: "Welcome to Ember Kitchen! 🍷 I'm your virtual concierge. How can I help you today?",
  chips: ["View Our Menu", "Book a Table", "Hours & Location", "Catering Info"],
};

export const CHAT_FALLBACK: ChatResponse = {
  text: "That's a great question! For anything specific, I'd love to connect you with our team directly. Would you like to give us a call, or can I help with something else?",
  chips: ["View Our Menu", "Book a Table", "Hours & Location"],
};

/**
 * Keyword → response mapping. First match wins.
 * Keys are lowercase keyword arrays; the engine checks if the user message includes any.
 */
export const CHAT_RESPONSES: {
  keywords: string[];
  response: ChatResponse;
}[] = [
  {
    keywords: [
      "menu",
      "dish",
      "food",
      "eat",
      "hungry",
      "special",
      "recommend",
      "pappardelle",
      "osso",
      "tiramisu",
      "pasta",
      "veal",
    ],
    response: {
      text: `Our signature dishes are crafted daily by Chef Marco Bellini:\n\n${menuList}\n\nWe also have a seasonal tasting menu — ask your server for tonight's selection!`,
      chips: ["Book a Table", "Wine List", "Catering Info"],
    },
  },
  {
    keywords: ["book", "reserv", "table", "seat", "tonight", "dinner", "availability"],
    response: {
      text: `I'd love to help you reserve a table! We have slots available from ${timeSlotsSample} for parties up to ${RESERVATION.maxPartySize} guests.\n\nLet me take you to our booking form — you can pick your preferred date and time there.`,
      chips: ["Book Now ↓", "View Our Menu", "Catering Info"],
      action: { type: "scroll", target: "#reservation" },
    },
  },
  {
    keywords: ["hour", "open", "close", "time", "when", "schedule"],
    response: {
      text: `Here are our dining hours:\n\n${hoursFormatted}\n\nWe recommend reservations, especially for Friday and Saturday evenings.`,
      chips: ["Book a Table", "View Our Menu", "Get Directions"],
    },
  },
  {
    keywords: ["location", "address", "direction", "where", "find", "map", "parking", "get there"],
    response: {
      text: `You'll find us at:\n\n📍 ${FOOTER.location.street}\n${FOOTER.location.city}\n\n📞 ${FOOTER.phone}\n\nWe're in the heart of the Gourmet District — street parking available, and the nearest garage is on 5th Ave.`,
      chips: ["Hours & Location", "Book a Table"],
    },
  },
  {
    keywords: ["cater", "event", "private", "party", "corporate", "wedding", "group", "large"],
    response: {
      text: `We'd be thrilled to cater your next event! Ember Kitchen offers:\n\n• **Private Dining** — Our elegant back room seats up to 40 guests\n• **Off-Site Catering** — Full-service Italian catering for 20–200 guests\n• **Custom Menus** — Chef Bellini personally designs menus for events\n\nFor a consultation, call us at ${FOOTER.phone} or I can help you book a table to discuss in person.`,
      chips: ["Book a Table", "View Our Menu"],
    },
  },
  {
    keywords: ["wine", "drink", "cocktail", "bar", "beverage", "prosecco", "champagne"],
    response: {
      text: "Our sommelier curates an award-winning wine list featuring over 120 selections, with a focus on Italian varietals — from Tuscan Brunello to crisp Sicilian whites.\n\nWe also serve craft cocktails and our signature Negroni is a guest favorite. 🍸",
      chips: ["View Our Menu", "Book a Table"],
    },
  },
  {
    keywords: ["chef", "bellini", "marco", "about", "story", "history", "who"],
    response: {
      text: "Chef Marco Bellini founded Ember Kitchen in 1994, bringing the flavors of his Tuscan homeland to the heart of New York.\n\nWith over 30 years of culinary experience, he sources local seasonal produce and imported Italian delicacies to craft dishes that tell a story of tradition and passion. 👨‍🍳",
      chips: ["View Our Menu", "Book a Table"],
    },
  },
  {
    keywords: ["price", "cost", "expensive", "cheap", "budget", "afford"],
    response: {
      text: `Our mains range from $28–$42, and desserts from $14–$18. We also offer:\n\n• **Lunch Prix Fixe** — 3 courses for $35 (Mon–Fri)\n• **Chef's Tasting Menu** — 7 courses at $95/person\n• **Happy Hour** — Select wines & appetizers at 30% off (5–6pm daily)\n\nWorth every penny, if I do say so myself! 😄`,
      chips: ["View Our Menu", "Book a Table"],
    },
  },
  {
    keywords: ["thank", "thanks", "bye", "goodbye", "great", "awesome", "perfect"],
    response: {
      text: "You're very welcome! We look forward to welcoming you at Ember Kitchen. Buon appetito! 🇮🇹✨",
      chips: ["Book a Table", "View Our Menu"],
    },
  },
  {
    keywords: ["hello", "hi", "hey", "good morning", "good evening", "sup", "yo"],
    response: {
      text: "Buona sera! 🌟 Welcome to Ember Kitchen. How can I make your evening special?",
      chips: ["View Our Menu", "Book a Table", "Hours & Location", "Catering Info"],
    },
  },
  {
    keywords: ["vegan", "vegetarian", "gluten", "allergy", "dietary", "celiac", "lactose"],
    response: {
      text: "Absolutely — we take dietary needs seriously! Our kitchen accommodates:\n\n• **Vegetarian** — Multiple options on every course\n• **Vegan** — Our chef will craft a bespoke tasting for you\n• **Gluten-free** — All pasta available in GF varieties\n• **Allergies** — Please inform your server; Chef Bellini personally reviews all allergy requests\n\nYour comfort and safety come first. 💚",
      chips: ["View Our Menu", "Book a Table"],
    },
  },
];

/**
 * Finds the best matching response for a user message.
 * Returns the first match based on keyword inclusion, or the fallback.
 */
export function findResponse(message: string): ChatResponse {
  const lower = message.toLowerCase();

  for (const entry of CHAT_RESPONSES) {
    if (entry.keywords.some((kw) => lower.includes(kw))) {
      return entry.response;
    }
  }

  return CHAT_FALLBACK;
}
