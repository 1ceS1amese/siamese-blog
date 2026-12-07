/**
 * Shiki transformer that wraps every fenced code block in a macOS-style window
 * header with traffic lights, optional filename / language label, and a
 * Chinese copy button ("复制").
 *
 * Supports `file="name.ts"` or `title="name.ts"` in code fence meta.
 */
export const transformerMacCodeBlock = () => ({
  name: "mac-code-block",
  root(hast) {
    const preIndex = hast.children.findIndex(
      child => child.type === "element" && child.tagName === "pre"
    );
    if (preIndex === -1) return;

    const pre = hast.children[preIndex];
    pre.properties = {
      ...pre.properties,
      tabindex: "0",
    };

    const rawMeta = this.options.meta?.__raw ?? "";
    const metaMatch = rawMeta.match(/(?:^|\s)(?:file|title)=(?:"([^"]+)"|'([^']+)'|(\S+))/);
    const fileName = metaMatch ? (metaMatch[1] || metaMatch[2] || metaMatch[3]) : "";

    const rawLang = (this.options.lang || "").trim();
    const langLabel =
      rawLang && rawLang !== "plaintext" && rawLang !== "text" ? rawLang : "";
    const headerTitle = fileName || langLabel || "code";

    const header = {
      type: "element",
      tagName: "div",
      properties: {
        className: ["mac-code-header"],
        "data-pagefind-ignore": "",
      },
      children: [
        {
          type: "element",
          tagName: "div",
          properties: {
            className: ["mac-code-dots"],
            "aria-hidden": "true",
          },
          children: [
            {
              type: "element",
              tagName: "span",
              properties: { className: ["mac-dot", "mac-dot--red"] },
              children: [],
            },
            {
              type: "element",
              tagName: "span",
              properties: { className: ["mac-dot", "mac-dot--yellow"] },
              children: [],
            },
            {
              type: "element",
              tagName: "span",
              properties: { className: ["mac-dot", "mac-dot--green"] },
              children: [],
            },
          ],
        },
        {
          type: "element",
          tagName: "span",
          properties: { className: ["mac-code-title"] },
          children: [{ type: "text", value: headerTitle }],
        },
        {
          type: "element",
          tagName: "button",
          properties: {
            type: "button",
            className: ["mac-code-copy"],
            "data-code-copy": "",
            "aria-label": "复制代码",
          },
          children: [{ type: "text", value: "复制" }],
        },
      ],
    };

    const wrapper = {
      type: "element",
      tagName: "div",
      properties: {
        className: ["mac-code-block"],
        "data-lang": rawLang || "text",
      },
      children: [header, pre],
    };

    hast.children[preIndex] = wrapper;
  },
});
