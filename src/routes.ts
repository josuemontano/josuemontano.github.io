export const BLOG_PATH = "/blog/";
export const TAGS_PATH = "/tags/";
export const RESUME_PATH = "/resume/";
export const RSS_PATH = "/rss.xml";

export const NAV_LINKS = [
  { href: BLOG_PATH, label: "Blog" },
  { href: TAGS_PATH, label: "Tags" },
  { href: RESUME_PATH, label: "Resume" },
] as const;

export function postPath(postId: string): string {
  return `${BLOG_PATH}${postId}/`;
}

export function tagPath(tag: string): string {
  return `${TAGS_PATH}${tag}/`;
}

/** Whether `pathname` lies in the section `href` opens, so `/tags/vim/` belongs to `/tags/`. */
export function isInSection(href: string, pathname: string): boolean {
  const [hrefSection, pageSection] = [href, pathname].map((path) => path.split("/").find(Boolean));
  return hrefSection === pageSection;
}
