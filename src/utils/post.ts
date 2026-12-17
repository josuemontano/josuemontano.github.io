import { type CollectionEntry, getCollection } from "astro:content";

export type Post = CollectionEntry<"blog">;

const WORDS_PER_MINUTE = 230;

const dateFormat = new Intl.DateTimeFormat("en-US", { dateStyle: "long" });

export function formatDate(date: Date): string {
  return dateFormat.format(date);
}

export function readingMinutes(post: Post): number {
  const words = post.body?.match(/\S+/g)?.length ?? 0;
  return Math.max(1, Math.ceil(words / WORDS_PER_MINUTE));
}

/** Every post, newest first. */
export async function getPosts(): Promise<Post[]> {
  return (await getCollection("blog")).sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

/** Posts are numbered like issues, oldest first, so a number never changes once published. */
export function issueNumber(post: Post, posts: readonly Post[]): string {
  const position = posts.length - posts.findIndex(({ id }) => id === post.id);
  return `No. ${String(position).padStart(2, "0")}`;
}

/** Every tag with the number of posts that carry it, most used first. */
export function countTags(posts: readonly Post[]): [tag: string, count: number][] {
  const counts = new Map<string, number>();
  for (const tag of posts.flatMap((post) => post.data.tags)) counts.set(tag, (counts.get(tag) ?? 0) + 1);
  return [...counts].sort(([tagA, countA], [tagB, countB]) => countB - countA || tagA.localeCompare(tagB));
}

export function postCount(count: number): string {
  return `${count} ${count === 1 ? "post" : "posts"}`;
}

export const postPath = (post: Post) => `/blog/${post.id}/`;
export const tagPath = (tag: string) => `/tags/${tag}/`;
