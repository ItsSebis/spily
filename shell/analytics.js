// Fire-and-forget pageview beacon for self-hosted Umami (cookieless, so no
// consent banner). Must never throw or block the game.
//
// The try + .catch() wrapper is not defensive habit — it is what keeps a Tier 0
// game from depending on a service that can be down (.claude/rules/games.md).
// Do not remove it, and do not await this.
(function () {
  var PILE_ANALYTICS_HOST = "https://analytics.sebis.net";

  // From Umami: Settings -> Websites -> the website's ID.
  // Empty means the beacon does nothing at all, which is the correct inert
  // state — better to count nothing than to fire a request at a
  // half-configured endpoint on every single pageview.
  var PILE_ANALYTICS_WEBSITE_ID = "";

  if (!PILE_ANALYTICS_WEBSITE_ID) return;

  try {
    fetch(PILE_ANALYTICS_HOST + "/api/send", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: "event",
        payload: {
          website: PILE_ANALYTICS_WEBSITE_ID,
          hostname: location.hostname,
          url: location.pathname,
          referrer: document.referrer || "",
          title: document.title,
          language: navigator.language,
          screen: screen.width + "x" + screen.height,
        },
      }),
      keepalive: true,
    }).catch(function () {
      // Analytics host down or unreachable — the game must work anyway.
    });
  } catch (e) {
    // Never let analytics break the page.
  }
})();
