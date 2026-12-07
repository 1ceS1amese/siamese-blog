import { getCollection } from "astro:content";
import { createMarkdownProcessor } from "@astrojs/markdown-remark";
import { getSortedPosts } from "@/utils/getSortedPosts";
import { getPostUrl } from "@/utils/getPostPaths";
import config from "@/config";

export interface FeedItem {
  title: string;
  description: string;
  link: string;
  absoluteUrl: string;
  pubDate: Date;
  updatedDate: Date;
  author: string;
  categories: string[];
  contentHtml: string;
}

let processorPromise: ReturnType<typeof createMarkdownProcessor> | undefined;

function getMarkdownProcessor() {
  processorPromise ??= createMarkdownProcessor({ syntaxHighlight: false });
  return processorPromise;
}

export async function getFeedItems(siteUrl: string = config.site.url): Promise<FeedItem[]> {
  const posts = await getCollection("posts");
  const sortedPosts = getSortedPosts(posts);
  const processor = await getMarkdownProcessor();
  const baseUrl = siteUrl.endsWith("/") ? siteUrl : `${siteUrl}/`;

  return Promise.all(
    sortedPosts.map(async post => {
      const { data, id, filePath, body } = post;
      const link = getPostUrl(id, filePath, config.site.lang);
      const absoluteUrl = new URL(link.replace(/^\//, ""), baseUrl).href;
      const pubDate = new Date(data.pubDatetime);
      const updatedDate = new Date(data.modDatetime ?? data.pubDatetime);

      let contentHtml = "";
      if (body && body.trim().length > 0) {
        const rendered = await processor.render(body);
        contentHtml = rendered.code;
      }

      return {
        title: data.title,
        description: data.description,
        link,
        absoluteUrl,
        pubDate,
        updatedDate,
        author: data.author || config.site.author,
        categories: data.tags ?? [],
        contentHtml,
      };
    })
  );
}

export function escapeXml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}
