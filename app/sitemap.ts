import type { MetadataRoute } from "next";
import { posts, site } from "@/lib/siteData";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/services",
    "/booking",
    "/team",
    "/gallery",
    "/bridal",
    "/products",
    "/loyalty",
    "/gift-cards",
    "/blog",
    ...posts.map((post) => `/blog/${post.slug}`)
  ];

  return routes.map((route) => ({
    url: `${site.url}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7
  }));
}
