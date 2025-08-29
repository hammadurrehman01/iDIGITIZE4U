"use client";

import Image from "next/image";
import BannerImg from "@/assets/webp/blog-detail.webp";
import { Input } from "@/components/ui/input";
import { CiSearch } from "react-icons/ci";
import BlogSidebar from "@/components/core/blogCategories/blogSidebar";
import { Label } from "@/components/ui/label";
import { GoArrowRight } from "react-icons/go";
import BlogCard from "@/components/core/blogCard/BlogCard";
import { FaFacebook, FaLinkedinIn } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { useState } from "react";
import { useDebounce } from "use-debounce";
import { useQuery } from "@tanstack/react-query";
import { getAllBlogsWithAuthor } from "@/services/(blogs)/getAllBlogsWithAuthor";
import useBlogsCategories from "@/hooks/blogs/useBlogsCategories";
import useBlogsTags from "@/hooks/blogs/useBlogsTags";
import BlogTags from "@/components/core/blogTags/BlogTags";
import useAuthorDetails from "@/hooks/blogs/useAuthorDetails";
import Loader from "@/components/core/Loader";
import BlogsSkeleton from "@/components/core/blogsSkeleton/BlogsSkeleton";
import CustomPagination from "@/components/core/customPagination/CustomPagination";
import BlogSearchBar from "@/components/core/blogSearchBar/BlogSearchBar";
import NoBlogsFound from "../noBlogsFound/NoBlogsFound";

function Author({ name }) {
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState("");

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["blogs", page],
    queryFn: async () => await getAllBlogsWithAuthor(page, 10, name),
    enabled: !!page,
  });

  const { author } = useAuthorDetails(name);
  const { categories, categoriesLoading } = useBlogsCategories();
  const { tags, tagsLoading } = useBlogsTags();

  if (isError) return <p>Error: {error}</p>;
  return (
    <>
      {author && !categoriesLoading && !tagsLoading > 0 ? (
        <div>
          <section className="bg-[#CFE1F5] overflow-hidden">
            <div className="flex justify-start pt-[30px] max-lg:justify-center max-lg:py-[40px]">
              <Image
                alt="Blog & Resources"
                src={BannerImg}
                width={566}
                height={366}
                className="max-xl:w-[400px] max-lg:hidden"
              />
              <div className="max-w-[800px] ml-[80px] mt-[80px] max-2xl:ml-[60px] max-xl:mt-[30px] max-lg:mt-0 max-lg:ml-0 max-lg:text-center max-lg:px-[20px]">
                <p className="text-black text-[20px] font-bold italic max-xl:text-[18px]">
                  Author
                </p>
                <h1 className="text-[50px] text-primary font-bold capitalize leading-tight max-xl:text-[25px]">
                  {author.name}
                </h1>
                <p className="text-[24px] text-black font-semibold max-xl:text-[20px]">
                  {author.designation}
                </p>
                <p className="text-base text-[#000000CC] font-normal mt-[10px]">
                  {author.bio}
                </p>
                <div className="flex justify-start items-center gap-2 max-lg:justify-center mt-[20px]">
                  <a
                    target="_blank"
                    href={author.facebook_url}
                    className="w-[30px] h-[30px] flex justify-center items-center border border-black rounded-full text-black"
                  >
                    <FaFacebook className="text-[16px]" />
                  </a>
                  <a
                    target="_blank"
                    href={author.twitter_url}
                    className="w-[30px] h-[30px] flex justify-center items-center border border-black rounded-full text-black"
                  >
                    <FaXTwitter className="text-[16px]" />
                  </a>
                  <a
                    target="_blank"
                    href={author.linkedin_url}
                    className="w-[30px] h-[30px] flex justify-center items-center border border-black rounded-full text-black"
                  >
                    <FaLinkedinIn className="text-[16px]" />
                  </a>
                </div>
              </div>
            </div>
          </section>
          <div className="max-w-[1400px] mx-auto px-[10px] py-[50px] max-lg:py-[40px]">
            <BlogSearchBar query={query} setQuery={setQuery} />
            <div className="mt-[32px] max-lg:mt-[20px]">
              <div className="grid grid-cols-12 gap-[20px]">
                <div className="col-span-3 max-lg:col-span-12">
                  <div className="border-[1px] border-black px-[24px] py-[30px] rounded-[20px] max-lg:py-[12px]">
                    <BlogSidebar categories={categories} />
                  </div>
                  <BlogTags tags={tags} />
                  <div className="mt-[20px] bg-primary px-[20px] py-[40px] rounded-[10px] max-lg:hidden">
                    <p className="text-[20px] text-white font-semibold text-center">
                      Subscribe Now!
                    </p>
                    <p className="text-[14px] text-white font-normal text-center mt-[10px]">
                      Receive daily updates and much more
                    </p>
                    <div className="mt-[10px]">
                      <Label
                        htmlFor="email"
                        className="text-[15px] text-white font-bold leading-normal"
                      >
                        Email*
                      </Label>
                      <div className="relative mt-[10px]">
                        <Input
                          type="email"
                          id="email"
                          className="pr-[55px] border-white bg-[#FFFFFF17]"
                        />
                        <button className="absolute right-0 top-0 w-[52] h-[50px] bg-black rounded-[20px] z-10 hover:shadow-xl transition-all">
                          <GoArrowRight
                            color="#fff"
                            size={30}
                            className="mx-auto z-0"
                          />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-span-9 max-lg:col-span-12 -mt-20">
                  {isLoading ? (
                    <BlogsSkeleton blogs={data?.data} />
                  ) : (
                    <div className="grid grid-cols-12 gap-[27px]">
                      {data && data.data && data.data.length > 0 ? (
                        data.data.map((blog) => (
                          <div
                            key={blog.id}
                            className="col-span-6 max-md:col-span-6 max-sm:col-span-12"
                          >
                            <BlogCard blog={blog} />
                          </div>
                        ))
                      ) : (
                        <NoBlogsFound />
                      )}
                    </div>
                  )}

                  <CustomPagination
                    length={data?.data?.length}
                    isLoading={isLoading}
                    pagination={data?.meta?.pagination}
                    page={page}
                    setPage={setPage}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <Loader className="py-40" />
      )}
    </>
  );
}

export default Author;
