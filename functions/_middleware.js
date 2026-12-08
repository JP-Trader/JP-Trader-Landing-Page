// Send anyone who reaches the site through its *.pages.dev address to jptrader.in.
// The pages.dev hostname is not behind the jptrader.in zone, so it skips the WAF rules,
// rate limits and security headers; the redirect makes every visitor go through them.
const CANONICAL = "jptrader.in";

export const onRequest = async ({ request, next }) => {
  const url = new URL(request.url);
  if (url.hostname.endsWith(".pages.dev")) {
    url.hostname = CANONICAL;
    url.port = "";
    url.protocol = "https:";
    return Response.redirect(url.toString(), 301);
  }
  return next();
};
