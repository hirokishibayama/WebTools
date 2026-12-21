import Link from "next/link";
import type { TripLink } from "@/lib/trip-links";

export function TripLinks({ links }: { links: TripLink[] }) {
  if (links.length === 0) return null;

  return (
    <section className="trip-card" aria-labelledby="trip-card-heading">
      <p className="trip-card-kicker">Planning a trip to Japan?</p>
      <h2 id="trip-card-heading">Book it before you go</h2>
      <ul>
        {links.map((link) => (
          <li key={link.href} className="trip-card-item">
            <div>
              <p className="trip-card-title">{link.title}</p>
              <p className="trip-card-note">{link.note}</p>
            </div>
            <a
              className="trip-card-button"
              href={link.href}
              target="_blank"
              rel="sponsored noopener noreferrer"
            >
              {link.cta} →
            </a>
          </li>
        ))}
      </ul>
      <p className="trip-card-disclosure">
        Affiliate links: if you book through them, Everyday Japan may earn a small commission at
        no extra cost to you. <Link href="/privacy#affiliate-links">Learn more</Link>.
      </p>
    </section>
  );
}
