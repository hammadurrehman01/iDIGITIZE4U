import Detail from "@/components/main/blog/detail/Detail";
import { convertToName } from "@/lib/utils";
import { redirect } from "next/navigation";

export async function generateMetadata({ params }) {
  const slug = await params.slug;
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_BASE_URL}/idigitize4u/seo-content?content_type=blog&content=${slug}`,
    { cache: "no-store" }
  ).then((res) => res.json());
  const blog = res.response;

  if (blog) {
    return {
      metadataBase: new URL(process.env.NEXT_PUBLIC_API_BASE_URL),
      alternates: {
        canonical: blog?.canonical_tag ? blog?.canonical_tag : `/blog/${slug}`,
      },
      title: blog.page_title,
      other: {
        title: blog?.meta_title,
        robots:
          process.env.ENV_PRODUCTION == "LIVE"
            ? blog?.index_status
              ? "follow, index"
              : "noindex,nofollow"
            : "noindex,nofollow",
      },
      description: blog?.meta_description,
      keywords: blog.meta_keywords,
      openGraph: {
        title: blog?.page_title,
        description: blog?.meta_description,
        url: `/blog/${slug}`,
        siteName: "iDIGITIZE4U",
        images: blog?.image,
        type: "website",
      },
      twitter: {
        card: blog?.meta_description,
        title: blog?.page_title,
        description: blog?.meta_description,
        url: `/blog/${slug}`,
        images: [blog?.image],
      },
    };
  } else {
    redirect("/not-found");
  }
}

async function page({ params }) {
  const slug = await params.slug;
  return <Detail slug={slug} />;
}

export default page;
