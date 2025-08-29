import ResponsiveContainer from "@/components/layout/ResponsiveContainer";
import React from "react";

const Looking = ({ heading, subHeading, className }) => {
  return (
    <div className="pl-5 lg:pl-[145px] pr-[26px] py-[21px] pb-[53px]">
      <h3
        className={`${className} text-primary lg:text-[25px] font-extrabold text-center lg:text-left w-[250px] lg:w-full`}
      >
        {heading}
      </h3>
      <p className="italic text-center lg:text-left mt-3 lg:mt-0 font-light px-2 lg:pl-0 tracking-normal lg:text-[23.5px] lg:pr-[81px] leading-[20px] lg:leading-[28px]">
        {subHeading}
      </p>
    </div>
  );
};

export default Looking;
