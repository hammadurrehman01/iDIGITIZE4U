"use client";

import React, { useState } from "react";
import Ratings from "./Ratings";
import Testimonial from "./Testimonial";
import BannerImg from "@/assets/webp/testimonial-banner.webp";
import CustomBanner from "@/components/services/common/CustomBanner";
import { useInfiniteQuery } from "@tanstack/react-query";
import { getReviews } from "@/services/reviews";
import Image from "next/image";
import CustomDropdown from "@/components/ui/customDropdown";

export default function ReviewsPageWrapper() {
  const [ratingSort, setRatingSort] = useState("recently");

  const {
    data: reviewsData,
    error,
    fetchNextPage,
    hasNextPage,
    isFetching,
    isFetchingNextPage,
    status,
  } = useInfiniteQuery({
    queryKey: ["getReviews", {sort: ratingSort }],
    queryFn: (e) =>
      getReviews({
        pageParam: e.pageParam,
        sort: ratingSort,
      }),
    initialPageParam: 1,
    getNextPageParam: (lastPage, pages) => {
      return lastPage.response.meta.pagination.current_page ==
        lastPage.response.meta.pagination.last_page
        ? null
        : lastPage.response.meta.pagination.current_page + 1;
    },
    suspense: true,
    refetchOnWindowFocus: false,
  });

  const options = [
    { value: "recently", label: "Most Recently" },
    { value: "relevant", label: "Most Relevant" },
  ];

  return (
    <div>
      <CustomBanner
        BannerImg={BannerImg}
        heading="Reviews"
        description="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt "
      />
      <Ratings data={reviewsData?.pages[0]?.response?.summary} />
      <div className="">
        <div className="border border-1 border-[#D9D9D9] bg-[#fafafa] py-[22px] pl-[29px] lg:pl-[120px] pr-[34px] lg:pr-[130px] mt-[15px] flex items-center justify-end">
          <div className="flex items-center justify-end gap-2">
            <Image
              className="-mr-3"
              src="/images/services/sort.svg"
              alt="sort"
              height={19}
              width={25}
            />
            <CustomDropdown
              selected={ratingSort}
              onSelect={setRatingSort}
              className="!border-none ml-2 p-0 text-primary font-semibold !text-xl !gap-3"
              options={options}
            />
          </div>
        </div>
      </div>

      <div className="lg:pl-[135px] pl-[31px] lg:pr-[130px] pr-[23px] py-[42px]">
        {reviewsData.pages.map((group, i) => (
          <React.Fragment key={i}>
            {group.response.data.length == 0 ? (
              <p>No data found</p>
            ) : (
              group.response.data.map((item, i2) => (
                <React.Fragment key={i2}>
                  <Testimonial {...item} />
                </React.Fragment>
              ))
            )}
          </React.Fragment>
        ))}

        <div className="text-center pt-[20px] ">
          {hasNextPage ? (
            <button
              onClick={() => fetchNextPage()}
              disabled={!hasNextPage || isFetchingNextPage}
              className="text-secondary text-[1rem] font-montserrat font-medium px-[24px] py-[8px] border-[1px] border-secondary rounded-full hover:shadow-lg cursor-pointer"
            >
              {isFetchingNextPage ? "Loading more..." : "See More"}
            </button>
          ) : (
            <></>
          )}
        </div>
      </div>
    </div>
  );
}
