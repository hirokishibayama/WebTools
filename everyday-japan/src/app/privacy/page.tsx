import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Everyday Japan handles cookies, analytics, and advertising.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <header className="site-header">
        <Link href="/" className="site-logo">
          Everyday Japan
        </Link>
        <span>Ordinary life, explained.</span>
      </header>

      <main>
        <article className="article-shell">
          <div className="article-kicker">About this site</div>
          <div className="article-content">
            <h1>Privacy Policy</h1>
            <p>
              Everyday Japan is a free website of articles about daily life in Japan. This page
              explains what information is collected when you read it and how it is used.
            </p>

            <h2>Information we collect</h2>
            <p>
              We do not ask you to create an account or submit personal details. Like most
              websites, our hosting provider and the services below may record standard technical
              information such as your IP address, browser type, the pages you visit, and the time
              of your visit.
            </p>

            <h2>Advertising</h2>
            <p>
              This site may show ads served by Google AdSense and other third-party ad vendors.
              These vendors, including Google, use cookies to serve ads based on your previous
              visits to this site or other websites. Google&apos;s use of advertising cookies
              enables it and its partners to serve ads to you based on your visits to this and
              other sites on the internet.
            </p>
            <p>
              You can opt out of personalized advertising by visiting{" "}
              <a href="https://adssettings.google.com/" rel="noopener noreferrer">
                Google Ads Settings
              </a>
              , or opt out of some third-party vendors&apos; use of cookies for personalized
              advertising at{" "}
              <a href="https://www.aboutads.info/choices/" rel="noopener noreferrer">
                aboutads.info
              </a>
              . For more detail, see{" "}
              <a
                href="https://policies.google.com/technologies/partner-sites"
                rel="noopener noreferrer"
              >
                how Google uses information from sites that use its services
              </a>
              .
            </p>

            <h2>Analytics</h2>
            <p>
              We may use privacy-respecting analytics, such as Google Analytics, to understand
              which articles are read. These tools use cookies or similar technologies and report
              aggregated statistics. You can block cookies in your browser settings.
            </p>

            <h2 id="affiliate-links">Affiliate links</h2>
            <p>
              Some articles include links to travel booking sites such as Klook, GetYourGuide, KKday,
              and Pelago. These are affiliate links, provided through Travelpayouts and impact.com: if you book through them,
              Everyday Japan may earn a small commission at no extra cost to you. To track this, a
              Travelpayouts script runs on our pages, links may pass through a tracking address, and the booking sites may set cookies. We only
              add these links where they fit the article.
            </p>

            <h2>Links to other sites</h2>
            <p>
              Articles may link to other websites, including our sister site of free utility tools.
              Those sites have their own privacy practices.
            </p>

            <h2>Changes</h2>
            <p>
              We may update this policy from time to time. The latest version is always on this
              page.
            </p>
            <p>Last updated: December 21, 2026</p>
          </div>
          <footer className="article-footer">
            <Link href="/">← Back to Everyday Japan</Link>
          </footer>
        </article>
      </main>

      <footer className="site-footer">
        <p>© {new Date().getFullYear()} Everyday Japan</p>
      </footer>
    </>
  );
}
