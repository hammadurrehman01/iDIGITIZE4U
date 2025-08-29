import React from "react";
import ChooseUsImg from "@/assets/png/choose-us.png";
import FlatSvg from "@/assets/svg/flat-rates.svg";
import FastSvg from "@/assets/svg/fast-turnaround.svg";
import DigitizingSvg from "@/assets/svg/digitizing-solution.svg";
import QualitySvg from "@/assets/svg/quality-work.svg";

import Image from "next/image";

function ChooseUs() {
  return (
    <section>
      <hr className="border-accent border-[6px]" />
      <div className="max-w-[1420px] mx-auto px-[10px] max-lg:py-[30px] overflow-x-hidden">
        <div className="grid grid-cols-12 gap-4 items-center">
          <div className="col-span-6 max-lg:col-span-12">
            <div className="max-w-[580px] max-lg:mx-auto max-lg:text-center">
              <h2
                data-aos="fade-right"
                data-aos-easing="ease-out-cubic"
                data-aos-duration="1000"
                className="text-primary text-[50px] max-lg:text-[25px] font-extrabold capitalize"
              >
                why choose us
              </h2>
              <p
                data-aos="fade-right"
                data-aos-easing="ease-out-cubic"
                data-aos-duration="1000"
                className="text-[#504E4E] text-[16px] font-normal leading-[28px] py-[20px]"
              >
                If you are looking for trustworthy digitizing services at a fast
                turn around rate with flat rates, iDIGITIZE4U is the top
                solution. Be our partner and experience the magic of inspiring
                digitizing services. We understand the need of delivering the
                orders on time. Our commitment to furnishing tasks on time helps
                us stand reputable in the market.
              </p>
              <p
                data-aos="fade-right"
                data-aos-easing="ease-out-cubic"
                data-aos-duration="1000"
                className="text-[#504E4E] text-[16px] font-no leading-[28px]"
              >
                At iDIGITIZE4U we also ensure in offering customized digitizing
                options to our clients as per their requirements. Our commitment
                to offering a wide range of services even at customize options
                help us in making a reputable position in the market.
              </p>
            </div>
          </div>
          <div className="col-span-6 max-lg:hidden">
            <div
              data-aos="fade-left"
              data-aos-easing="ease-out-cubic"
              data-aos-duration="1000"
            >
              <Image
                alt="ChooseUsImg"
                src={ChooseUsImg}
                width={713}
                height={676}
                className=""
              />
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 items-center py-[15px] max-md:mt-[20px] max-md:w-[250px] max-md:mx-auto">
          <div className="col-span-6 max-lg:col-span-12">
            <div className="flex max-md:flex-col max-md:gap-y-[20px] justify-center gap-x-[60px]">
              <div
                data-aos="fade-right"
                data-aos-easing="ease-out-cubic"
                data-aos-duration="1000"
                className="inline-flex items-center gap-[19px]"
              >
                <Image
                  alt="FlatSvg"
                  src={FlatSvg}
                  width={76}
                  height={76}
                  className="w-[49px] h-[49px]"
                />
                <h3 className="text-[#504E4E] text-[16px] font-medium uppercase leading-[24px]">
                  Flat <br className="max-md:hidden" /> rates
                </h3>
              </div>
              <div
                data-aos="fade-right"
                data-aos-easing="ease-out-cubic"
                data-aos-duration="1000"
                className="inline-flex items-center gap-[19px]"
              >
                <Image
                  alt="FastSvg"
                  src={FastSvg}
                  width={76}
                  height={76}
                  className="w-[49px] h-[49px]"
                />
                <h3 className="text-[#504E4E] text-[16px] font-medium uppercase leading-[24px]">
                  Fast <br className="max-md:hidden" /> turnaround
                </h3>
              </div>
              <div
                data-aos="fade-right"
                data-aos-easing="ease-out-cubic"
                data-aos-duration="1000"
                className="inline-flex items-center gap-[19px]"
              >
                <Image
                  alt="DigitizingSvg"
                  src={DigitizingSvg}
                  width={76}
                  height={76}
                  className="w-[49px] h-[49px]"
                />
                <h3 className="text-[#504E4E] text-[16px] font-medium uppercase leading-[24px]">
                  Customized <br className="max-md:hidden" /> digitizing{" "}
                  <br className="max-md:hidden" /> solution
                </h3>
              </div>
              <div
                data-aos="fade-right"
                data-aos-easing="ease-out-cubic"
                data-aos-duration="1000"
                className="inline-flex items-center gap-[19px]"
              >
                <Image
                  alt="QualitySvg"
                  src={QualitySvg}
                  width={76}
                  height={76}
                  className="w-[49px] h-[49px]"
                />
                <h3 className="text-[#504E4E] text-[16px] font-medium uppercase leading-[24px]">
                  Quality <br className="max-md:hidden" /> work
                </h3>
              </div>
            </div>
          </div>
          <div className="col-span-6 max-lg:col-span-12">
            <div className="flex max-md:flex-col max-md:gap-y-[20px] justify-center gap-x-[60px]"></div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ChooseUs;
