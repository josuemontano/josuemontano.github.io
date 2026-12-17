import type { CollectionEntry } from "astro:content";

const WORDS_PER_MINUTE = 230;

const dateFormat = new Intl.DateTimeFormat("en-US", { dateStyle: "long" });

export function formatDate(date: Date): string {
  return dateFormat.format(date);
}

export function readingMinutes(post: CollectionEntry<"blog">): number {
  const words = post.body?.match(/\S+/g)?.length ?? 0;
  return Math.max(1, Math.ceil(words / WORDS_PER_MINUTE));
}
