// Fire-and-forget pageview beacon. Must never throw or block the game —
// swap PILE_ANALYTICS_HOST for the real self-hosted instance once it exists.
(function () {
  var PILE_ANALYTICS_HOST = "https://analytics.example.invalid";

  try {
    fetch(PILE_ANALYTICS_HOST + "/api/event", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "pageview",
        url: location.pathname,
        referrer: document.referrer || null,
      }),
      keepalive: true,
    }).catch(function () {
      // Analytics host down or unreachable — the game must work anyway.
    });
  } catch (e) {
    // Never let analytics break the page.
  }
})();
