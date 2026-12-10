// Small text helpers, already built. Use them so your numbers match the tests.
import { createHash } from "node:crypto";

/** Roughly 4 characters a token, rounded up. */
export const estimateTokens = (text: string): number => Math.ceil(text.length / 4);

/** sha256 of a string, as hex. */
export const sha256 = (text: string): string => createHash("sha256").update(text).digest("hex");

export const STOPWORDS = new Set(
  (
    "a an and are as at be by can do does for from has have how i if in is it its many me much my of on or " +
    "our so that the their there this to was we what when where which who why will with you your"
  ).split(" "),
);

/**
 * The search terms in a text: lower-case words and numbers of 2 or more characters, without
 * stopwords, with a plural "s" dropped ("refunds" -> "refund"), each once, in order.
 */
export function terms(text: string): string[] {
  const seen = new Set<string>();
  for (const raw of text.toLowerCase().split(/[^a-z0-9]+/)) {
    if (raw.length < 2 || STOPWORDS.has(raw)) continue;
    const word =
      raw.length > 3 && raw.endsWith("s") && !raw.endsWith("ss") ? raw.slice(0, -1) : raw;
    seen.add(word);
  }
  return [...seen];
}
