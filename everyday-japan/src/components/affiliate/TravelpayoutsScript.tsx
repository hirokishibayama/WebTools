import Script from "next/script";

/**
 * Travelpayouts site script (Emerald), as given in the Travelpayouts dashboard.
 * It verifies site ownership and can add affiliate tooltips and
 * recommendation blocks to articles.
 */
export function TravelpayoutsScript() {
  return (
    <Script
      id="travelpayouts-emerald"
      src="https://emrldtp.com/NjIxNDY1.js?t=621465"
      strategy="afterInteractive"
      data-cmp-ab="2"
    />
  );
}
