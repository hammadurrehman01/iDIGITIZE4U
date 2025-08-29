import { BASE_URL } from "@/lib/environments";
import { getSitemap } from "@/services";

export const revalidate = 60;

export default async function sitemap() {
  const allCategory = await getSitemap("blog_category");
  const categoryData = await allCategory.response;

  const allBlogSlug = categoryData.map((category) => ({
    url: category.canonical_tag
      ? category.canonical_tag
      : `${BASE_URL}/category/${category.name}`,
    lastModified: new Date().toISOString(),
  }));

  return allBlogSlug;
}
