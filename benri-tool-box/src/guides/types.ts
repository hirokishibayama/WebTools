export type GuideBlock =
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "table"; head: string[]; rows: string[][] };

export type GuideSection = {
  heading: string;
  blocks: GuideBlock[];
};

export type Guide = {
  slug: string;
  /** Slug of the tool this guide explains. */
  toolSlug: string;
  title: string;
  description: string;
  publishedAt: string;
  lead: string;
  sections: GuideSection[];
};
