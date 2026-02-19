export const NAV_LINKS = [
  { label: "Menu", href: "#menu" },
  { label: "Story", href: "#story" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
] as const;

export const HERO = {
  badge: "Est. 1994",
  headline: "Where Every Meal Becomes a Memory",
  subtext: "Classic Italian cuisine crafted with passion and served with heart. Experience the timeless flavors of our kitchen.",
  cta: "Reserve Your Table",
  image:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDwqlCSkYrZ3-hClJ82zEsAOXTLpbjvlNKfT7gzabgNo81hYKrATXXrdzNK9-crrdv8fge47Xxk4nLBmutwXcu8Ii0wBzutxlouJg2KFSRCPyZUEx92rNwVqhUk1IpX6evIEDcWxuRjHgP0Of7srGghtjzwzovMS0PAW3p_LRQxIIiQfkXRPHT1lHnsQvrYEyw9wrFDCc6K2UatLAAp7Z0LI9cqOGMGL982SfU33b0ZFISnGq1P3we-DmufQl7irNTDJBdRQNTxKk6D",
  imageAlt: "Atmospheric candlelit Italian restaurant interior with warm lighting",
} as const;

export const STORY = {
  label: "Welcome to Ember Kitchen",
  headline: "A Tradition of Flavor & Italian Hospitality",
  body: [
    "Our journey began in the sun-drenched hills of Tuscany, where our founder, Chef Marco Bellini, learned that the secret to a perfect meal isn't just the ingredients—it's the soul behind them.",
    "At Ember Kitchen, we bring those ancestral recipes to life using locally sourced seasonal produce and imported Italian delicacies. Each plate is a narrative of history, passion, and the simple joy of gathering around a table.",
  ],
  chefName: "Marco Bellini",
  chefTitle: "Executive Chef & Founder",
  chefSignature: "M. Bellini",
  image:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuB7FR9pqnV7XMRr63eF2I13VvCK64kpjaDh3cTxUxoofCzgmxoJg59lUKfxem0r_NArli3oJDYeVdGd_JJR23exIgV86aZfxj9V7T3jKz0Py0vFRlTMtfeyvCPhRbxwCbjXT5m7tgpNSYUHQ73lBhMLHmTJHJsw47Ym1MdwqhsJEjPRPYDmEEE6OlXX5PQ5PR1zfCYOlnKHh7GorWRJW66s_aQlG9umBPm-LrA5rWrRgyA5srsw97ytuIjBKRN-Bo3FMPVDNrkRMyYs",
  imageAlt: "Professional chef plating a gourmet Italian dish meticulously",
} as const;

export interface DishItem {
  readonly name: string;
  readonly description: string;
  readonly price: string;
  readonly image: string;
  readonly imageAlt: string;
}

export const SIGNATURE_DISHES: readonly DishItem[] = [
  {
    name: "Osso Buco Alla Milanese",
    description: "Slow-braised veal shanks with gremolata and saffron risotto",
    price: "$42",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAV0HxNuK7TGuHHaGyIvPOhMwNytXX4CITUP6MZ46UsZ9uTaxHDgrPDXnzbKrcVIZtTNYbJ_uM_zma-rXX2U6v2TlgPzJrLErZ7vlvODdptD4HP50KFTewpGe6YpkSG6yOJXVNzqrzxfMbaNkP2uY9gJg16PE59TLoRcRfH3AT6vTHialwiD4BIvYhVANde64cptXP046fWfQcgZgvEsfemx8KmGX3ujf9Zjc5f4HzQ91x-hiPW-KwG9D82bB7UNF7GAXeVTtGowli4",
    imageAlt: "Slow-braised veal shanks served with saffron risotto and gremolata",
  },
  {
    name: "Wild Boar Pappardelle",
    description: "Hand-cut ribbon pasta with 12-hour slow-cooked wild boar ragu",
    price: "$34",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDhya0hVgN3azaamsBwCvS6eTOKYDCVjYvEJXuQLmZ8xqJnDhQ9nzDwS2cDJop0-2UW-Lv1qEmMZgW36-Mwo-ggv3EOkEkn28-kuyz6LqTVWpCF3YHcv8ZL3uZ1bFXpMlVGD2U7wA6vIeUKs219h1rbXbda7VxtmZYBRME8fMvxfaHdzYung6wsbzISlpjf2-5gtuI_-7uvqyiEsQfdkt4m5b4IwSgXGRFhTla3C9QyAy49EJRZOU4L6XysO8DDH5SRyimObCN6EZK_",
    imageAlt: "Hand-cut ribbon pasta with a rich wild boar ragu and parmesan",
  },
  {
    name: "Classic Ember Tiramisu",
    description: "Espresso-soaked ladyfingers with whipped mascarpone cream",
    price: "$16",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAu3WhVi_ovioRk_keJeOKpk5E0By-Bq57_W3nC5HRRMBnMuTdKq52eCWQlTle73oArCA0thThrA4ccKHTVETgOZGY-pB5tNckrLGWinAVp9S-Ri5PYamRFGv4Z8D2XHJnjCOdzX4Fe7KHs-rmtL62NdV0-mrEpn7w6OZigKKHeF0P9EhPzO0pa9dFObGVVc3vmEIqVOwsaKzcCwsYTA8wAsY9e-Nl0z3rVDS-tVilk3PJLWFiODoCyhWjF529b6gAz22KUbsJW-lsF",
    imageAlt: "Elegant classic tiramisu dusted with fine cocoa powder",
  },
] as const;

export const CHEF_QUOTE = {
  text: '"In my kitchen, we don\'t just cook food. We craft experiences that transport you to the heart of Italy. Every ingredient is chosen for its story, every dish for its soul."',
  attribution: "Chef Marco Bellini",
  image:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuD6iGQ1xdWyIq5oAHgLWHGAiuctQMU8pHWu-vj0pQq9KudfMgZKa2qs9uB0nCd3nkFpNL9DfviJ8bhOqJJhJ3KO3c3NShbeBy5OveMYhk-xpF8_aAQ_gbU1UoLTWwwgMtzZ10BeyTqfLy6DZVpGkAB-rSTk2QvouQm2afjvqNxY8lof-mN_ZIr8_S5A6bF0mXNfExDEQefVwSMlNnF17-cBemiiR5nS-K4rqEQmeIr0AQM42iUtnX-xKAzW2DWzyyVXpzOuc26U8SEX",
  imageAlt: "Portrait of a smiling professional chef in whites",
} as const;

export const RESERVATION = {
  headline: "Your Table Awaits",
  subtext: "Join us for an evening of exceptional flavors and warm hospitality. Limited nightly reservations available.",
  cta: "Book a Table",
  maxPartySize: 8,
  timeSlots: [
    "5:00 PM",
    "5:30 PM",
    "6:00 PM",
    "6:30 PM",
    "7:00 PM",
    "7:30 PM",
    "8:00 PM",
    "8:30 PM",
    "9:00 PM",
    "9:30 PM",
    "10:00 PM",
  ],
  image:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDZ6GgAjepu1mPuWTdkrC6dHlwt__lgLYt7kWhIRCwt5XuahKwSI5MfaoxiZLNJ7EODOaYhb8cD98ZBdfp9oe44eVu8G622u61mFuJSGp6sG2SpaYKPY_DY4ZZsq5Rmuvv0a5wkwpQap_rKm7HmxA0CMqLekByJl5vdjFD1eR8WTii_Fajmw8dYhYdymukkAa8RfFkyDKz5dU_gBnNDuP9VZs4IbCNW8WSxUhBVMsc8kHr4XkGum1d7elnr35_VA9Ubkd_Rr6Jpefxm",
  imageAlt: "Cozy dimly lit restaurant table set for dinner with wine glasses",
} as const;

export const FOOTER = {
  tagline: "Experience the art of authentic Italian dining. A tradition of flavor, served daily in the heart of the city.",
  quickLinks: [
    { label: "Private Events", href: "#" },
    { label: "Gift Cards", href: "#" },
    { label: "Our Menu", href: "#menu" },
    { label: "Careers", href: "#" },
  ],
  location: {
    street: "123 Culinary Way,",
    city: "Gourmet District, NY 10012",
  },
  phone: "+1 (212) 555-0198",
  hours: [
    { days: "Mon - Thu", time: "5:00pm - 10:00pm" },
    { days: "Fri - Sat", time: "5:00pm - 11:30pm" },
    { days: "Sunday", time: "4:00pm - 9:30pm" },
  ],
} as const;

export const GALLERY = [
  {
    src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80",
    alt: "Gourmet dish with microgreens and artistic plating",
    aspect: "aspect-[3/4]",
  },
  {
    src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&q=80",
    alt: "Warm restaurant interior with pendant lighting and brick walls",
    aspect: "aspect-[4/3]",
  },
  {
    src: "https://images.unsplash.com/photo-1551218808-94e220e084d2?w=600&q=80",
    alt: "Chef carefully plating a gourmet dish",
    aspect: "aspect-[3/4]",
  },
  {
    src: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=600&q=80",
    alt: "Red wine glasses in warm candlelight",
    aspect: "aspect-[4/5]",
  },
  {
    src: "https://images.unsplash.com/photo-1481931098730-318b6f776db0?w=600&q=80",
    alt: "Fresh Italian ingredients — tomatoes, basil, and olive oil",
    aspect: "aspect-[4/3]",
  },
  {
    src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600&q=80",
    alt: "Intimate candlelit table setting for two",
    aspect: "aspect-[3/4]",
  },
  {
    src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80",
    alt: "Beautifully arranged Italian antipasti platter",
    aspect: "aspect-[4/3]",
  },
  {
    src: "https://images.unsplash.com/photo-1579027989536-b7b1f875659b?w=600&q=80",
    alt: "Elegant dessert with chocolate and gold leaf",
    aspect: "aspect-[3/4]",
  },
] as const;

export const TESTIMONIALS = [
  {
    text: "From the moment I walked in, everything felt perfect — the aroma, the presentation, and the taste.",
    author: "Jihan Kazi",
    role: "Arts & Travel Blogger",
    stars: 5,
  },
  {
    text: "We've hosted three corporate dinners here. Every single time, our guests are blown away by the attention to detail.",
    author: "David Okonkwo",
    role: "Managing Director, Apex Capital",
    stars: 5,
  },
  {
    text: "The Wild Boar Pappardelle alone is worth the trip. This is authentic Italian cooking at its absolute finest.",
    author: "Elena Rossi",
    role: "Food Critic, The Daily Fork",
    stars: 5,
  },
] as const;
