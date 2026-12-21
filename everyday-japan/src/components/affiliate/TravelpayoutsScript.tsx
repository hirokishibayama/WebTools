/**
 * Travelpayouts site script (Emerald / Drive), exactly as given in the
 * Travelpayouts dashboard. It is rendered as an inline <script> in the
 * server HTML so Travelpayouts' installation check can find it without
 * running JavaScript. It verifies site ownership and can add affiliate
 * tooltips and recommendation blocks to articles.
 */
const LOADER = `(function () {
  var script = document.createElement("script");
  script.async = 1;
  script.setAttribute("data-cmp-ab","2");
  script.src = 'https://emrldtp.com/NjIxNDY1.js?t=621465';
  document.head.appendChild(script);
})();`;

export function TravelpayoutsScript() {
  return (
    <script
      data-noptimize="1"
      data-cfasync="false"
      data-cmp-ab="2"
      dangerouslySetInnerHTML={{ __html: LOADER }}
    />
  );
}
