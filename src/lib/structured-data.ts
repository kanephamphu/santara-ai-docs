/*
 * Structured data for docs pages: an Article graph on every manual page, and a FAQPage graph on
 * the FAQ pages.
 *
 * Why it exists: Ahrefs' AI-discoverability audit (Dec 2026) counted ~120 docs pages as
 * "Article page missing Article schema" and "missing machine-readable dates". Starlight writes
 * a visible <time> for "Last updated" but no JSON-LD and no article:*_time meta, so answer
 * engines could not tell what a page is or how fresh it is.
 *
 * DATES COME FROM GIT, never from a hand-typed field: dateModified is Starlight's own
 * `lastUpdated` (the last commit that touched the file), datePublished is the commit that added
 * it. A shallow clone has no history to read, so both fall back to `lastUpdated` rather than
 * inventing a date.
 */
import { execFileSync } from "node:child_process";

const firstCommitCache = new Map<string, Date | undefined>();

/** The date the file was first committed, following renames. Undefined when git cannot say. */
export function firstCommitDate(filePath: string | undefined): Date | undefined {
  if (!filePath) return undefined;
  if (firstCommitCache.has(filePath)) return firstCommitCache.get(filePath);
  let date: Date | undefined;
  try {
    const out = execFileSync("git", ["log", "--follow", "--diff-filter=A", "--format=%aI", "--", filePath], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
    // --follow lists the add of every former name, newest first; the last line is the original.
    const last = out.split("\n").filter(Boolean).pop();
    if (last) date = new Date(last);
  } catch {
    date = undefined;
  }
  firstCommitCache.set(filePath, date);
  return date;
}

/** Markdown inline syntax → plain text, for JSON-LD answer text. */
function plain(markdown: string): string {
  return markdown
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[*_`]+/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Question/answer pairs from a page written in the FAQ shape: a paragraph that is only a bold
 * question, followed by the answer paragraph(s) up to the next bold question or heading.
 */
export function faqPairs(body: string | undefined): { question: string; answer: string }[] {
  if (!body) return [];
  const pairs: { question: string; answer: string }[] = [];
  const blocks = body.split(/\n{2,}/);
  let current: { question: string; answer: string[] } | undefined;
  const flush = () => {
    if (current && current.answer.length) {
      pairs.push({ question: current.question, answer: plain(current.answer.join(" ")) });
    }
    current = undefined;
  };
  for (const raw of blocks) {
    const block = raw.trim();
    // A bold question line, optionally with the first answer lines right under it.
    const q = block.match(/^\*\*(.+?\?)\*\*\s*(?:\n([\s\S]*))?$/);
    if (q) {
      flush();
      current = { question: plain(q[1]), answer: q[2] ? [q[2]] : [] };
      continue;
    }
    if (/^#{1,6}\s/.test(block) || block.startsWith(":::")) {
      flush();
      continue;
    }
    if (current && block) current.answer.push(block);
  }
  flush();
  return pairs;
}
