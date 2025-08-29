import Image from "next/image";
import React from "react";

const Filter = () => {
  return (
    <section className="">
      <p className="text-primary font-semibold mt-[31px] text-center lg:hidden">
        Products Review
      </p>
      <div className="border border-1 border-[#D9D9D9] bg-[#fafafa] py-[22px] pl-[29px] lg:pl-[120px] pr-[34px] lg:pr-[130px] mt-[15px] flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Image
            src="/images/services/sort.svg"
            alt="sort"
            height={19}
            width={25}
          />
          <p className="text-primary font-semibold">Sort : Relevance</p>
        </div>
        <div className="flex items-center gap-2">
          <Image
            src="/images/services/filter.svg"
            alt="sort"
            height={20}
            width={20}
          />
          <p className="text-primary font-semibold">Filter: All Stars</p>
        </div>
      </div>
    </section>
  );
};

export default Filter;
