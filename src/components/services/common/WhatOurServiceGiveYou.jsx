import { Tabs, TabsContent, TabsList, TabsTrigger } from "@radix-ui/react-tabs";
import Image from "next/image";
import React from "react";

const WhatOurServiceGiveYou = ({
  service_name,
  heading,
  subHeading,
  tab_title_one,
  tab_text_one,
  tab_image_one,
  tab_title_two,
  tab_text_two,
  tab_image_two,
  tab_title_three,
  tab_text_three,
  tab_image_three,
  tab_title_four,
  tab_text_four,
  tab_image_four,
}) => {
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

      <div>
        <div className="bg-white rounded-[40px] mt-7">
          <Tabs defaultValue="0" className="">
            <TabsList className="pt-[21px] px-[27px] font-semibold lg:text-lg flex flex-col lg:flex-row items-center lg:gap-[22px] lg:pl-[41px] lg:pt-[39px] lg:pb-[41px] ">
              <div className="flex flex-col sm:flex-row items-center gap-4">
                <TabsTrigger
                  className="bg-[#F4F2F9] data-[state=active]:bg-[#1D1729] data-[state=active]:text-white text-center rounded-[20px] px-10 py-2.5 lg:py-[21px]"
                  value="0"
                >
                  {tab_title_one}
                </TabsTrigger>
                <TabsTrigger
                  className="bg-[#F4F2F9] data-[state=active]:bg-[#1D1729] data-[state=active]:text-white  text-center rounded-[20px] px-10 py-2.5 lg:py-[21px]  sm:mt-0 relative"
                  value="1"
                >
                  {tab_title_two}
                </TabsTrigger>
              </div>
              <div className="flex flex-col sm:flex-row  items-center sm:gap-4">
                {service_name !== "embroidery" && (
                  <TabsTrigger
                    className="bg-[#F4F2F9] data-[state=active]:bg-[#1D1729] data-[state=active]:text-white text-center rounded-[20px] px-10 py-2.5 lg:py-[21px] mt-[19px] lg:mt-0"
                    value="2"
                  >
                    {tab_title_three}
                  </TabsTrigger>
                )}{" "}
                {service_name === "tShirt" && (
                  <TabsTrigger
                    className="bg-[#F4F2F9] data-[state=active]:bg-[#1D1729] data-[state=active]:text-white text-center rounded-[20px] px-10 py-2.5 lg:py-[21px] mt-[19px] lg:mt-0"
                    value="3"
                  >
                    Embroidery Digitizing for Sleeves
                  </TabsTrigger>
                )}{" "}
              </div>
              <div className="flex  flex-col sm:flex-row  items-center sm:gap-4">
                {service_name === "patches" && (
                  <>
                    <TabsTrigger
                      className="bg-[#F4F2F9] data-[state=active]:bg-[#1D1729] data-[state=active]:text-white text-center rounded-[20px] px-10 py-2.5 lg:py-[21px] mt-[19px] lg:mt-0"
                      value="3"
                    >
                      Pvc Patches
                    </TabsTrigger>{" "}
                    <TabsTrigger
                      className="bg-[#F4F2F9] data-[state=active]:bg-[#1D1729] data-[state=active]:text-white text-center rounded-[20px] px-10 py-2.5 lg:py-[21px] mt-[19px] lg:mt-0"
                      value="4"
                    >
                      Printed Patches
                    </TabsTrigger>
                  </>
                )}
              </div>
            </TabsList>

            <TabsContent value="0" className="flex flex-col lg:flex-row">
              <div className="bg-[#1D1729] w-full mt-[19px] lg:mt-0 rounded-[40px] pl-[18px] pr-[21px] pt-[27px] pb-[19px] text-white flex flex-col lg:flex-row  items-center lg:gap-[129px] lg:pl-[80px] lg:pt-[76px] lg:pr-[60px] lg:pb-[87px]">
                <div className="lg:w-1/2">
                  <h1 className="font-semibold text-[20px] lg:font-bold lg:text-[30px]">
                    {tab_title_one}
                  </h1>
                  <p
                    className="text-[14px] font-light mt-4 lg:text-base lg:w-[387px] tab_text_one"
                    dangerouslySetInnerHTML={{ __html: tab_text_one }}
                  />
                </div>
                <div className="lg:w-1/2">
                  <Image
                    src={tab_image_one}
                    alt="footer-banner"
                    height={1000}
                    width={1000}
                    className="w-full mt-[19px] rounded-[40px]"
                  />
                </div>
              </div>
            </TabsContent>

            <TabsContent value="1" className="flex flex-col lg:flex-row">
              <div className="bg-[#1D1729] w-full  mt-[19px] lg:mt-0 rounded-[40px] pl-[18px] pr-[21px] pt-[27px] pb-[19px] text-white flex flex-col lg:flex-row items-center lg:gap-[129px] lg:pl-[80px] lg:pt-[76px] lg:pr-[60px] lg:pb-[87px]">
                <div className="lg:w-1/2">
                  <h1 className="font-semibold text-[20px] lg:font-bold lg:text-[30px]">
                    {tab_title_two}
                  </h1>
                  <p className="text-[14px] lg:w-[387px] font-light mt-4 lg:text-base">
                    {tab_text_two}
                  </p>
                </div>
                <div className="lg:w-1/2">
                  <Image
                    src={tab_image_two}
                    alt="footer-banner"
                    height={1000}
                    width={1000}
                    className="w-full mt-[19px] rounded-[40px]"
                  />
                </div>
              </div>
            </TabsContent>

            <TabsContent value="2" className="flex flex-col lg:flex-row">
              <div className="bg-[#1D1729] w-full mt-[19px] lg:mt-0 rounded-[40px] pl-[18px] pr-[21px] pt-[27px] pb-[19px] text-white flex flex-col lg:flex-row items-center lg:gap-[129px] lg:pl-[80px] lg:pt-[76px] lg:pr-[60px] lg:pb-[87px]">
                <div className="lg:w-1/2">
                  <h1 className="font-semibold text-[20px] lg:font-bold lg:text-[30px]">
                    {tab_title_three}
                  </h1>
                  <p className="text-[14px] lg:w-[387px] font-light mt-4 lg:text-base">
                    {tab_text_three}
                  </p>
                </div>
                <div className="lg:w-1/2">
                  <Image
                    src={tab_image_three}
                    alt="footer-banner"
                    height={1000}
                    width={1000}
                    className="w-full mt-[19px] rounded-[40px]"
                  />
                </div>
              </div>
            </TabsContent>

            {/* For TShirt service */}

            {service_name === "tShirt" && (
              <TabsContent value="3" className="flex flex-col lg:flex-row">
                <div className="bg-[#1D1729] w-full mt-[19px] lg:mt-0 rounded-[40px] pl-[18px] pr-[21px] pt-[27px] pb-[19px] text-white flex flex-col lg:flex-row items-center lg:gap-[129px] lg:pl-[80px] lg:pt-[76px] lg:pr-[60px] lg:pb-[87px]">
                  <div className="lg:w-1/2">
                    <h1 className="font-semibold text-[20px] lg:font-bold lg:text-[30px]">
                      Embroidery Digitizing for Sleeves
                    </h1>
                    <p className="text-[14px] lg:w-[387px] font-light mt-4 lg:text-base">
                      Long-sleeve embroidery placement is suitable for simple to
                      intricate artwork, lettering, and logos with a maximum
                      height of 2 to 3 inches. Depending on personal
                      preferences, long-sleeved embroidery enables more space
                      for vertical digitizing embroidery.
                    </p>
                  </div>
                  <div className="lg:w-1/2">
                    <Image
                      src="/images/services/sleeves-embroidery-design.png"
                      alt="footer-banner"
                      height={1000}
                      width={1000}
                      className="w-full mt-[19px] rounded-[40px]"
                    />
                  </div>
                </div>
              </TabsContent>
            )}

            {/* For Patches service */}
            {service_name === "patches" && (
              <>
                <TabsContent value="3" className="flex flex-col lg:flex-row">
                  <div className="bg-[#1D1729] w-full mt-[19px] lg:mt-0 rounded-[40px] pl-[18px] pr-[21px] pt-[27px] pb-[19px] text-white flex flex-col lg:flex-row items-center lg:gap-[129px] lg:pl-[80px] lg:pt-[76px] lg:pr-[60px] lg:pb-[87px]">
                    <div className="lg:w-1/2">
                      <h1 className="font-semibold text-[20px] lg:font-bold lg:text-[30px]">
                        Pvc Patches
                      </h1>
                      <p className="text-[14px] lg:w-[387px] font-light mt-4 lg:text-base">
                        PVC patches are an innovative addition to the classic
                        patchwork category. They are soft and durable and give a
                        finished look. Their durability is commendable, as these
                        patches are waterproof, flexible,and dimensional, adding
                        an elegant look to your artwork.
                      </p>
                    </div>
                    <div className="lg:w-1/2">
                      <Image
                        src="/images/services/pvc-patches.png"
                        alt="footer-banner"
                        height={1000}
                        width={1000}
                        className="w-full mt-[19px] rounded-[40px]"
                      />
                    </div>
                  </div>
                </TabsContent>
                <TabsContent value="4" className="flex flex-col lg:flex-row">
                  <div className="bg-[#1D1729] w-full mt-[19px] lg:mt-0 rounded-[40px] pl-[18px] pr-[21px] pt-[27px] pb-[19px] text-white flex flex-col lg:flex-row items-center lg:gap-[129px] lg:pl-[80px] lg:pt-[76px] lg:pr-[60px] lg:pb-[87px]">
                    <div className="lg:w-1/2">
                      <h1 className="font-semibold text-[20px] lg:font-bold lg:text-[30px]">
                        Printed Patches
                      </h1>
                      <p className="text-[14px] lg:w-[387px] font-light mt-4 lg:text-base">
                        Printed patches are known for their versatility and
                        stunning look. Unlike embroidery patches, printed
                        patches offer more space to write up details. They are
                        often used for LEAs and business promotions.
                      </p>
                    </div>
                    <div className="lg:w-1/2">
                      <Image
                        src="/images/services/printed-patches.png"
                        alt="footer-banner"
                        height={1000}
                        width={1000}
                        className="w-full mt-[19px] rounded-[40px]"
                      />
                    </div>
                  </div>
                </TabsContent>
              </>
            )}
          </Tabs>
        </div>
      </div>
    </section>
  );
};

export default WhatOurServiceGiveYou;
