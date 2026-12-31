const SITE_URL = "https://thelighthq.com";
const GA4_ID = "G-82S22WW9JZ";
const ADSENSE_ID = "ca-pub-4697049863263874";
const CONTACT_EMAIL = "huhdirtay86@gmail.com";

const SECURITY_HEADERS = {
  "Strict-Transport-Security": "max-age=31536000; includeSubDomains",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin"
};

function renderPage({ title, description, path, body }) {
  const canonical = `${SITE_URL}${path}`;
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title} | TheLightHQ</title>
  <meta name="description" content="${description}" />
  <link rel="canonical" href="${canonical}" />
  <link rel="manifest" href="/manifest.json" />
  <link rel="icon" type="image/svg+xml" href="/icon.svg" />
  <meta name="theme-color" content="#00f0ff" />
  <script async src="https://www.googletagmanager.com/gtag/js?id=${GA4_ID}"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', '${GA4_ID}');
  </script>
  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_ID}" crossorigin="anonymous"></script>
  <style>
    :root {
      --bg: #090910;
      --card: #121220;
      --border: #24243d;
      --text: #eef0ff;
      --muted: #a6acc8;
      --cyan: #00f0ff;
      --pink: #ff2e97;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      background: radial-gradient(circle at top, #15152b 0%, var(--bg) 60%);
      color: var(--text);
      line-height: 1.65;
      min-height: 100vh;
      display: flex;
      flex-direction: column;
    }
    header {
      border-bottom: 1px solid var(--border);
      background: rgba(9, 9, 16, 0.9);
      backdrop-filter: blur(8px);
      position: sticky;
      top: 0;
      z-index: 10;
    }
    .nav {
      max-width: 880px;
      margin: 0 auto;
      padding: 14px 20px;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }
    .brand {
      font-weight: 800;
      font-size: 1.15rem;
      letter-spacing: 0.04em;
      color: var(--cyan);
      text-decoration: none;
    }
    .nav-links {
      display: flex;
      flex-wrap: wrap;
      gap: 16px;
    }
    .nav-links a {
      color: var(--muted);
      text-decoration: none;
      font-size: 0.95rem;
    }
    .nav-links a:hover { color: var(--cyan); }
    main {
      max-width: 880px;
      width: 100%;
      margin: 32px auto;
      padding: 0 20px;
      flex: 1;
    }
    .card {
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 14px;
      padding: 28px;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.35);
    }
    h1 {
      margin-top: 0;
      font-size: 1.9rem;
      color: #ffffff;
    }
    h2 {
      margin-top: 26px;
      font-size: 1.2rem;
      color: var(--cyan);
    }
    p, li { color: var(--muted); }
    a { color: var(--cyan); }
    a:hover { color: var(--pink); }
    .btn-row {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      margin-top: 16px;
    }
    .btn {
      display: inline-block;
      padding: 10px 16px;
      border-radius: 8px;
      border: 1px solid var(--cyan);
      color: var(--cyan);
      text-decoration: none;
      font-weight: 600;
      font-size: 0.92rem;
    }
    .btn:hover {
      background: var(--cyan);
      color: #090910;
    }
    footer {
      border-top: 1px solid var(--border);
      padding: 22px 20px;
      text-align: center;
      color: var(--muted);
      font-size: 0.88rem;
    }
    footer a {
      color: var(--muted);
      margin: 0 10px;
      text-decoration: none;
    }
    footer a:hover { color: var(--cyan); }
  </style>
</head>
<body>
  <header>
    <nav class="nav">
      <a class="brand" href="/">THELIGHTHQ</a>
      <div class="nav-links">
        <a href="/">Home</a>
        <a href="https://play.thelighthq.com/">NEON.VEGAS.RUN</a>
        <a href="/about">About</a>
        <a href="/contact">Contact</a>
      </div>
    </nav>
  </header>
  <main>
    <article class="card">
      ${body}
    </article>
  </main>
  <footer>
    <div>
      <a href="/">Home</a>
      <a href="/about">About</a>
      <a href="/privacy">Privacy Policy</a>
      <a href="/terms">Terms of Service</a>
      <a href="/contact">Contact</a>
    </div>
    <p>&copy; ${new Date().getFullYear()} TheLightHQ. Built in Las Vegas, NV.</p>
  </footer>
</body>
</html>`;
}

const PAGES = {
  "/about": {
    title: "About",
    description: "Learn about TheLightHQ — the official hub for music artist, game developer, and chef Quentin (TheLight), featuring NEON.VEGAS.RUN and Chef TheLight.",
    body: `
      <h1>About TheLightHQ</h1>
      <p><strong>TheLightHQ</strong> is the official creative hub of Las Vegas–based music artist, full-stack developer, and chef <strong>Quentin (TheLight)</strong>. Everything here is built independently to bring together arcade gaming, original music, and weekly kitchen drops in one fast, mobile-first experience.</p>

      <h2>NEON.VEGAS.RUN</h2>
      <p>Dive into <a href="https://play.thelighthq.com/">NEON.VEGAS.RUN</a>, an original neon-drenched Las Vegas arcade runner featuring high-speed action, bonus 3D heist gameplay, and music from TheLight.</p>

      <h2>Chef TheLight</h2>
      <p>Every week, TheLightHQ drops fresh, original recipes from Chef TheLight right on the homepage—built for real home cooks who want bold flavor without filler.</p>

      <h2>Music by TheLight</h2>
      <p>Stream releases including <strong>"Ouuu Chile"</strong>, <em>The Gist Of It/On Me</em>, and <em>All These Girls Are Lies</em> across all major platforms:</p>
      <div class="btn-row">
        <a class="btn" href="https://open.spotify.com/artist/2zWYzcZdWEklbHq0dJBBUB" target="_blank" rel="noopener">Spotify</a>
        <a class="btn" href="https://music.apple.com/us/artist/thelight/270980842" target="_blank" rel="noopener">Apple Music</a>
        <a class="btn" href="https://unitedmasters.com/a/thelight" target="_blank" rel="noopener">UnitedMasters</a>
        <a class="btn" href="https://music.youtube.com/channel/UChuVgGHSnBHX--vO37HvyLQ?si=VgGdYqkNlF667Veq&amp;drli=1" target="_blank" rel="noopener">YouTube Music</a>
        <a class="btn" href="https://music.amazon.com/profiles/@thelighttrice?ref=dm_sh_TZIivPEQ7BLXPdJFivSnhxGhI&amp;ref=dm_sh_sltXdRTYdcAOjVCzAm4Aliydn" target="_blank" rel="noopener">Amazon Music</a>
      </div>
    `
  },
  "/privacy": {
    title: "Privacy Policy",
    description: "Privacy Policy for TheLightHQ (thelighthq.com and play.thelighthq.com), including Google Analytics and Google AdSense disclosures.",
    body: `
      <h1>Privacy Policy</h1>
      <p><em>Effective Date: December 24, 2026</em></p>
      <p>This Privacy Policy describes how <strong>TheLightHQ</strong> (<code>thelighthq.com</code> and <code>play.thelighthq.com</code>) collects, uses, and protects information when you visit our websites or play our web games.</p>

      <h2>Information We Collect</h2>
      <ul>
        <li><strong>Analytics Data:</strong> We use Google Analytics 4 (GA4) to understand aggregate site traffic, page views, device types, and general geographic regions so we can improve site performance and content.</li>
        <li><strong>Voluntary Contact Information:</strong> If you email us directly, we use your email address and message solely to respond to your inquiry.</li>
      </ul>

      <h2>Advertising &amp; Cookies (Google AdSense)</h2>
      <p>We use Google AdSense to display advertisements. Third-party vendors, including Google, use cookies to serve ads based on your prior visits to this website or other websites. Google's use of advertising cookies enables it and its partners to serve ads based on your visit to TheLightHQ and/or other sites on the Internet.</p>
      <ul>
        <li>You may opt out of personalized advertising by visiting <a href="https://adssettings.google.com/" target="_blank" rel="noopener">Google Ads Settings</a>.</li>
        <li>You can opt out of Google Analytics tracking via the <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener">Google Analytics Opt-out Browser Add-on</a>.</li>
      </ul>

      <h2>Third-Party Links</h2>
      <p>TheLightHQ links to external platforms such as Spotify, Apple Music, UnitedMasters, YouTube Music, Amazon Music, and payment providers for optional in-game purchases. Those services operate under their own privacy policies.</p>

      <h2>Children's Privacy</h2>
      <p>TheLightHQ is not directed to children under 13, and we do not knowingly collect personal information from children under 13.</p>

      <h2>Contact Us</h2>
      <p>If you have questions about this Privacy Policy or want to request deletion of information you emailed to us, contact <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>.</p>
    `
  },
  "/terms": {
    title: "Terms of Service",
    description: "Terms of Service governing access to TheLightHQ, NEON.VEGAS.RUN, and Chef TheLight content.",
    body: `
      <h1>Terms of Service</h1>
      <p><em>Effective Date: December 24, 2026</em></p>
      <p>By accessing or using <strong>TheLightHQ</strong> (<code>thelighthq.com</code>) or <strong>NEON.VEGAS.RUN</strong> (<code>play.thelighthq.com</code>), you agree to these Terms of Service.</p>

      <h2>Use of Content &amp; Intellectual Property</h2>
      <p>All original music, game assets, code, graphics, branding, and Chef TheLight recipes published on TheLightHQ are owned by Quentin (TheLight) unless otherwise noted. You may enjoy and share links to our content for personal, non-commercial use, but you may not copy, resell, or redistribute site content without written permission.</p>

      <h2>Acceptable Use</h2>
      <ul>
        <li>Do not attempt to disrupt, reverse-engineer, scrape at abusive rates, or bypass security controls on our site or game servers.</li>
        <li>Do not use TheLightHQ for unlawful activity.</li>
      </ul>

      <h2>Third-Party Services &amp; Purchases</h2>
      <p>Optional in-game purchases or external streaming links are processed by third-party platforms (such as Stripe, Spotify, Apple Music, or Google Play) and are subject to their respective terms.</p>

      <h2>Disclaimer &amp; Limitation of Liability</h2>
      <p>TheLightHQ is provided "as is" and "as available" without warranties of any kind. To the fullest extent permitted by law, TheLightHQ is not liable for indirect or incidental damages resulting from your use of the site or games. These terms are governed by the laws of the State of Nevada, USA.</p>

      <h2>Contact</h2>
      <p>Questions about these terms can be sent to <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>.</p>
    `
  },
  "/contact": {
    title: "Contact",
    description: "Contact Quentin (TheLight) for TheLightHQ support, music bookings, collaborations, or press inquiries.",
    body: `
      <h1>Contact TheLightHQ</h1>
      <p>Have a question about <strong>TheLightHQ</strong>, need support with <strong>NEON.VEGAS.RUN</strong>, or want to reach out for music, bookings, press, or collaborations?</p>

      <h2>Direct Email</h2>
      <p>Email: <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a></p>
      <p>We review messages regularly from Las Vegas, NV and aim to reply within 2–3 business days.</p>

      <h2>Official Links</h2>
      <div class="btn-row">
        <a class="btn" href="https://play.thelighthq.com/">Play NEON.VEGAS.RUN</a>
        <a class="btn" href="https://open.spotify.com/artist/2zWYzcZdWEklbHq0dJBBUB" target="_blank" rel="noopener">Spotify</a>
        <a class="btn" href="https://music.apple.com/us/artist/thelight/270980842" target="_blank" rel="noopener">Apple Music</a>
        <a class="btn" href="https://unitedmasters.com/a/thelight" target="_blank" rel="noopener">UnitedMasters</a>
      </div>
    `
  }
};

const ICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#00f0ff"/>
      <stop offset="100%" stop-color="#ff2e97"/>
    </linearGradient>
  </defs>
  <rect width="512" height="512" rx="96" fill="#090910"/>
  <rect x="24" y="24" width="464" height="464" rx="76" fill="none" stroke="url(#g)" stroke-width="16"/>
  <text x="50%" y="56%" text-anchor="middle" fill="url(#g)" font-family="Arial, Helvetica, sans-serif" font-weight="900" font-size="210">TL</text>
</svg>`;

const SW_JS = `const CACHE_NAME = "thelighthq-v1";
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});
`;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const rawPath = url.pathname;
    const path = rawPath.length > 1 && rawPath.endsWith("/")
      ? rawPath.slice(0, -1)
      : rawPath;

    // 1. Legacy WordPress game route -> 301 to live game hub
    if (path.toLowerCase() === "/neon-vegas-run") {
      return Response.redirect("https://play.thelighthq.com/", 301);
    }

    // 2. SEO: robots.txt
    if (path === "/robots.txt") {
      return new Response(
        `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`,
        {
          headers: {
            ...SECURITY_HEADERS,
            "Content-Type": "text/plain; charset=utf-8",
            "Cache-Control": "public, max-age=3600"
          }
        }
      );
    }

    // 3. SEO: sitemap.xml
    if (path === "/sitemap.xml") {
      const urls = ["/", "/about", "/privacy", "/terms", "/contact"];
      const lastmod = "2026-12-24";
      const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${SITE_URL}${u}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${u === "/" ? "weekly" : "monthly"}</changefreq>
    <priority>${u === "/" ? "1.0" : "0.7"}</priority>
  </url>`
  )
  .join("\n")}
</urlset>`;
      return new Response(xml, {
        headers: {
          ...SECURITY_HEADERS,
          "Content-Type": "application/xml; charset=utf-8",
          "Cache-Control": "public, max-age=3600"
        }
      });
    }

    // 4. Monetization: ads.txt
    if (path === "/ads.txt") {
      const pubId = ADSENSE_ID.replace(/^ca-/, "");
      return new Response(
        `google.com, ${pubId}, DIRECT, f08c47fec0942fa0\n`,
        {
          headers: {
            ...SECURITY_HEADERS,
            "Content-Type": "text/plain; charset=utf-8",
            "Cache-Control": "public, max-age=3600"
          }
        }
      );
    }

    // 5. PWA & Google Play packaging routes
    if (path === "/icon.svg") {
      return new Response(ICON_SVG, {
        headers: {
          ...SECURITY_HEADERS,
          "Content-Type": "image/svg+xml",
          "Cache-Control": "public, max-age=86400"
        }
      });
    }

    if (path === "/manifest.json") {
      const manifest = {
        name: "TheLight HQ",
        short_name: "TheLightHQ",
        description: "TheLightHQ — NEON.VEGAS.RUN, Chef TheLight recipes, and music by TheLight.",
        start_url: "/",
        scope: "/",
        display: "standalone",
        background_color: "#090910",
        theme_color: "#00f0ff",
        icons: [
          {
            src: "/icon.svg",
            sizes: "any",
            type: "image/svg+xml",
            purpose: "any maskable"
          }
        ]
      };
      return new Response(JSON.stringify(manifest, null, 2), {
        headers: {
          ...SECURITY_HEADERS,
          "Content-Type": "application/manifest+json; charset=utf-8",
          "Cache-Control": "public, max-age=3600"
        }
      });
    }

    if (path === "/sw.js") {
      return new Response(SW_JS, {
        headers: {
          ...SECURITY_HEADERS,
          "Content-Type": "application/javascript; charset=utf-8",
          "Cache-Control": "no-cache"
        }
      });
    }

    if (path === "/.well-known/assetlinks.json") {
      const assetLinks = [
        {
          relation: ["delegate_permission/common.handle_all_urls"],
          target: {
            namespace: "android_app",
            package_name: "com.thelighthq.app",
            sha256_cert_fingerprints: [
              "REPLACE_WITH_GOOGLE_PLAY_APP_SIGNING_SHA256_FINGERPRINT"
            ]
          }
        }
      ];
      return new Response(JSON.stringify(assetLinks, null, 2), {
        headers: {
          ...SECURITY_HEADERS,
          "Content-Type": "application/json; charset=utf-8",
          "Cache-Control": "public, max-age=3600"
        }
      });
    }

    // 6. AdSense-ready policy & info pages
    if (PAGES[path]) {
      const page = PAGES[path];
      return new Response(
        renderPage({
          title: page.title,
          description: page.description,
          path,
          body: page.body
        }),
        {
          headers: {
            ...SECURITY_HEADERS,
            "Content-Type": "text/html; charset=utf-8",
            "Cache-Control": "public, max-age=3600"
          }
        }
      );
    }

    // 7. Fall back to static assets in ./public (index.html, recipes/*)
    if (env.ASSETS) {
      const assetRes = await env.ASSETS.fetch(request);
      const headers = new Headers(assetRes.headers);
      for (const [key, value] of Object.entries(SECURITY_HEADERS)) {
        headers.set(key, value);
      }
      return new Response(assetRes.body, {
        status: assetRes.status,
        statusText: assetRes.statusText,
        headers
      });
    }

    return new Response("Not Found", { status: 404, headers: SECURITY_HEADERS });
  }
};
