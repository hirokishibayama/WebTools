"use client";

import Script from "next/script";

/**
 * Google tag for Everyday Japan (its own GA4 property, separate from Benri Toolbox).
 * NEXT_PUBLIC_GOOGLE_TAG_ID (or the older NEXT_PUBLIC_GA_MEASUREMENT_ID) overrides the default.
 * - GTM-/GT- container IDs load gtm.js, as in the snippet Google Analytics gives for this property.
 * - G- measurement IDs load gtag.js and send a config call.
 */
const DEFAULT_GOOGLE_TAG_ID = "G-ST4SQZGPN4";

const TAG_ID =
  process.env.NEXT_PUBLIC_GOOGLE_TAG_ID?.trim() ||
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() ||
  DEFAULT_GOOGLE_TAG_ID;

export function Analytics() {
  if (!TAG_ID || process.env.NODE_ENV === "development") return null;

  const isMeasurementId = TAG_ID.startsWith("G-");
  const src = isMeasurementId
    ? `https://www.googletagmanager.com/gtag/js?id=${TAG_ID}`
    : `https://www.googletagmanager.com/gtm.js?id=${TAG_ID}`;

  return (
    <>
      <Script src={src} strategy="afterInteractive" />
      <Script id="google-tag-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          ${isMeasurementId ? `gtag('config', '${TAG_ID}', { anonymize_ip: true });` : ""}
        `}
      </Script>
    </>
  );
}
