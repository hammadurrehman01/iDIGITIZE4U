export const fetchCache = "force-no-store";
export const revalidate = 0; // seconds
export const dynamic = "force-dynamic";

import Category from "@/components/main/category/Category";
import { redirect } from "next/navigation";

export async function generateMetadata({ params }) {
  const name = await params.name;
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_BASE_URL}/idigitize4u/seo-content?content_type=blog_category&content=${name}`,
    { cache: "no-store" }
  ).then((res) => res.json());
  const category = res.response;

  if (category) {
    return {
      metadataBase: new URL(process.env.NEXT_PUBLIC_API_BASE_URL),
      alternates: {
        canonical: category?.canonical_tag
          ? category?.canonical_tag
          : `/category/${name}`,
      },
      title: category.page_title,
      other: {
        title: category?.meta_title,
        robots:
          process.env.ENV_PRODUCTION == "LIVE"
            ? category?.index_status
              ? "follow, index"
              : "noindex,nofollow"
            : "noindex,nofollow",
      },
      description: category?.meta_description,
      keywords: category.meta_keywords,
      openGraph: {
        title: category?.page_title,
        description: category?.meta_description,
        url: `/category/${name}`,
        siteName: "iDIGITIZE4U",
        images: category?.image,
        type: "website",
      },
      twitter: {
        card: category?.meta_description,
        title: category?.page_title,
        description: category?.meta_description,
        url: `/category/${name}`,
        images: [category?.image],
      },
    };
  } else {
    redirect("/not-found");
  }
}

async function page({ params }) {
  const name = await params.name;

  return <Category name={name} />;
}

export default page;
