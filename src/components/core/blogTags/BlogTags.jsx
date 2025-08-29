import { convertToSlug } from "@/lib/utils";
import Link from "next/link";
import React from "react";

const BlogTags = ({ tags }) => {
  return (
    <div className="mt-[20px] overflow-hidden">
      <p className="text-[16px] text-black font-semibold">Tags</p>
      <div className="flex justify-start items-center flex-wrap text-nowrap gap-[10px] mt-[10px] max-md:overflow-x-auto max-md:flex-nowrap">
        {tags &&
          tags.length > 0 &&
          tags.map((tag) => (
            <Link
              key={tag.id}
              href={`/tag/${convertToSlug(tag.name)}`}
              className="bg-[#CFE1F5] text-[16px] text-primary font-normal px-[20px] py-[10px] rounded-full hover:shadow-xl transition-all"
            >
              {tag.name}
            </Link>
          ))}
      </div>
    </div>
  );
};

export default BlogTags;
