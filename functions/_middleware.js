const CANONICAL_ORIGIN = 'https://alumnivouch.org';

export async function onRequest(context) {
  const url = new URL(context.request.url);
  const host = url.hostname.toLowerCase();

  // 0. Canonical primary host & Pages preview hosts
  if (
    host === 'alumnivouch.org' ||
    host === 'weiai-career.pages.dev' ||
    host.endsWith('.weiai-career.pages.dev')
  ) {
    return context.next();
  }

  // 1. Alumni Foundry legacy shortlinks -> 301 canonical alumnifoundry.org
  if (
    host === 'found.vi.fyi' ||
    host === 'f.vi.fyi' ||
    host === 'round.vi.fyi' ||
    host === 'vc.vi.fyi' ||
    host === 'vifound.vi.fyi'
  ) {
    const targetUrl = new URL(url.pathname + url.search, 'https://alumnifoundry.org');
    return Response.redirect(targetUrl.toString(), 301);
  }

  // 2. Referrer / Voucher shortlinks
  if (
    host === 'v.vi.fyi' ||
    host === 'vouch.vi.fyi' ||
    host === 'r.vi.fyi' ||
    host === 'refer.vi.fyi' ||
    host === 'refer.weiai.ai'
  ) {
    const search = new URLSearchParams(url.search);
    if (!search.has('role')) {
      search.set('role', 'referrer');
    }
    const targetUrl = new URL(`${url.pathname}?${search.toString()}`, CANONICAL_ORIGIN);
    return Response.redirect(targetUrl.toString(), 302);
  }

  // 3. Seeker shortlinks
  if (host === 'c.vi.fyi' || host === 'career.vi.fyi') {
    const search = new URLSearchParams(url.search);
    if (!search.has('role')) {
      search.set('role', 'seeker');
    }
    const targetUrl = new URL(`${url.pathname}?${search.toString()}`, CANONICAL_ORIGIN);
    return Response.redirect(targetUrl.toString(), 302);
  }

  // 4. All other alias & legacy domains -> 301 canonical alumnivouch.org
  // Covers: www.alumnivouch.org, alumnivouch.com (+www), xiaoyoujian.org (+www),
  // xiaoyoujian.com (+www), career.weiai.ai, vivouch.weiai.ai, vivouch.vi.fyi,
  // career.zjuaanc.org, and any other *.vi.fyi short domains.
  const targetUrl = new URL(url.pathname + url.search, CANONICAL_ORIGIN);
  return Response.redirect(targetUrl.toString(), 301);
}
