import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { SITE_NAME_EN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${SITE_NAME_EN} handles cookies, analytics, advertising and AI requests.`,
  alternates: {
    canonical: "/en/privacy",
    languages: { ja: "/privacy", en: "/en/privacy" },
  },
};

export default function EnglishPrivacyPage() {
  return (
    <Container className="space-y-6 py-10 text-sm leading-relaxed text-[var(--color-text)]">
      <h1 className="text-2xl font-bold">Privacy Policy</h1>
      <p className="text-[var(--color-muted)]">Last updated: December 15, 2026</p>

      <section className="space-y-2">
        <h2 className="text-lg font-semibold">About this site</h2>
        <p>
          {SITE_NAME_EN} ({SITE_URL}) offers free online tools. Most tools run entirely in your
          browser, so the text and files you use with them are not sent to us. This page explains
          what information is collected and how it is used. The Japanese version of this policy
          applies to the Japanese pages.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-semibold">Information we collect</h2>
        <ul className="list-disc space-y-1 pl-5">
          <li>Usage statistics, such as pages viewed and when a tool is started or finished</li>
          <li>Cookies and device information needed to show ads (for example, Google AdSense)</li>
          <li>
            Text you submit to the AI translator and proofreader, which is sent to an AI provider
            only to create the result and is not stored on this site
          </li>
        </ul>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-semibold">Advertising</h2>
        <p>
          This site may show ads served by Google AdSense and other third-party vendors. These
          vendors, including Google, use cookies to serve ads based on your previous visits to this
          site or other websites. Google&apos;s use of advertising cookies enables it and its
          partners to serve ads to you based on your visits to this and other sites on the
          internet.
        </p>
        <p>
          You can opt out of personalized advertising in{" "}
          <a href="https://adssettings.google.com/" rel="noopener noreferrer" className="text-[var(--color-accent)] underline">
            Google Ads Settings
          </a>
          , or opt out of some third-party vendors&apos; cookies at{" "}
          <a href="https://www.aboutads.info/choices/" rel="noopener noreferrer" className="text-[var(--color-accent)] underline">
            aboutads.info
          </a>
          . See also{" "}
          <a
            href="https://policies.google.com/technologies/partner-sites"
            rel="noopener noreferrer"
            className="text-[var(--color-accent)] underline"
          >
            how Google uses information from sites that use its services
          </a>
          .
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-semibold">Analytics</h2>
        <p>
          We use Google Analytics to understand how the site is used. It relies on cookies and
          reports aggregated statistics that do not identify you. You can block cookies in your
          browser settings.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-semibold">Changes</h2>
        <p>We may update this policy from time to time. The latest version is always on this page.</p>
      </section>
    </Container>
  );
}
