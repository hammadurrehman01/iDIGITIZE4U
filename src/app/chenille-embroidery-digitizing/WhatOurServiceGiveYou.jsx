import { Tabs, TabsContent, TabsList, TabsTrigger } from "@radix-ui/react-tabs";
import Image from "next/image";
import React from "react";

const WhatOurServiceGiveYou = ({ heading, subHeading }) => {
  return (
    <section className="w-full bg-primary pl-[29px] lg:px-[200px] pr-[26px] pt-[47px] lg:pt-[83px] pb-[19px] lg:pb-[75px]">
      <div className="text-white">
        <h2 className="text-[20px] lg:text-[45px] lg:text-center font-bold lg:font-extrabold ">
          {heading}
        </h2>
        <p className="italic font-normal lg:text-center text-[20px] mt-2">
          {subHeading}
        </p>
      </div>

      <div className="xl:pl-[79px] xl:pr-[102px] xl:pb-[70px] pt-[25px] xl:pt-[32px]">
        <div className="bg-[#1D1729] rounded-[40px] px-4 xl:px-[60px] py-4 lg:pt-[45px] lg:pb-[40px] flex flex-col xl:flex-row items-center gap-3 xl:gap-20">
          <div className="text-white w-full xl:w-1/2">
            <h3 className="text-[30px] font-semibold text-center xl:text-left">
              Custom Chenille Embroidery Digitizing Service
            </h3>
            <p className="mt-2 xl:mt-[30px] text-center xl:text-left xl:text-base text-[13px]">
              Need a unique and creative chenille embroidery digitizing service
              tailoring to your preferences? We owe our success to our
              professional squads, who work relentlessly to provide you with the
              best digital work. Also, we procured embroidery machines, so we
              can't compromise on quality. If you want to choose customized
              services, we give you complete control, ranging from color designs
              to file formats.
            </p>
          </div>
          <div className="w-full xl:w-1/2 ">
            <Image
              src="/images/services/chenille-tab-image.svg"
              alt="vector-art"
              height={564}
              width={282}
              className="w-full rounded-[40px] object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhatOurServiceGiveYou;
