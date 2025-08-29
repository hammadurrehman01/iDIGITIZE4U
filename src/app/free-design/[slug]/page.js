import Detail from "@/components/main/freeDesign/detail/Detail";
import { redirect } from "next/navigation";

export async function generateMetadata({ params }) {
  const slug = await params.slug;
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_BASE_URL}/idigitize4u/seo-content?content_type=free_design&content=${slug}`,
    { cache: "no-store" }
  ).then((res) => res.json());
  const freeDesign = res.response;

  if (freeDesign) {
    return {
      metadataBase: new URL(process.env.NEXT_PUBLIC_API_BASE_URL),
      alternates: {
        canonical: freeDesign?.canonical_tag
          ? freeDesign?.canonical_tag
          : `/freeDesign/${slug}`,
      },
      title: freeDesign.page_title,
      other: {
        title: freeDesign?.meta_title,
        robots:
          process.env.ENV_PRODUCTION == "LIVE"
            ? freeDesign?.index_status
              ? "follow, index"
              : "noindex,nofollow"
            : "noindex,nofollow",
      },
      description: freeDesign?.meta_description,
      keywords: freeDesign.meta_keywords,
      openGraph: {
        title: freeDesign?.page_title,
        description: freeDesign?.meta_description,
        url: `/freeDesign/${slug}`,
        siteName: "iDIGITIZE4U",
        images: freeDesign?.image,
        type: "website",
      },
      twitter: {
        card: freeDesign?.meta_description,
        title: freeDesign?.page_title,
        description: freeDesign?.meta_description,
        url: `/freeDesign/${slug}`,
        images: [freeDesign?.image],
      },
    };
  } else {
    redirect("/not-found");
  }
}
function page({ params }) {
  const { slug } = params;

  return <Detail slug={slug} />;
}

export default page;
