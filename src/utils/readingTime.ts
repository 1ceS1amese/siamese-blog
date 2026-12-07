export interface ReadingStats {
  words: number;
  minutes: number;
  wordsLabel: string;
  readingTimeLabel: string;
}

/**
 * Computes CJK + Latin word count and estimated reading time from raw Markdown/MDX body.
 */
export function getReadingStats(body: string | undefined): ReadingStats {
  if (!body) {
    return {
      words: 0,
      minutes: 1,
      wordsLabel: "0 字",
      readingTimeLabel: "1 分钟",
    };
  }

  // Strip frontmatter, HTML/MDX tags, image syntax, URLs, and markdown syntax punctuation
  const cleaned = body
    .replace(/^---[\s\S]*?---/, "")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/<[^>]+>/g, " ")
    .replace(/```[\w-]*[^\n]*/g, " ")
    .replace(/[#>*_`~|\\[\]()]/g, " ");

  const cjkMatches = cleaned.match(/[\u4e00-\u9fff\u3400-\u4dbf\uf900-\ufaff]/g);
  const cjkCount = cjkMatches ? cjkMatches.length : 0;

  const nonCjk = cleaned.replace(
    /[\u4e00-\u9fff\u3400-\u4dbf\uf900-\ufaff]/g,
    " "
  );
  const latinMatches = nonCjk.match(/[A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*/g);
  const latinCount = latinMatches ? latinMatches.length : 0;

  const words = cjkCount + latinCount;
  // Standard Chinese ~320 chars/min + English/code terms ~200 words/min
  const minutes = Math.max(1, Math.ceil(cjkCount / 320 + latinCount / 200));

  const wordsLabel =
    words >= 1000 ? `${(words / 1000).toFixed(1)}k 字` : `${words} 字`;

  return {
    words,
    minutes,
    wordsLabel,
    readingTimeLabel: `${minutes} 分钟`,
  };
}
