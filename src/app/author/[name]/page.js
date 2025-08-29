import Author from "@/components/main/author/Author";
import { convertToName } from "@/lib/utils";
import { redirect } from "next/navigation";

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_BASE_URL}/idigitize4u/seo-content?content_type=blog_author&content=${resolvedParams?.name}`,
    { cache: "no-store" }
  ).then((res) => res.json());
  const author = res.response;

  if (author) {
    return {
      metadataBase: new URL(process.env.NEXT_PUBLIC_API_BASE_URL),
      alternates: {
        canonical: author?.canonical_tag
          ? author?.canonical_tag
          : `/author/${name}`,
      },
      title: author.page_title,
      other: {
        title: author?.meta_title,
        robots:
          process.env.ENV_PRODUCTION == "LIVE"
            ? author?.index_status
              ? "follow, index"
              : "noindex,nofollow"
            : "noindex,nofollow",
      },
      description: author?.meta_description,
      keywords: author.meta_keywords,
      openGraph: {
        title: author?.page_title,
        description: author?.meta_description,
        url: `/author/${name}`,
        siteName: "iDIGITIZE4U",
        images: author?.image,
        type: "website",
      },
      twitter: {
        card: author?.meta_description,
        title: author?.page_title,
        description: author?.meta_description,
        url: `/author/${name}`,
        images: [author?.image],
      },
    };
  } else {
  }
}

async function page({ params }) {
  const name = await params.name;
  return <Author name={name} />;
}

export default page;
