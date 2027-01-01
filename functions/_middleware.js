// Send anyone who reaches the site through its *.pages.dev address to porvaxen.com.
// The pages.dev hostname is not behind the porvaxen.com zone, so it skips the WAF rules,
// rate limits and security headers; the redirect makes every visitor go through them.
const CANONICAL = "porvaxen.com";

// Content-Security-Policy for HTML pages: the browser runs only this site's own scripts, Cloudflare Web
// Analytics, and scripts carrying this response's nonce. Cloudflare's edge puts that nonce on the inline
// bot-detection script it injects, which changes on every request and so cannot be allowed by hash.
// The site's own pages have no inline scripts. Forms post only to Web3Forms.
function csp(nonce) {
  return [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}' https://static.cloudflareinsights.com`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:",
    "font-src 'self'",
    "connect-src 'self' https://api.web3forms.com https://cloudflareinsights.com",
    "form-action 'self' https://api.web3forms.com",
    "frame-src 'none'",
    "object-src 'none'",
    "base-uri 'self'",
    "frame-ancestors 'self'",
    "upgrade-insecure-requests",
  ].join("; ");
}

export const onRequest = async ({ request, next }) => {
  const url = new URL(request.url);
  if (url.hostname === "jptrader.in" || url.hostname === "www.jptrader.in") {
    return Response.redirect(`https://${CANONICAL}/`, 301);
  }
  if (url.hostname.endsWith(".pages.dev")) {
    url.hostname = CANONICAL;
    url.port = "";
    url.protocol = "https:";
    return Response.redirect(url.toString(), 301);
  }
  const res = await next();
  if (!(res.headers.get("content-type") || "").includes("text/html")) return res;
  const nonce = btoa(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(16))));
  const out = new Response(res.body, res);
  out.headers.set("content-security-policy", csp(nonce));
  return out;
};
