import { BASE_URL } from "@/lib/environments";
import { getSitemap } from "@/services";

export const revalidate = 60;
export default async function sitemap() {
  const allDesign = await getSitemap("free_design");
  const designData = await allDesign.response;

  const allDesignSlug = designData.map((design) => ({
    url: design.canonical_tag
      ? design.canonical_tag
      : `${BASE_URL}/design/${design?.name}`,
    lastModified: new Date(),
  }));

  return allDesignSlug;
}
