import { BASE_URL } from "@/lib/environments";
import { getSitemap } from "@/services";

export const revalidate = 60;
export default async function sitemap() {
  const allBlog = await getSitemap("blog");
  const blogData = await allBlog.response;  

  const allBlogSlug = blogData.map((blog) => ({
    url: blog.canonical_tag
      ? blog.canonical_tag
      : `${BASE_URL}/blog/${blog.name}`,
    lastModified: new Date(),
  }));

  return allBlogSlug;
}
