import rss from "@astrojs/rss";
import { getPosts, postPath } from "./blog";

export async function createFeed(site: URL, title: string, description: string, feedPath: string) {
  const posts = await getPosts({ includeDrafts: false });
  return rss({
    title,
    description,
    site,
    xmlns: { atom: "http://www.w3.org/2005/Atom" },
    customData: `<language>en-us</language><atom:link href="${new URL(feedPath, site)}" rel="self" type="application/rss+xml"/>`,
    items: posts.map(({ id, data }) => ({
      title: data.title,
      description: data.description,
      pubDate: new Date(data.pubDate),
      link: postPath(id),
    })),
  });
}
