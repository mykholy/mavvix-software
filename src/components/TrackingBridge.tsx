const trackingBridgeScript = `
(function () {
  if (window.__mavvixTrackingBridge) return;
  window.__mavvixTrackingBridge = true;

  document.addEventListener("click", function (event) {
    var target = event.target;
    if (!target || !target.closest) return;

    var element = target.closest("[data-track-event]");
    if (!element) return;

    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: element.getAttribute("data-track-event") || "interaction",
      locale: element.getAttribute("data-track-locale") || undefined,
      source: element.getAttribute("data-track-source") || undefined,
      intent: element.getAttribute("data-track-intent") || undefined
    });
  }, true);
})();
`;

export function TrackingBridge() {
  return <script id="mavvix-tracking-bridge" dangerouslySetInnerHTML={{ __html: trackingBridgeScript }} />;
}
