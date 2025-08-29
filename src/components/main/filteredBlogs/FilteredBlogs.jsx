"use client";

import BannerImg from "@/assets/webp/blog-banner.webp";
import BlogCard from "@/components/core/blogCard/BlogCard";
import BlogSidebar from "@/components/core/blogCategories/blogSidebar";
import BlogSearchBar from "@/components/core/blogSearchBar/BlogSearchBar";
import BlogsSkeleton from "@/components/core/blogsSkeleton/BlogsSkeleton";
import BlogsTags from "@/components/core/blogTags/BlogTags";
import CustomPagination from "@/components/core/customPagination/CustomPagination";
import Loader from "@/components/core/Loader";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import useBlogsCategories from "@/hooks/blogs/useBlogsCategories";
import useBlogsTags from "@/hooks/blogs/useBlogsTags";
import { getAllBlogs } from "@/services/(blogs)/getAllBlogs";
import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FaSquareXmark } from "react-icons/fa6";
import { GoArrowRight } from "react-icons/go";
import NoBlogsFound from "../noBlogsFound/NoBlogsFound";

function FilteredBlogs({ q }) {
  const router = useRouter();
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState("");

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["blogs", page, q],
    queryFn: async () => await getAllBlogs(page, 1, q),
    enabled: !!page,
  });

  const { categories, categoriesLoading } = useBlogsCategories();
  const { tags, tagsLoading } = useBlogsTags();

  const navigateToAllBlogs = () => {
    router.push("/blog");
  };

  if (isError) return <p>Error: {error}</p>;
  return (
    <>
      {!categoriesLoading && !tagsLoading ? (
        <div>
          <section className="bg-[#CFE1F5] overflow-hidden">
            <div className="flex justify-start pt-[30px] max-lg:justify-center max-lg:py-[40px]">
              <Image
                alt="Free Design"
                src={BannerImg}
                width={566}
                height={366}
                className="max-xl:w-[400px] max-lg:hidden"
              />
              <p className="ml-[20%] m-auto text-center font-extrabold text-5xl ">
                Search
              </p>
            </div>
          </section>

          <div className="max-w-[1400px] mx-auto px-[10px] py-[50px] max-lg:py-[40px]">
            <div className="flex items-center gap-5">
              <BlogSearchBar query={query} setQuery={setQuery} />
              <div className="bg-primary p-3 rounded-full text-white flex items-center gap-5 w-fit">
                <span className="text-xl">{q}</span>
                <FaSquareXmark
                  onClick={navigateToAllBlogs}
                  className="cursor-pointer text-xl"
                />
              </div>
            </div>
            <div className="mt-[32px] max-lg:mt-[20px]">
              <div className="grid grid-cols-12 gap-[20px]">
                <div className="col-span-3 max-lg:col-span-12">
                  <div className="border-[1px] border-black px-[24px] py-[30px] rounded-[20px] max-lg:py-[12px]">
                    <BlogSidebar categories={categories} />
                  </div>
                  <BlogsTags tags={tags} />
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
                <div className="col-span-9 max-lg:col-span-12">
                  {isLoading ? (
                    <BlogsSkeleton />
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
                    isLoading={isLoading}
                    length={data?.data?.length}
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
        <Loader className="py-44" />
      )}
    </>
  );
}

export default FilteredBlogs;
