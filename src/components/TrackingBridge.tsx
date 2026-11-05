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
    var action = element.getAttribute("data-track-event") || "interaction";
    var props = {
      event: action,
      locale: element.getAttribute("data-track-locale") || undefined,
      cta_placement: element.getAttribute("data-track-source") || undefined,
      intent: element.getAttribute("data-track-intent") || undefined
    };
    window.dataLayer.push(props);
    var consented = false;
    try {consented = localStorage.getItem("mavvix-analytics-consent-v1") === "accepted";} catch(e) {}
    if (consented && typeof window.gtag === "function") {
      window.gtag("event", action, {locale:props.locale,cta_placement:props.cta_placement,intent:props.intent});
    }
  }, true);
})();
`;

export function TrackingBridge() {
  return <script id="mavvix-tracking-bridge" dangerouslySetInnerHTML={{ __html: trackingBridgeScript }} />;
}
