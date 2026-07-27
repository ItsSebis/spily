// Every game deploys as its own independent Worker, but in production is
// reached via a path under the shared domain (e.g. sebis.net/games/terms/*)
// rather than at the Worker's own root. Static assets match the request
// pathname 1:1 against files in assets.directory, so the path prefix has to
// be stripped before handing the request to the assets binding. GAME_PREFIX
// is unset in local dev, so this is a no-op there — "/" still maps straight
// to index.html.
export default {
  async fetch(request, env) {
    const prefix = env.GAME_PREFIX || "";
    if (!prefix) return env.ASSETS.fetch(request);

    const url = new URL(request.url);

    // "/games/slug" has to redirect to "/games/slug/". The game references its
    // own assets relatively ("./terms.css"), and a browser resolves those
    // against "/games/" when the trailing slash is missing — so serving the
    // page directly here would return unstyled HTML with no scripts.
    if (url.pathname === prefix) {
      url.pathname = prefix + "/";
      return Response.redirect(url.toString(), 301);
    }

    if (url.pathname.startsWith(prefix)) {
      url.pathname = url.pathname.slice(prefix.length) || "/";
    }
    return env.ASSETS.fetch(new Request(url, request));
  },
};
