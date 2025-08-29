import { BASE_URL } from "@/lib/environments";
import { getSitemap } from "@/services";

export const revalidate = 60;
export default async function sitemap() {
  const allAuthor = await getSitemap("blog_author");
  const authorData = await allAuthor.response;

  const allBlogSlug = authorData.map((author) => ({
    url: author.canonical_tag
      ? author.canonical_tag
      : `${BASE_URL}/author/${author.name}`,
    lastModified: new Date(),
  }));

  return allBlogSlug;
}
