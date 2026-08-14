interface Env {
  ASSETS: Fetcher;
}

const SECURITY_HEADERS: Readonly<Record<string, string>> = Object.freeze({
  "Content-Security-Policy": [
    "default-src 'none'",
    "script-src 'self'",
    "style-src 'self'",
    "img-src 'self' data:",
    "font-src 'self'",
    "connect-src 'none'",
    "object-src 'none'",
    "base-uri 'none'",
    "form-action 'none'",
    "frame-ancestors 'none'",
    "manifest-src 'self'",
    "upgrade-insecure-requests"
  ].join("; "),
  "Cross-Origin-Opener-Policy": "same-origin",
  "Cross-Origin-Resource-Policy": "same-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  "Referrer-Policy": "no-referrer",
  "Strict-Transport-Security": "max-age=31536000; includeSubDomains",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "X-Permitted-Cross-Domain-Policies": "none"
});

function withSecurityHeaders(response: Response): Response {
  const headers = new Headers(response.headers);

  for (const [name, value] of Object.entries(SECURITY_HEADERS)) {
    headers.set(name, value);
  }

  headers.set("Cache-Control", "public, max-age=0, must-revalidate");

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers
  });
}

async function getAsset(request: Request, env: Env): Promise<Response> {
  const url = new URL(request.url);

  if (url.pathname === "/") {
    url.pathname = "/index.html";
  }

  const assetResponse = await env.ASSETS.fetch(new Request(url, request));

  if (assetResponse.status !== 404 || url.pathname === "/404.html") {
    return assetResponse;
  }

  const notFoundUrl = new URL("/404.html", url.origin);
  const notFound = await env.ASSETS.fetch(new Request(notFoundUrl, request));

  return new Response(notFound.body, {
    status: 404,
    statusText: "Not Found",
    headers: notFound.headers
  });
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    if (request.method !== "GET" && request.method !== "HEAD") {
      return withSecurityHeaders(new Response("Method Not Allowed", {
        status: 405,
        headers: {
          "Allow": "GET, HEAD",
          "Content-Type": "text/plain; charset=utf-8"
        }
      }));
    }

    try {
      return withSecurityHeaders(await getAsset(request, env));
    } catch {
      return withSecurityHeaders(new Response("Service Unavailable", {
        status: 503,
        headers: { "Content-Type": "text/plain; charset=utf-8" }
      }));
    }
  }
} satisfies ExportedHandler<Env>;
