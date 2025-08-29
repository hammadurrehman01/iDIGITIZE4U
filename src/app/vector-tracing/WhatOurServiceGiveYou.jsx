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
              Vector art
            </h3>
            <p className="mt-2 xl:mt-[30px] text-center xl:text-left xl:text-base text-[13px]">
              At iDIGITIZE4U, we understand the importance of graphics in
              improving your brand reputation. Our{" "}
              <strong className="fonr-semibold">vector art services</strong>{" "}
              offer meticulously created logos to convey your brand voice and
              strengthen your presence. Using graphics, you can add aesthetics
              and uniqueness to your brand presence, giving you leverage to stay
              ahead of the curve.
            </p>
          </div>
          <div className="w-full xl:w-1/2 ">
            <Image
              src="/images/services/vector-art.png"
              alt="vector-art"
              height={564}
              width={282}
              className="w-full rounded-[40px] h-[202px] object-cover"
            />
          </div>
        </div>
        <div className="bg-[#1D1729] rounded-[40px] mt-[32px] px-4 xl:px-[60px] py-4 lg:pt-[45px] lg:pb-[40px] flex flex-col xl:flex-row-reverse items-center gap-3 xl:gap-20">
          <div className="text-white w-full xl:w-1/2">
            <h3 className="text-[30px] font-semibold text-center xl:text-left">
              Vector Art Conversion
            </h3>
            <p className="mt-2 xl:mt-[30px] text-center xl:text-left xl:text-base text-[13px]">
              Vector art conversion is gaining popularity as it offers multiple
              advantages to businesses. Encompassing features like high
              scalability, crisp edges, finest print quality, and versatility,
              color conversion gives a professional appearance to business.
              Often, the software is used for performing vector art conversions.
              Still, it cannot compete with human intelligence regarding color
              separation, size adjustments, stitch count reduction, etc. At iDIGITIZE4U, our digitizer understands each aspect of
              successful vector conversion and works diligently to offer you the
              best results. Give us a chance to improve your brand, Pearce,
              across distinct platforms.
            </p>
          </div>
          <div className="w-full xl:w-1/2 ">
            <Image
              src="/images/services/vector-art-conversion.png"
              alt="vector-art"
              height={564}
              width={282}
              className="w-full rounded-[40px] h-[202px] object-cover"
            />
          </div>
        </div>{" "}
        <div className="bg-[#1D1729] rounded-[40px] mt-[32px] px-4 xl:px-[60px] py-4 lg:pt-[45px] lg:pb-[40px] flex flex-col xl:flex-row items-center gap-3 xl:gap-20">
          <div className="text-white w-full xl:w-1/2">
            <h3 className="text-[30px] font-semibold text-center xl:text-left">
            Raster to Vector Conversion
            </h3>
            <p className="mt-2 xl:mt-[30px] text-center xl:text-left xl:text-base text-[13px]">
              Are you tired of pixelated graphics? Our raster to vector services
              are here to rescue this unsettling issue. Converting images can
              result in losing the quality, formats, and pixels, which can be
              kicked off by vectorizing your pictures. iDIGITIZE4U is the
              ultimate solution to help you overcome all these challenges.
              Embroidery digitizing demands precision, and we do. Our artwork
              speaks to our professionals and experts in digitizing.
              <br />
              <em>
                Don't set yourself for less when we are here to give you the
                best!{" "}
              </em>
            </p>
          </div>
          <div className="w-full xl:w-1/2 ">
            <Image
              src="/images/services/raster-art-conversion.png"
              alt="vector-art"
              height={564}
              width={282}
              className="w-full rounded-[40px] h-[202px] object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhatOurServiceGiveYou;
