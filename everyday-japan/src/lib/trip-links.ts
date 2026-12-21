/**
 * Hand-picked booking links shown under articles where a visitor would
 * plausibly want them. Links point at the brand's own pages; Travelpayouts
 * Drive (when its link switching is on) turns them into tracked links.
 */
export type TripLink = {
  brand: "Klook" | "GetYourGuide";
  title: string;
  href: string;
  note: string;
};

const SUICA: TripLink = {
  brand: "Klook",
  title: "Suica IC card (Klook)",
  href: "https://www.klook.com/activity/16917-suica-ic-card-tokyo/",
  note: "Order a Suica before you land and pick it up at the airport.",
};

const JR_PASS: TripLink = {
  brand: "Klook",
  title: "Japan Rail Pass (Klook)",
  href: "https://www.klook.com/activity/1420-7-day-whole-japan-rail-pass-jr-pass/",
  note: "Worth comparing if you plan several long JR trips, such as Tokyo to Kyoto and back.",
};

const HAKONE_ONSEN: TripLink = {
  brand: "GetYourGuide",
  title: "Hakone hot spring tours (GetYourGuide)",
  href: "https://www.getyourguide.com/hakone-onsen-l225587/",
  note: "Day trips and tickets for onsen in Hakone, an easy trip from Tokyo.",
};

const TOKYO_FOOD_TOURS: TripLink = {
  brand: "GetYourGuide",
  title: "Tokyo local food tours (GetYourGuide)",
  href: "https://www.getyourguide.com/tokyo-l193/local-food-tours-tc532/",
  note: "Small-group tours that walk you through markets, food halls, and izakaya.",
};

const TRIP_LINKS: Record<string, TripLink[]> = {
  "why-japanese-people-use-ic-cards-everywhere": [SUICA],
  "why-japanese-trains-have-so-many-different-lines": [JR_PASS, SUICA],
  "why-japanese-onsen-and-sento-have-so-many-rules": [HAKONE_ONSEN],
  "why-japanese-department-stores-have-depachika": [TOKYO_FOOD_TOURS],
  "why-japanese-supermarkets-have-so-many-prepared-foods": [TOKYO_FOOD_TOURS],
};

export function getTripLinks(slug: string): TripLink[] {
  return TRIP_LINKS[slug] ?? [];
}
