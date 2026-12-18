// Cloudflare Worker for the BCA Study Assignment site.
// It serves the built static files only. There is no AI API or server secret.

export default {
  async fetch(request, env) {
    return env.ASSETS.fetch(request);
  },
};
