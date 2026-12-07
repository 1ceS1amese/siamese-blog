import { defineAstroPaperConfig } from "./src/types/config";

export default defineAstroPaperConfig({
  site: {
    url: "https://blog.1ces1amese.cn/",
    title: "1ceS1amese的小家",
    description: "故事的结局一定是好的，如果不好，那一定是还没走到最后。",
    author: "1ceS1amese",
    profile: "https://github.com/1ceS1amese",
    ogImage: "default-og.jpg",
    lang: "zh-CN",
    timezone: "Asia/Shanghai",
    dir: "ltr",
  },
  posts: {
    perPage: 8,
    perIndex: 6,
  },
  features: {
    lightAndDarkMode: true,
    dynamicOgImage: false,
    showArchives: true,
    showBackButton: true,
    editPost: {
      enabled: false,
    },
    search: "pagefind",
    toc: true,
  },
  socials: [
    {
      name: "github",
      url: "https://github.com/1ceS1amese",
      linkTitle: "1ceS1amese 的 GitHub",
    },
  ],
  shareLinks: [],
});
