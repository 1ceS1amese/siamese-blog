# 1ceS1amese的小家

[![Contributors][contributors-shield]][contributors-url]
[![Stargazers][stars-shield]][stars-url]
[![Issues][issues-shield]][issues-url]
[![MIT License][license-shield]][license-url]
[![EdgeOne Pages][edgeone-shield]][site-url]

---

## 技术栈

* [![Astro][Astro-badge]][Astro-url]
* [![TypeScript][TypeScript-badge]][TypeScript-url]
* [![Tailwind CSS][Tailwind-badge]][Tailwind-url]
* [![KaTeX][KaTeX-badge]][KaTeX-url]
* [![Shiki][Shiki-badge]][Shiki-url]
* [![Pagefind][Pagefind-badge]][Pagefind-url]
* [![EdgeOne Pages][EdgeOne-badge]][EdgeOne-url]

---

## 快速开始

### 环境要求

* **Node.js** `>= 22.23.4`
* **npm** `>= 10.x`

### 本地安装与运行

1. 克隆仓库
   ```bash
   git clone https://github.com/1ceS1amese/siamese-blog.git
   cd siamese-blog
   ```
2. 安装依赖
   ```bash
   npm install
   ```
3. 启动本地开发服务器（默认 `http://localhost:4321`）
   ```bash
   npm run dev
   ```
4. 生产构建（类型检查 + 静态站点生成 + Pagefind 中文索引）
   ```bash
   npm run build
   ```

---

## 项目结构

```text
.
├── .github/workflows/
│   ├── ci.yml                     # PR 构建检查
│   └── deploy.yml                 # main 分支推送自动构建并部署至 EdgeOne
├── public/
│   ├── avatar.jpg                 # 站点头像
│   └── rss/styles.xsl             # RSS 浏览器可视化样式表
├── src/
│   ├── components/                # Header、Footer、Card、Tag、Datetime 等核心组件
│   ├── content/
│   │   ├── pages/about.md         # 关于页
│   │   └── posts/                 # Markdown / MDX 博客文章
│   ├── custom/
│   │   ├── Head.astro             # KaTeX、行内代码与 macOS 代码块全局样式
│   │   └── BodyEnd.astro          # 轻量事件委托代码复制脚本
│   ├── data/links.ts              # 友链数据源
│   ├── i18n/lang/zh-CN.ts         # 全站中文文案
│   ├── layouts/                   # Layout / PostLayout（文章页按需加载 KaTeX CSS）
│   ├── pages/                     # 首页、文章、标签、归档、友链、搜索、RSS/Atom
│   ├── styles/                    # theme.css、global.css、typography.css
│   └── utils/
│       ├── feed.ts                # RSS / Atom 全文 HTML 渲染工具
│       ├── readingTime.ts         # 构建期中英文字数与阅读时长统计
│       └── transformers/
│           └── macCodeBlock.js    # Shiki macOS 代码块包装转换器
├── astro-paper.config.ts          # 站点元信息、社交链接与功能开关
├── astro.config.ts                # Astro、Markdown、KaTeX、Shiki 与字体配置
└── package.json
```

---

## 许可证

遵循原上游项目的 **MIT License** 分发，详情请参阅 [`LICENSE`](./LICENSE)。

---

## 致谢

* **[satnaing/astro-paper](https://github.com/satnaing/astro-paper)**（[satnaing.dev/blog](https://satnaing.dev/blog)）— 本项目基于上游 AstroPaper（v7.2.1，MIT License）构建。

<!-- MARKDOWN LINKS & IMAGES -->
[contributors-shield]: https://img.shields.io/github/contributors/1ceS1amese/siamese-blog.svg?style=for-the-badge&color=1b6b56
[contributors-url]: https://github.com/1ceS1amese/siamese-blog/graphs/contributors
[stars-shield]: https://img.shields.io/github/stars/1ceS1amese/siamese-blog.svg?style=for-the-badge&color=1b6b56
[stars-url]: https://github.com/1ceS1amese/siamese-blog/stargazers
[issues-shield]: https://img.shields.io/github/issues/1ceS1amese/siamese-blog.svg?style=for-the-badge&color=5d6660
[issues-url]: https://github.com/1ceS1amese/siamese-blog/issues
[license-shield]: https://img.shields.io/github/license/1ceS1amese/siamese-blog.svg?style=for-the-badge&color=1d2420
[license-url]: https://github.com/1ceS1amese/siamese-blog/blob/main/LICENSE
[edgeone-shield]: https://img.shields.io/badge/EdgeOne-Pages-0052D9?style=for-the-badge&logo=tencentqq&logoColor=white
[site-url]: https://blog.1ces1amese.cn/

[Astro-badge]: https://img.shields.io/badge/Astro-BC52EE?style=for-the-badge&logo=astro&logoColor=white
[Astro-url]: https://astro.build/
[TypeScript-badge]: https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white
[TypeScript-url]: https://www.typescriptlang.org/
[Tailwind-badge]: https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white
[Tailwind-url]: https://tailwindcss.com/
[KaTeX-badge]: https://img.shields.io/badge/KaTeX-329894?style=for-the-badge&logo=latex&logoColor=white
[KaTeX-url]: https://katex.org/
[Shiki-badge]: https://img.shields.io/badge/Shiki-1b6b56?style=for-the-badge&logo=markdown&logoColor=white
[Shiki-url]: https://shiki.style/
[Pagefind-badge]: https://img.shields.io/badge/Pagefind-1d2420?style=for-the-badge&logo=algolia&logoColor=white
[Pagefind-url]: https://pagefind.app/
[EdgeOne-badge]: https://img.shields.io/badge/Tencent_EdgeOne-0052D9?style=for-the-badge&logo=tencentqq&logoColor=white
[EdgeOne-url]: https://cloud.tencent.com/product/teo
