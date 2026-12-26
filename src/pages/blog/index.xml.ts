import type { APIRoute } from "astro";
import { blogMetadata, siteTitle } from "../../lib/metadata";
import { createFeed } from "../../lib/rss";

export const GET: APIRoute = ({ site }) =>
  createFeed(
    new URL("/blog/", site),
    `${blogMetadata.title} on ${siteTitle}`,
    blogMetadata.description,
    "/blog/index.xml",
  );
