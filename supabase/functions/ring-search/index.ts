// @ts-nocheck
// Genorae "ring-search" Edge Function. Two jobs, both for signed-in users only:
//   { q, store, min?, max? } -> product results with photos, for "Search design"
//   { preview }    -> the main photo and title of one store page, for a saved link
// The search key stays here on the server (secret SERPAPI_KEY) and never reaches the browser.
// Deploy:  supabase functions deploy ring-search
// Secret:  supabase secrets set SERPAPI_KEY=your-key

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, "Content-Type": "application/json" } });

const https = (u) => typeof u === "string" && /^https:\/\//i.test(u) ? u : "";

// Addresses that must never be fetched on someone's behalf (this machine, private networks).
export function blockedHost(host) {
  const h = String(host).toLowerCase().replace(/^\[|\]$/g, "");
  if (!h.includes(".") && !h.includes(":")) return true;            // localhost, bare names
  if (h.includes(":")) return true;                                 // IPv6 literals
  if (/\.(local|internal|lan|home|localhost)$/.test(h)) return true;
  if (/^\d+(\.\d+){3}$/.test(h)) return true;                       // any raw IPv4 address
  return false;
}

export function pickMeta(html, base) {
  const find = (names) => {
    for (const n of names) {
      const a = html.match(new RegExp(`<meta[^>]+(?:property|name)=["']${n}["'][^>]*content=["']([^"']+)["']`, "i")) ||
        html.match(new RegExp(`<meta[^>]+content=["']([^"']+)["'][^>]*(?:property|name)=["']${n}["']`, "i"));
      if (a) return a[1];
    }
    return "";
  };
  const decode = (s) => s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#0?39;|&apos;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
  let image = decode(find(["og:image:secure_url", "og:image", "twitter:image", "twitter:image:src"]));
  try { image = image ? new URL(image, base).href : ""; } catch (_) { image = ""; }
  const t = find(["og:title", "twitter:title"]) || (html.match(/<title[^>]*>([^<]{1,200})<\/title>/i) || [])[1] || "";
  return { image: https(image), title: decode(t).trim().slice(0, 140) };
}

async function preview(target) {
  let url;
  try { url = new URL(target); } catch (_) { return { image: "", title: "" }; }
  if (url.protocol !== "https:" || blockedHost(url.hostname)) return { image: "", title: "" };
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), 6000);
  try {
    const res = await fetch(url.href, {
      signal: ctl.signal,
      redirect: "follow",
      headers: { "User-Agent": "Mozilla/5.0 (compatible; link-preview)", "Accept": "text/html" },
    });
    if (!res.ok || !(res.headers.get("content-type") || "").includes("text/html")) return { image: "", title: "" };
    if (blockedHost(new URL(res.url).hostname)) return { image: "", title: "" };
    const html = (await res.text()).slice(0, 400000);
    return pickMeta(html, res.url);
  } catch (_) {
    return { image: "", title: "" };
  } finally {
    clearTimeout(timer);
  }
}

// Turns a SerpApi Google Shopping response into the small shape the app shows.
export function shape(data) {
  const rows = Array.isArray(data && data.shopping_results) ? data.shopping_results : [];
  return rows.map((r) => ({
    title: String(r.title || "").slice(0, 140),
    price: String(r.price || ""),
    store: String(r.source || ""),
    link: https(r.link) || https(r.product_link),
    image: https(r.thumbnail) || https(Array.isArray(r.thumbnails) ? r.thumbnails[0] : ""),
  })).filter((r) => r.link && r.title).slice(0, 20);
}

async function search(q, store, min = 0, max = 0) {
  const key = Deno.env.get("SERPAPI_KEY");
  if (!key) return json({ error: "SERPAPI_KEY is not set" }, 503);
  const url = new URL("https://serpapi.com/search.json");
  url.searchParams.set("engine", "google_shopping");
  url.searchParams.set("q", (store ? store + " " : "") + q);
  if (min || max) url.searchParams.set("tbs", "mr:1,price:1" + (min ? ",ppr_min:" + min : "") + (max ? ",ppr_max:" + max : ""));
  url.searchParams.set("gl", "us");
  url.searchParams.set("hl", "en");
  url.searchParams.set("api_key", key);
  const res = await fetch(url);
  if (!res.ok) return json({ error: "search failed", status: res.status }, 502);
  return json({ results: shape(await res.json()) });
}

if (typeof Deno !== "undefined") {
  Deno.serve(async (req) => {
    if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
    if (req.method !== "POST") return json({ error: "POST only" }, 405);
    // Supabase checks the caller's sign-in token before this code runs (verify_jwt is on by default).
    let body;
    try { body = await req.json(); } catch (_) { return json({ error: "bad request" }, 400); }
    if (typeof body.preview === "string") return json(await preview(body.preview.slice(0, 2000)));
    const q = String(body.q || "").trim().slice(0, 200);
    if (!q) return json({ results: [] });
    const n = (x) => Math.max(0, Math.min(1e7, Math.round(Number(x) || 0)));
    return search(q, String(body.store || "").slice(0, 60), n(body.min), n(body.max));
  });
}
