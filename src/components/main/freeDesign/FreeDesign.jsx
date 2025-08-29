"use client";

import Image from "next/image";
import { Input } from "@/components/ui/input";
import { CiSearch } from "react-icons/ci";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import FreeDesignCard from "@/components/core/freeDesignCard/FreeDesignCard";
import FreeDesignSidebar from "@/components/core/freeDesignCategories/FreeDesignSidebar";
import Banner from "@/components/services/common/CustomBanner";
import BannerImg from "@/assets/webp/freedesign-banner.webp";
import { useQuery } from "@tanstack/react-query";
import { getAllFreeDesign } from "@/services/(freedesign)/getAllFreeDesign";
import { useState } from "react";
import { useDebounce } from "use-debounce";
import Link from "next/link";
import CustomPagination from "@/components/core/customPagination/CustomPagination";
import useFreeDesignsCategories from "@/hooks/freeDesign/useFreeDesignsCategories";
import BlogsSkeleton from "@/components/core/blogsSkeleton/BlogsSkeleton";
import Loader from "@/components/core/Loader";
import CustomBanner from "@/components/services/common/CustomBanner";

function FreeDesign() {
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState([]);
  const [sortBy, setSortBy] = useState("");

  const [value] = useDebounce(query, 1000);

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["freedesigns", page, value, selectedCategory, sortBy],
    queryFn: async () =>
      await getAllFreeDesign(
        value ? 1 : page,
        10,
        value,
        selectedCategory.length > 0 ? selectedCategory.join(",") : undefined,
        sortBy !== "" ? selectedCategory.join(",") : undefined
      ),
    enabled: !!page,
  });

  const { categories, categoriesLoading } = useFreeDesignsCategories();

  if (isError) return <p>{error.message}</p>;

  return (
    <>
      {!categoriesLoading ? (
        <div>
          <CustomBanner
            BannerImg={BannerImg}
            heading=" Free Design"
            description="  Unlock a free design sample from iDIGITIZE4U to experience our custom
          embroidery digitizing and vector tracing services firsthand. Perfect
          for testing our quality before committing to a project. Ready to
          begin? Contact us at 855-344-4872 today!"
          />
          <div className="max-w-[1400px] mx-auto px-[10px] py-[50px] max-lg:py-[40px]">
            <div className="w-full flex items-center justify-between">
              <div className="relative w-[24%]">
                <Input
                  type="text"
                  id="search"
                  placeholder="Search design"
                  className="pl-[55px]"
                  onChange={(e) => setQuery(e.target.value)}
                />
                <button className="absolute left-[20px] top-[12px]">
                  <CiSearch size={24} />
                </button>
              </div>
              <div className="w-[20%]">
                <Select onValueChange={(e) => setSortBy(e)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Sort By" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="latest">Latest</SelectItem>
                    <SelectItem value="popular">Popular</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="mt-[28px] max-lg:mt-[20px]">
              <div className="grid grid-cols-12 gap-[20px]">
                <div className="col-span-3 max-lg:col-span-12">
                  <div className="border-[1px] border-black px-[24px] py-[30px] rounded-[20px] max-lg:py-[12px]">
                    <FreeDesignSidebar
                      categories={categories}
                      selectedCategory={selectedCategory}
                      setSelectedCategory={setSelectedCategory}
                    />
                  </div>
                </div>
                <div className="col-span-9 max-lg:col-span-12">
                  {isLoading ? (
                    <BlogsSkeleton />
                  ) : (
                    <div className="grid grid-cols-12 gap-[26px]">
                      {data && data.data && data.data.length ? (
                        data.data.map((item) => (
                          <div
                            suppressHydrationWarning
                            key={item.id}
                            className="rounded-[20px] lg:col-span-3 col-span-12"
                          >
                            <Link href={`/free-design/${item.slug}`}>
                              <FreeDesignCard item={item} />
                            </Link>
                          </div>
                        ))
                      ) : (
                        <div className="col-span-4 max-md:col-span-6 max-sm:col-span-12">
                          No Free Designs available
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
              <hr className="mt-[50px] mb-[20px] border-[#070707]" />
              <div className="flex justify-between items-center max-md:flex-col gap-2">
                <p className="text-[16px] text-black font-medium">
                  Product show per page: {data?.data?.length}
                </p>
                <CustomPagination
                  length={data?.data?.length}
                  page={page}
                  setPage={setPage}
                  pagination={data?.meta?.pagination}
                />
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

export default FreeDesign;
