import { getCollection, type CollectionEntry } from "astro:content";

type Coll = "essays" | "notes" | "newsletter";

/** Published entries (drafts hidden in production), newest first. */
export async function published<C extends Coll>(name: C): Promise<CollectionEntry<C>[]> {
  const isProd = import.meta.env.PROD;
  const all = await getCollection(name);
  return (all as CollectionEntry<C>[])
    .filter((e) => isProd ? !(e.data as any).draft : true)
    .sort(
      (a, b) =>
        new Date((b.data as any).date).valueOf() -
        new Date((a.data as any).date).valueOf()
    );
}

/** Rough reading-time estimate from raw markdown body. */
export function readingTime(body: string | undefined): number {
  const words = (body ?? "").trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}
