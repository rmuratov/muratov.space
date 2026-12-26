import type { APIRoute } from "astro";
import { homeMetadata, siteTitle } from "../lib/metadata";
import { createFeed } from "../lib/rss";

export const GET: APIRoute = ({ site }) => createFeed(site!, siteTitle, homeMetadata.description, "/index.xml");
