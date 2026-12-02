// Cloudflare Worker API skeleton — not deployed and not production-ready.
// Configure D1 as env.DB, R2 as env.PHOTOS, and provider secrets in Worker settings.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const headers = {
      'content-type': 'application/json; charset=utf-8',
      'access-control-allow-origin': env.ALLOWED_ORIGIN || 'https://YOUR-PAGES-DOMAIN.pages.dev',
      'access-control-allow-methods': 'GET,POST,PATCH,DELETE,OPTIONS',
      'access-control-allow-headers': 'content-type,authorization'
    };
    if (request.method === 'OPTIONS') return new Response(null, { headers });
    if (url.pathname === '/api/health') return Response.json({ ok: true, service: 'vertex-mirrorverse-api', mode: 'starter' }, { headers });
    if (url.pathname === '/api/tryons' && request.method === 'POST') {
      // TODO: authenticate user, verify explicit consent, validate image MIME/size,
      // check brand quota, call provider using server-side secret, meter cost,
      // and schedule deletion of temporary input/output photos.
      return Response.json({ error: 'AI provider is not connected yet.' }, { status: 501, headers });
    }
    return Response.json({ error: 'Route not implemented yet.' }, { status: 404, headers });
  }
};
