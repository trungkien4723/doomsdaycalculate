// Redirect the default pages.dev host to the canonical custom domain.
const PROD_HOST = "doomsdaycalculate.pages.dev";
const CANONICAL_ORIGIN = "https://doomsdaycalculate.ntrungkien4723.dpdns.org";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === PROD_HOST) {
      const status = request.method === "GET" || request.method === "HEAD" ? 301 : 308;
      return Response.redirect(CANONICAL_ORIGIN + url.pathname + url.search, status);
    }
    return env.ASSETS.fetch(request);
  },
};
