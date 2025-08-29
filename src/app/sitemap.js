import { BASE_URL } from "@/lib/environments";

export default async function sitemap() {
  const routes = [
    "/pages/sitemap.xml",
    "/blog/sitemap.xml",
    "/author/sitemap.xml",
    "/category/sitemap.xml",
    "/free-design/sitemap.xml",
  ].map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
  }));

  return routes;
}
