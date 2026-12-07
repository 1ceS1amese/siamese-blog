<?xml version="1.0" encoding="utf-8"?>
<xsl:stylesheet version="3.0"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
  xmlns:atom="http://www.w3.org/2005/Atom">
  <xsl:output method="html" version="1.0" encoding="UTF-8" indent="yes" />
  <xsl:template match="/">
    <html xmlns="http://www.w3.org/1999/xhtml" lang="zh-CN">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title><xsl:value-of select="/rss/channel/title" /> · RSS 订阅</title>
        <style>
          :root {
            --bg: #f8f4ec;
            --fg: #1d2420;
            --muted: #5d6660;
            --accent: #1b6b56;
            --surface: #efe9dc;
            --border: #dfd6c5;
          }
          @media (prefers-color-scheme: dark) {
            :root {
              --bg: #171917;
              --fg: #eae7e0;
              --muted: #98a098;
              --accent: #63cfa9;
              --surface: #202421;
              --border: #323934;
            }
          }
          * { box-sizing: border-box; }
          body {
            margin: 0;
            background: var(--bg);
            color: var(--fg);
            font-family: "PingFang SC", "Hiragino Sans GB", "Noto Sans SC", "Microsoft YaHei", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
            line-height: 1.65;
          }
          .wrap {
            max-width: 760px;
            margin: 0 auto;
            padding: 2.5rem 1.25rem 4rem;
          }
          .notice {
            padding: 1rem 1.2rem;
            margin-bottom: 2rem;
            border: 1px solid var(--border);
            border-left: 3px solid var(--accent);
            border-radius: 3px;
            background: var(--surface);
            font-size: 0.9rem;
            color: var(--muted);
          }
          .notice code {
            color: var(--accent);
            font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
            word-break: break-all;
          }
          h1 {
            margin: 0 0 0.4rem;
            font-size: 1.75rem;
          }
          .desc {
            margin: 0 0 1.25rem;
            color: var(--muted);
          }
          .meta-links {
            display: flex;
            flex-wrap: wrap;
            gap: 1rem;
            padding-bottom: 1.5rem;
            border-bottom: 1px solid var(--border);
            font-size: 0.9rem;
          }
          a {
            color: var(--accent);
            text-decoration: none;
          }
          a:hover {
            text-decoration: underline;
            text-underline-offset: 4px;
          }
          h2 {
            margin: 2rem 0 1rem;
            font-size: 1.15rem;
            color: var(--muted);
            font-weight: 500;
          }
          .post {
            padding: 1rem 0;
            border-bottom: 1px solid var(--border);
          }
          .post-title {
            font-size: 1.15rem;
            font-weight: 600;
            display: inline-block;
            margin-bottom: 0.25rem;
          }
          .post-date {
            font-size: 0.82rem;
            color: var(--muted);
            margin-bottom: 0.35rem;
          }
          .post-desc {
            margin: 0;
            font-size: 0.95rem;
            opacity: 0.9;
          }
        </style>
      </head>
      <body>
        <div class="wrap">
          <div class="notice">
            这是一个 <strong>RSS 2.0 订阅源</strong>。请复制地址
            <code><xsl:value-of select="/rss/channel/atom:link/@href" /></code>
            添加到 Follow、Inoreader、NetNewsWire 等 RSS 阅读器中订阅更新（也兼容 <code>/atom.xml</code>）。
          </div>
          <h1><xsl:value-of select="/rss/channel/title" /></h1>
          <p class="desc"><xsl:value-of select="/rss/channel/description" /></p>
          <div class="meta-links">
            <a href="{/rss/channel/link}">访问博客首页 ↗</a>
            <a href="/atom.xml">Atom 订阅源</a>
          </div>
          <h2>最近文章</h2>
          <xsl:for-each select="/rss/channel/item">
            <article class="post">
              <a class="post-title" href="{link}">
                <xsl:value-of select="title" />
              </a>
              <div class="post-date">
                <xsl:value-of select="pubDate" />
              </div>
              <p class="post-desc">
                <xsl:value-of select="description" />
              </p>
            </article>
          </xsl:for-each>
        </div>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
