import type { APIContext } from "astro";
import rss from "@astrojs/rss";
import config from "@/config";
import { getFeedItems, escapeXml } from "@/utils/feed";

export async function GET(context: APIContext) {
  const siteUrl = (context.site?.href ?? config.site.url).replace(/\/?$/, "/");
  const selfUrl = new URL("rss.xml", siteUrl).href;
  const items = await getFeedItems(siteUrl);
  const lastBuildDate = (items[0]?.updatedDate ?? new Date()).toUTCString();

  return rss({
    title: config.site.title,
    description: config.site.description,
    site: siteUrl,
    stylesheet: "/rss/styles.xsl",
    xmlns: {
      atom: "http://www.w3.org/2005/Atom",
    },
    customData: [
      `<language>${escapeXml(config.site.lang)}</language>`,
      `<lastBuildDate>${lastBuildDate}</lastBuildDate>`,
      `<atom:link href="${escapeXml(selfUrl)}" rel="self" type="application/rss+xml" />`,
    ].join(""),
    items: items.map(item => ({
      title: item.title,
      link: item.link,
      description: item.description,
      pubDate: item.pubDate,
      author: item.author,
      categories: item.categories,
      content: item.contentHtml || undefined,
    })),
  });
}
