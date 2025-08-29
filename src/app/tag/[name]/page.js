export const fetchCache = "force-no-store";
export const revalidate = 0; // seconds
export const dynamic = "force-dynamic";
import Tag from "@/components/main/tag/Tag";
import { convertToName } from "@/lib/utils";
import { redirect } from "next/navigation";

export async function generateMetadata({ params }) {
  const name = await params.name;
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_BASE_URL}/idigitize4u/seo-content?content_type=blog_tag&content=${name}`,
    { cache: "no-store" }
  ).then((res) => res.json());
  const tag = res.response;

  if (tag) {
    return {
      metadataBase: new URL(process.env.NEXT_PUBLIC_API_BASE_URL),
      alternates: {
        canonical: tag?.canonical_tag ? tag?.canonical_tag : `/tag/${name}`,
      },
      title: tag.page_title,
      other: {
        title: tag?.meta_title,
        robots:
          process.env.ENV_PRODUCTION == "LIVE"
            ? tag?.index_status
              ? "follow, index"
              : "noindex,nofollow"
            : "noindex,nofollow",
      },
      description: tag?.meta_description,
      keywords: tag.meta_keywords,
      openGraph: {
        title: tag?.page_title,
        description: tag?.meta_description,
        url: `/tag/${name}`,
        siteName: "iDIGITIZE4U",
        images: tag?.image,
        type: "website",
      },
      twitter: {
        card: tag?.meta_description,
        title: tag?.page_title,
        description: tag?.meta_description,
        url: `/tag/${name}`,
        images: [tag?.image],
      },
    };
  } else {
    redirect("/not-found");
  }
}

async function page({ params }) {
  const { name } = await params;
  return <Tag name={name} />;
}

export default page;
