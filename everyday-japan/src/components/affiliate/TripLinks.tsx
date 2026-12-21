import Link from "next/link";
import type { TripLink } from "@/lib/trip-links";

export function TripLinks({ links }: { links: TripLink[] }) {
  if (links.length === 0) return null;

  return (
    <section className="sister-links trip-links" aria-labelledby="trip-links-heading">
      <h2 id="trip-links-heading">If you&apos;re planning a visit</h2>
      <ul>
        {links.map((link) => (
          <li key={link.href}>
            <a href={link.href} target="_blank" rel="sponsored noopener noreferrer">
              {link.title}
            </a>
            <span> — {link.note}</span>
          </li>
        ))}
      </ul>
      <p className="trip-links-disclosure">
        These are affiliate links: if you book through them, Everyday Japan may earn a small
        commission at no extra cost to you. <Link href="/privacy#affiliate-links">Learn more</Link>.
      </p>
    </section>
  );
}
