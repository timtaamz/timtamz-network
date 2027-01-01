import { readFileSync, writeFileSync } from "node:fs";
const origin =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_URL
    ? "https://" + process.env.VERCEL_URL
    : "http://localhost:3000");
const urls = [
  "",
  "learn",
  "networks",
  "play",
  "faucets",
  "safety",
  "glossary",
  "notebook",
  "passport",
  ...JSON.parse(readFileSync(new URL("./networks.json", import.meta.url), "utf8")).map(n => String(n.id)),
  ...Array.from({ length: 10 }, (_, i) => "chapter-" + (i + 1)),
];
writeFileSync(
  "public/sitemap.xml",
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    urls
      .map(
        (x) =>
          "<url><loc>" +
          new URL(x ? "/" + x + "/" : "/", origin).href +
          "</loc></url>",
      )
      .join("") +
    "</urlset>",
);
writeFileSync(
  "public/robots.txt",
  "User-agent: *\nAllow: /\nSitemap: " + origin + "/sitemap.xml\n",
);
