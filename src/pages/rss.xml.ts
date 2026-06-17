import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { SITE } from "../config";
import { published } from "../utils";

export async function GET(context: APIContext) {
  const [essays, notes, newsletter] = await Promise.all([
    published("essays"),
    published("notes"),
    published("newsletter"),
  ]);

  const items = [
    ...essays.map((e) => ({
      title: e.data.title,
      pubDate: e.data.date,
      description: e.data.excerpt ?? e.data.subtitle ?? "",
      link: `/essays/${e.id}/`,
      categories: ["Essay"],
    })),
    ...notes.map((n) => ({
      title: n.data.title,
      pubDate: n.data.date,
      description: n.data.excerpt ?? "",
      link: `/notes/${n.id}/`,
      categories: ["Note"],
    })),
    ...newsletter.map((n) => ({
      title: n.data.title,
      pubDate: n.data.date,
      description: n.data.excerpt ?? "",
      link: `/newsletter/${n.id}/`,
      categories: ["Newsletter"],
    })),
  ].sort((a, b) => b.pubDate.valueOf() - a.pubDate.valueOf());

  return rss({
    title: SITE.name,
    description: SITE.description,
    site: context.site ?? SITE.url,
    items,
  });
}
