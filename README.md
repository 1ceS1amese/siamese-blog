<a id="readme-top"></a>

<!-- PROJECT SHIELDS -->
<div align="center">

[![Contributors][contributors-shield]][contributors-url]
[![Stargazers][stars-shield]][stars-url]
[![Issues][issues-shield]][issues-url]
[![MIT License][license-shield]][license-url]
[![EdgeOne Pages][edgeone-shield]][site-url]

</div>

<!-- PROJECT LOGO -->
<br />
<div align="center">
  <a href="https://blog.1ces1amese.cn/">
    <img src="public/avatar.jpg" alt="1ceS1amese Avatar" width="88" height="88" style="border-radius: 50%;" />
  </a>

  <h3 align="center">1ceS1amese的小家</h3>

  <p align="center">
    故事的结局一定是好的，如果不好，那一定是还没走到最后。
    <br />
    轻量、克制的个人静态技术博客 · Cybersecurity / CTF / AI
    <br />
    <br />
    <a href="https://blog.1ces1amese.cn/"><strong>访问博客 »</strong></a>
    <br />
    <br />
    <a href="https://blog.1ces1amese.cn/posts/">文章列表</a>
    &middot;
    <a href="https://blog.1ces1amese.cn/links/">友链星图</a>
    &middot;
    <a href="https://blog.1ces1amese.cn/rss.xml">RSS 订阅</a>
    &middot;
    <a href="https://github.com/1ceS1amese/siamese-blog/issues">反馈问题</a>
  </p>
</div>

<!-- TABLE OF CONTENTS -->
<details>
  <summary>目录 / Table of Contents</summary>
  <ol>
    <li>
      <a href="#关于项目">关于项目</a>
      <ul>
        <li><a href="#设计亮点">设计亮点</a></li>
        <li><a href="#技术栈">技术栈</a></li>
      </ul>
    </li>
    <li>
      <a href="#快速开始">快速开始</a>
      <ul>
        <li><a href="#环境要求">环境要求</a></li>
        <li><a href="#本地安装与运行">本地安装与运行</a></li>
      </ul>
    </li>
    <li>
      <a href="#日常使用">日常使用</a>
      <ul>
        <li><a href="#撰写新文章">撰写新文章</a></li>
        <li><a href="#维护友链">维护友链</a></li>
        <li><a href="#自动部署到-edgeone-pages">自动部署到 EdgeOne Pages</a></li>
      </ul>
    </li>
    <li><a href="#项目结构">项目结构</a></li>
    <li><a href="#路线图">路线图</a></li>
    <li><a href="#上游说明">上游说明</a></li>
    <li><a href="#许可证">许可证</a></li>
    <li><a href="#联系方式">联系方式</a></li>
    <li><a href="#致谢">致谢</a></li>
  </ol>
</details>

---

## 关于项目

**1ceS1amese的小家** 是一个面向长期写作与国内高速访问的纯静态个人技术博客。全站摒弃冗余运行时脚本与外部 CDN，强调**长文阅读舒适度、数论/密码学公式排版与极客细线秩序感**。

### 设计亮点

| 维度 | 当前实现 |
| :--- | :--- |
| **温润纸感双色体系** | 浅色：宣纸米白 `#f8f4ec` + 松墨绿 `#1b6b56`；深色：暖炭黑 `#171917` + 青玉薄荷 `#63cfa9` |
| **极客细线 UI** | 毛玻璃吸顶导航、顶部 `2.5px` 细线阅读进度条、1px 分隔线列表与悬停 `3px` 左侧强调竖条、方正极客标签 |
| **排版与字体** | 英文/数字/代码采用 `Google Sans Code` 全等宽字体，中文回退清爽系统黑体并精准校准行内代码基线 |
| **数论与公式支持** | `remark-math` + `rehype-katex` 本地打包 KaTeX（仅在文章页按需加载 CSS），内置 `\lcm`、`\ord` 等常用宏 |
| **代码块体验** | Shiki（`vitesse-light` / `vitesse-dark`）+ 构建期 macOS 窗口标题栏、文件名展示、`sage` 语法别名与汉化一键复制 |
| **放射状随机友链** | `/links` 单椭圆无重叠放射曲线布局，支持每次刷新/按钮随机洗牌与悬停简介展示，移动端自动切换清爽列表 |
| **搜索与全文订阅** | Pagefind 本地构建期中文全文检索；完整输出正文的 RSS 2.0（`/rss.xml` 含双色 XSL 样式）与 Atom 1.0（`/atom.xml`） |
| **极致轻量取舍** | 构建期统计中英文字数与阅读时长；无第三方评论系统、无多余分享图标、零运行时重型依赖 |

### 技术栈

* [![Astro][Astro-badge]][Astro-url]
* [![TypeScript][TypeScript-badge]][TypeScript-url]
* [![Tailwind CSS][Tailwind-badge]][Tailwind-url]
* [![KaTeX][KaTeX-badge]][KaTeX-url]
* [![Shiki][Shiki-badge]][Shiki-url]
* [![Pagefind][Pagefind-badge]][Pagefind-url]
* [![EdgeOne Pages][EdgeOne-badge]][EdgeOne-url]

<p align="right">(<a href="#readme-top">back to top</a>)</p>

---

## 快速开始

### 环境要求

* **Node.js** `>= 22.23.4`
* **npm** `>= 10.x`
* *(可选，仅本地手动推送部署时需要)* **EdgeOne CLI**：`npm install -g edgeone`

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

<p align="right">(<a href="#readme-top">back to top</a>)</p>

---

## 日常使用

### 撰写新文章

在 `src/content/posts/` 目录下新建 `.md` 或 `.mdx` 文件（文件名即文章 URL 路径，`_` 开头的文件自动忽略）：

```markdown
---
title: 文章标题
pubDatetime: 2026-12-07T10:00:00+08:00
description: 一两句话概括文章内容，会展示在文章列表和 RSS 摘要中。
tags:
  - Cybersecurity
  - Crypto
featured: false
draft: false
---

正文支持标准 Markdown、GFM 表格、Obsidian 风格 Callouts、行内与块级 LaTeX 公式（块级 `$$` 需单独换行），以及 `file="solve.py"` / ```` ```sage ```` 代码块。
```

### 维护友链

编辑 `src/data/links.ts` 中的 `friendLinks` 数组即可同时更新桌面端放射星图与移动端列表：

```ts
{
  name: "站点名称",
  url: "https://example.com/",
  desc: "悬停与移动端显示的简介（可选）",
}
```

### 自动部署到 EdgeOne Pages

本仓库已配置 GitHub Actions 自动部署工作流（[`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml)），默认部署到 **腾讯云 EdgeOne Pages 中国大陆加速区（`chinese-mainland`）**：

1. 在腾讯云 EdgeOne Pages 控制台生成 API Token；
2. 打开仓库 `Settings → Secrets and variables → Actions`，新增 Secret：`EDGEONE_PAGES_API_TOKEN`；
3. 以后每次推送到 `main` 分支，GitHub Actions 会自动完成构建并调用 EdgeOne CLI 发布上线：
   ```bash
   git add .
   git commit -m "post: 新增文章标题"
   git push
   ```
4. 本地也支持一键构建并直传部署：
   ```bash
   npm run deploy
   ```

<p align="right">(<a href="#readme-top">back to top</a>)</p>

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
│   ├── styles/                    # theme.css（温润纸感变量）、global.css、typography.css
│   └── utils/
│       ├── feed.ts                # RSS / Atom 全文 HTML 渲染工具
│       ├── readingTime.ts         # 构建期中英文字数与阅读时长统计
│       └── transformers/
│           └── macCodeBlock.js    # Shiki macOS 代码块包装转换器
├── astro-paper.config.ts          # 站点元信息、社交链接与功能开关
├── astro.config.ts                # Astro、Markdown、KaTeX、Shiki 与字体配置
└── package.json
```

<p align="right">(<a href="#readme-top">back to top</a>)</p>

---

## 路线图

- [x] 温润纸感双色体系 + 极客细线 UI 视觉重构
- [x] 全站中文本地化、精简导航栏与备案号页脚
- [x] 放射状随机排布友链星图（含移动端自适应列表）
- [x] 构建期字数/阅读时长、本地 KaTeX 数论公式与 macOS 代码块
- [x] 全文 RSS 2.0（含 XSL 样式表）与 Atom 1.0 订阅源
- [x] EdgeOne CLI 中国大陆区首次托管与 GitHub Actions 自动部署
- [ ] 绑定正式域名 `blog.1ces1amese.cn` 并完成 HTTPS 切换
- [ ] 持续更新 Cybersecurity / CTF / AI 技术笔记

<p align="right">(<a href="#readme-top">back to top</a>)</p>

---

## 上游说明

本项目基于优秀的开源 Astro 博客主题 **[satnaing/astro-paper](https://github.com/satnaing/astro-paper)**（`v7.2.1`，MIT License）进行二次开发与深度重构。

* **沿用自上游**：AstroPaper 的 Content Collections 架构、基础页面与分页路由、无障碍可访问性、View Transitions 页面过渡、Pagefind 静态搜索集成以及原始 MIT 许可。
* **本仓库重构与新增**：
  * 全新「温润纸感 + 极客细线」双色视觉与等宽混排字体系统；
  * 全站中文文案本地化、精简顶栏导航与自定义个人主页；
  * 单椭圆放射状随机友链页面（`/links`）；
  * 本地打包 KaTeX 管线（含 `\lcm`/`\ord` 数论宏）、Shiki `vitesse` 配色 + macOS 风格代码块与汉化复制；
  * 构建期中英文字数与阅读时长统计、全文 RSS/Atom + 自适应 XSL 样式表；
  * 面向中国大陆访问的 EdgeOne Pages CLI 与 GitHub Actions 自动部署工作流。

为了保持个人博客仓库提交历史的整洁，本仓库采用全新初始化提交记录（仅保留本仓库直接参与者），在此向 [@satnaing](https://github.com/satnaing) 及 AstroPaper 上游所有贡献者致以诚挚感谢，并完整保留上游 [MIT License](./LICENSE)。

<p align="right">(<a href="#readme-top">back to top</a>)</p>

---

## 许可证

遵循原上游项目的 **MIT License** 分发，详情请参阅 [`LICENSE`](./LICENSE)。

<p align="right">(<a href="#readme-top">back to top</a>)</p>

---

## 联系方式

* **Author**：1ceS1amese — [@1ceS1amese](https://github.com/1ceS1amese)
* **Blog**：[https://blog.1ces1amese.cn/](https://blog.1ces1amese.cn/)
* **Project Link**：[https://github.com/1ceS1amese/siamese-blog](https://github.com/1ceS1amese/siamese-blog)

<p align="right">(<a href="#readme-top">back to top</a>)</p>

---

## 致谢

* [AstroPaper](https://github.com/satnaing/astro-paper) — 优雅简洁的上游博客基础框架
* [Best-README-Template](https://github.com/othneildrew/Best-README-Template) — 本 README 文档结构参考模板
* [KaTeX](https://katex.org/) & [Shiki](https://shiki.style/) — 快速、美观的公式与代码高亮渲染引擎
* [Pagefind](https://pagefind.app/) — 轻量零依赖的静态全文检索
* [Tencent Cloud EdgeOne Pages](https://cloud.tencent.com/product/teo) — 面向中国大陆优化的静态托管与加速平台
* [Img Shields](https://shields.io) — README 徽章生成

<p align="right">(<a href="#readme-top">back to top</a>)</p>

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
