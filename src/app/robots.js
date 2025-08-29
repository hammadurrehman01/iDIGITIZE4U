import { BASE_URL } from "@/lib/environments";

export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/user/",
    },
    sitemap: `${BASE_URL}/sitemap.xml`,
  };
}
