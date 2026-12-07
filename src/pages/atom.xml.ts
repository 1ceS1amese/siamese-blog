import type { APIContext } from "astro";
import config from "@/config";
import { getFeedItems, escapeXml } from "@/utils/feed";

export async function GET(context: APIContext) {
  const siteUrl = (context.site?.href ?? config.site.url).replace(/\/?$/, "/");
  const selfUrl = new URL("atom.xml", siteUrl).href;
  const items = await getFeedItems(siteUrl);
  const updated = (items[0]?.updatedDate ?? new Date()).toISOString();

  const entriesXml = items
    .map(item => {
      const categoriesXml = item.categories
        .map(tag => `    <category term="${escapeXml(tag)}" />`)
        .join("\n");

      return [
        "  <entry>",
        `    <title>${escapeXml(item.title)}</title>`,
        `    <id>${escapeXml(item.absoluteUrl)}</id>`,
        `    <link href="${escapeXml(item.absoluteUrl)}" rel="alternate" />`,
        `    <published>${item.pubDate.toISOString()}</published>`,
        `    <updated>${item.updatedDate.toISOString()}</updated>`,
        `    <author><name>${escapeXml(item.author)}</name></author>`,
        `    <summary>${escapeXml(item.description)}</summary>`,
        item.contentHtml
          ? `    <content type="html">${escapeXml(item.contentHtml)}</content>`
          : "",
        categoriesXml,
        "  </entry>",
      ]
        .filter(Boolean)
        .join("\n");
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<feed xmlns="http://www.w3.org/2005/Atom" xml:lang="${escapeXml(config.site.lang)}">
  <title>${escapeXml(config.site.title)}</title>
  <subtitle>${escapeXml(config.site.description)}</subtitle>
  <id>${escapeXml(siteUrl)}</id>
  <link href="${escapeXml(selfUrl)}" rel="self" type="application/atom+xml" />
  <link href="${escapeXml(siteUrl)}" rel="alternate" type="text/html" />
  <updated>${updated}</updated>
  <author>
    <name>${escapeXml(config.site.author)}</name>
    ${config.site.profile ? `<uri>${escapeXml(config.site.profile)}</uri>` : ""}
  </author>
${entriesXml}
</feed>
`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/atom+xml; charset=utf-8",
    },
  });
}
