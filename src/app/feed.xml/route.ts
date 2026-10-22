import { insights } from "@/data/insights";
import { siteConfig } from "@/lib/site";

export const dynamic = "force-static";

function escapeXml(input: string) {
  return input.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}

export function GET() {
  const updated = [...insights].sort((a, b) => b.date.localeCompare(a.date));
  const items = updated.flatMap(article => (["ar", "en"] as const).map(locale => {
    const url = siteConfig.url + "/" + locale + "/insights/" + article.slug;
    return [
      "<item>",
      "<title>" + escapeXml(article.title[locale]) + "</title>",
      "<link>" + escapeXml(url) + "</link>",
      "<guid isPermaLink=\"true\">" + escapeXml(url) + "</guid>",
      "<pubDate>" + new Date(article.date + "T09:00:00Z").toUTCString() + "</pubDate>",
      "<description>" + escapeXml(article.description[locale]) + "</description>",
      '<dc:language>' + locale + '</dc:language>',
      "</item>"
    ].join("");
  }));
  const lastDate = updated[0]?.date ?? "2026-10-23";
  const body = '<?xml version="1.0" encoding="UTF-8"?>'
    + '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">'
    + '<channel><title>Mavvix Software | مقالات وأدلة الأعمال</title>'
    + '<link>' + escapeXml(siteConfig.url + "/ar/insights") + '</link>'
    + '<description>أدلة عملية لتطوير الأعمال والمواقع والأنظمة والتكاملات، بالعربي والإنجليزي.</description>'
    + '<language>ar-EG</language>'
    + '<lastBuildDate>' + new Date(lastDate + "T09:00:00Z").toUTCString() + '</lastBuildDate>'
    + '<atom:link href="' + escapeXml(siteConfig.url + "/feed.xml") + '" rel="self" type="application/rss+xml" />'
    + items.join("") + '</channel></rss>';
  return new Response(body, { headers: {
    "Content-Type": "application/rss+xml; charset=utf-8",
    "Cache-Control": "public, max-age=0, s-maxage=3600",
    "X-Content-Type-Options": "nosniff",
  } });
}
