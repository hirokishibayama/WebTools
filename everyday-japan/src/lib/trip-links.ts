/**
 * Hand-picked booking links shown under articles where a visitor would
 * plausibly want them. Klook/GetYourGuide links point at the brand's own pages and
 * Travelpayouts Drive switches them to tracked links; KKday/Pelago links are
 * impact.com tracking links with a ?u= deep link.
 */
export type TripLink = {
  brand: "Klook" | "GetYourGuide" | "KKday" | "Pelago";
  title: string;
  cta: string;
  href: string;
  note: string;
};

const SUICA: TripLink = {
  brand: "Klook",
  title: "Suica IC card",
  cta: "See it on Klook",
  href: "https://www.klook.com/activity/16917-suica-ic-card-tokyo/",
  note: "Order a Suica before you land and pick it up at the airport.",
};

const JR_PASS: TripLink = {
  brand: "Klook",
  title: "Japan Rail Pass",
  cta: "Check prices on Klook",
  href: "https://www.klook.com/activity/1420-7-day-whole-japan-rail-pass-jr-pass/",
  note: "Worth comparing if you plan several long JR trips, such as Tokyo to Kyoto and back.",
};

const HAKONE_ONSEN: TripLink = {
  brand: "GetYourGuide",
  title: "Hakone hot spring tours",
  cta: "Browse tours on GetYourGuide",
  href: "https://www.getyourguide.com/hakone-onsen-l225587/",
  note: "Day trips and tickets for onsen in Hakone, an easy trip from Tokyo.",
};

const TOKYO_FOOD_TOURS: TripLink = {
  brand: "GetYourGuide",
  title: "Tokyo local food tours",
  cta: "Browse tours on GetYourGuide",
  href: "https://www.getyourguide.com/tokyo-l193/local-food-tours-tc532/",
  note: "Small-group tours that walk you through markets, food halls, and izakaya.",
};

const TOKYO_SUBWAY_TICKET: TripLink = {
  brand: "KKday",
  title: "Tokyo Subway Ticket",
  cta: "See it on KKday",
  href: "https://kkdayjp.pxf.io/3kndQX?u=https%3A%2F%2Fwww.kkday.com%2Fen-us%2Fproduct%2F5989-24-48-72-hr-tokyo-subway-ticket-japan",
  note: "Unlimited rides on both Tokyo Metro and Toei lines for 24, 48, or 72 hours. JR lines are not included.",
};

const PELAGO_TOKYO_FOOD: TripLink = {
  brand: "Pelago",
  title: "More Tokyo food tours",
  cta: "Browse on Pelago",
  href: "https://pelago.pxf.io/rEZ2mQ?u=https%3A%2F%2Fwww.pelago.com%2Fen-US%2Ftokyo-things-to-do-l21799%2Fsc-food-drink-tours-sc121%2F",
  note: "Another set of guided tasting tours, from Pelago by Singapore Airlines.",
};

const TRIP_LINKS: Record<string, TripLink[]> = {
  "why-japanese-people-use-ic-cards-everywhere": [SUICA],
  "why-japanese-trains-have-so-many-different-lines": [TOKYO_SUBWAY_TICKET, JR_PASS, SUICA],
  "why-japanese-onsen-and-sento-have-so-many-rules": [HAKONE_ONSEN],
  "why-japanese-department-stores-have-depachika": [TOKYO_FOOD_TOURS, PELAGO_TOKYO_FOOD],
  "why-japanese-supermarkets-have-so-many-prepared-foods": [TOKYO_FOOD_TOURS, PELAGO_TOKYO_FOOD],
};

const AFFILIATE_HOSTS = ["klook.com", "getyourguide.com", "kkdayjp.pxf.io", "pelago.pxf.io"];

/** True for links to brands we earn a commission from, so they get rel="sponsored". */
export function isAffiliateHref(href: string | undefined): boolean {
  if (!href?.startsWith("https://")) return false;
  try {
    const host = new URL(href).hostname;
    return AFFILIATE_HOSTS.some((h) => host === h || host.endsWith(`.${h}`));
  } catch {
    return false;
  }
}

export function getTripLinks(slug: string): TripLink[] {
  return TRIP_LINKS[slug] ?? [];
}
