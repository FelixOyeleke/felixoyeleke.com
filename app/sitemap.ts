import type { MetadataRoute } from "next";
import { noteWritings, posts, products, projects, site } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "",
    "/about",
    "/projects",
    "/blog",
    "/notes",
    "/research",
    "/store",
    "/links",
  ];
  const detail = [...projects, ...posts, ...products].flatMap((item) =>
    item.href?.startsWith("/") ? [item.href] : [],
  );
  const notes = noteWritings.map((note) => `/notes/${note.slug}`);

  // Last-changed months (ISO "YYYY-MM") for pages that record one; the blog index changes with its newest post.
  const lastModified = new Map<string, string>([
    ...posts.flatMap((post) => (post.href && post.date ? [[post.href, post.date] as [string, string]] : [])),
    ...noteWritings.map((note) => [`/notes/${note.slug}`, note.updated] as [string, string]),
  ]);
  const newestPost = posts.map((post) => post.date).filter(Boolean).sort().at(-1);
  const newestNote = noteWritings.map((note) => note.updated).sort().at(-1);
  if (newestPost) lastModified.set("/blog", newestPost);
  if (newestNote) lastModified.set("/notes", newestNote);

  return [...new Set([...pages, ...detail, ...notes])].map((path) => ({
    url: `${site.url}${path}`,
    ...(lastModified.has(path) ? { lastModified: lastModified.get(path) } : {}),
    ...(path === "" ? { images: [`${site.url}/images/felix-oyeleke.jpg`] } : {}),
  }));
}
