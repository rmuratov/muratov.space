import { getCollection } from "astro:content";

export async function getPosts({ includeDrafts = import.meta.env.DEV } = {}) {
  const posts = await getCollection("blog", ({ data }) => includeDrafts || !data.draft);
  return posts.sort((a, b) => Date.parse(b.data.pubDate) - Date.parse(a.data.pubDate));
}

export function postPath(id: string) {
  return `/blog/${id}/`;
}

export function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" }).format(new Date(date.slice(0, 10)));
}
