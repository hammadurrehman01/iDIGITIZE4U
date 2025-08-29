"use client";

import BannerImg from "@/assets/webp/aboutus-banner.webp";
import AboutImg from "@/assets/png/about-img.png";
import LogoImg from "@/assets/svg/about-logo.svg";
import AboutIcon1Svg from "@/assets/svg/about-icon1.svg";
import AboutIcon2Svg from "@/assets/svg/about-icon2.svg";
import AboutIcon3Svg from "@/assets/svg/about-icon3.svg";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/primaryTabs";
import Image from "next/image";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";

function AboutUs() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.5,
  });
  return (
    <div>
      <section className="bg-[#CFE1F5] overflow-hidden">
        <div className="flex justify-start pt-[30px] max-lg:justify-center max-lg:py-[40px]">
          <Image
            alt="About us"
            src={BannerImg}
            width={566}
            height={366}
            className="max-xl:w-[400px] max-lg:hidden"
          />
          <div className="max-w-[750px] ml-[150px] mt-[60px] max-2xl:ml-[60px] max-xl:mt-[30px] max-lg:mt-0 max-lg:ml-0 max-lg:text-center max-lg:px-[20px]">
            <h1 className="text-[50px] text-primary font-extrabold capitalize leading-normal mb-[5px] max-xl:text-[32px]">
              About us
            </h1>
            <p className="text-[16px] text-[#676767] leading-[26px] font-normal tracking-[0.32px]">
              Discover the passionate team at iDIGITIZE4U, dedicated to
              delivering exceptional custom embroidery digitizing and vector
              tracing services. With years of expertise, we’re here to bring
              your creative vision to life. Learn more about our journey and
              values at About Us. Have questions? Contact us anytime at
              855-344-4872
            </p>
          </div>
        </div>
      </section>
      <section className="px-[10px]">
        <div className="max-w-[1400px] mx-auto py-[80px] max-lg:py-[40px]">
          <div className="grid grid-cols-12 gap-[40px] max-lg:gap-0 items-center">
            <div className="col-span-6 max-lg:col-span-12">
              <Image
                src={AboutImg}
                alt="AboutImg"
                width={668}
                height={516}
                className="mx-auto"
              />
            </div>
            <div className="col-span-6 max-lg:col-span-12">
              <div>
                <h2 className="text-[40px] text-black font-bold leading-tight max-lg:text-[26px] max-lg:pt-[20px]">
                  Crafting Digital Excellence with Passion
                </h2>
                <p className="text-[18px] text-[#6C6A72] font-normal leading-[24px] mt-[20px] max-lg:text-[16px]">
                  At iDIGITIZE4U, we turn your creative ideas into reality
                  through top-notch embroidery digitizing services, vector art
                  services, and more. With over a decade of experience, we’re a
                  trusted partner for businesses and individuals looking to
                  bring their designs to life with precision and quality.
                </p>
                <div className="mt-[20px]">
                  <Tabs defaultValue="0" className="">
                    <TabsList className="flex justify-start mb-[20px]">
                      <TabsTrigger value="0">Our Mission</TabsTrigger>
                      <TabsTrigger value="1">Our Vision</TabsTrigger>
                    </TabsList>
                    <TabsContent value="0">
                      <p className="text-[18px] text-[#6C6A72] font-normal leading-[24px] max-lg:text-[16px]">
                        At iDIGITIZE4U, we turn your creative ideas into reality
                        through top-notch embroidery digitizing services, vector
                        art services, and more. With over a decade of
                        experience, we’re a trusted partner for businesses and
                        individuals looking to bring their designs to life with
                        precision and quality.
                      </p>
                    </TabsContent>
                    <TabsContent value="1">
                      <div>Our Vision</div>
                    </TabsContent>
                  </Tabs>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section
        ref={ref}
        className="bg-[#1D1729] py-[100px] px-[10px] max-lg:py-[40px]"
      >
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-12 gap-[40px] max-lg:gap-0 items-center">
            <div className="col-span-5 max-lg:col-span-12 max-lg:text-center max-lg:pb-[40px]">
              <div>
                <Image
                  alt="LogoImg"
                  src={LogoImg}
                  width={204}
                  height={67}
                  className="max-lg:mx-auto"
                />
                <h2 className="text-[#F4F2F9] text-[40px] font-bold leading-tight mt-[30px] max-xl:text-[26px]">
                  Proven Results, Trusted by Thousands
                </h2>
                <button className="text-[16px] font-semibold text-white bg-[#0E6ACE] py-[12px] px-[30px] rounded-[12px] mt-[24px] hover:bg-accent transition-all">
                  Discover More
                </button>
              </div>
            </div>
            <div className="col-span-7 max-lg:col-span-12">
              <div className="flex justify-start items-center gap-[30px] max-lg:gap-[20px] max-lg:justify-center max-sm:flex-col">
                <div className="w-[202px] relative text-center pt-[40px]">
                  <div className="bg-[#ffffff0d] border-[1px] border-[#ffffff26] pt-[90px] pb-[32px] rounded-[20px]">
                    <Image
                      alt="AboutIcon1Svg"
                      src={AboutIcon1Svg}
                      width={118}
                      height={118}
                      className="mx-auto absolute top-0 left-0 right-0"
                    />
                    <h3 className="text-[40px] font-bold text-[#F4F2F9]">
                      +{inView ? <CountUp end={140} duration={3} /> : 0}%
                    </h3>
                    <p className="text-[16px] font-medium text-[#F4F2F9]">
                      Conversation Rate
                    </p>
                  </div>
                </div>
                <div className="w-[202px] relative text-center pt-[40px]">
                  <div className="bg-[#ffffff0d] border-[1px] border-[#ffffff26] pt-[90px] pb-[32px] rounded-[20px]">
                    <Image
                      alt="AboutIcon2Svg"
                      src={AboutIcon2Svg}
                      width={118}
                      height={118}
                      className="mx-auto absolute top-0 left-0 right-0"
                    />
                    <h3 className="text-[40px] font-bold text-[#F4F2F9]">
                      {inView ? <CountUp end={87} duration={3} /> : 0}K
                    </h3>
                    <p className="text-[16px] font-medium text-[#F4F2F9]">
                      Happy Customer
                    </p>
                  </div>
                </div>
                <div className="w-[202px] relative text-center pt-[40px]">
                  <div className="bg-[#ffffff0d] border-[1px] border-[#ffffff26] pt-[90px] pb-[32px] rounded-[20px]">
                    <Image
                      alt="AboutIcon3Svg"
                      src={AboutIcon3Svg}
                      width={118}
                      height={118}
                      className="mx-auto absolute top-0 left-0 right-0"
                    />
                    <h3 className="text-[40px] font-bold text-[#F4F2F9]">
                      +{inView ? <CountUp end={50} duration={3} /> : 0}K
                    </h3>
                    <p className="text-[16px] font-medium text-[#F4F2F9]">
                      Digitizing services
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-[#0E6ACE] py-[100px] px-[10px] max-lg:py-[40px]">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-12 gap-[40px] max-lg:gap-0 items-center">
            <div className="col-span-6 max-lg:col-span-12 max-lg:text-center max-lg:pb-[40px]"></div>
            <div className="col-span-6 max-lg:col-span-12">
              <div>
                <span className="text-white text-[14px] font-semibold uppercase">
                  Our Benefit
                </span>
                <h2 className="text-white text-[40px] font-bold leading-tight max-xl:text-[26px]">
                  Ready to Bring Your Designs to Life?
                </h2>
                <p className="text-white text-[18px] font-normal mt-[10px] mb-[20px] max-xl:text-[16px]">
                  Experience the iDIGITIZE4U difference with our fast,
                  high-quality services. Get a 24-hour turnaround for just $50
                  extra and see why our clients love us. Here’s what we can do
                  for you:
                </p>
                <div className="flex justify-start items-center gap-[12px] mt-[15px]">
                  <div>
                    <span className="inline-block text-[#0E6ACE] text-[26px] font-semibold rounded-full bg-white w-[69px] h-[69px] text-center py-[15px]">
                      01
                    </span>
                  </div>
                  <div>
                    <h3 className="text-white text-[16px] font-semibold">
                      Logo Digitizing
                    </h3>
                    <p className="text-white text-[16px] font-normal">
                      Perfect for branding on apparel or promotional items.
                    </p>
                  </div>
                </div>
                <div className="flex justify-start items-center gap-[12px] mt-[15px]">
                  <div>
                    <span className="inline-block text-[#0E6ACE] text-[26px] font-semibold rounded-full bg-white w-[69px] h-[69px] text-center py-[15px]">
                      02
                    </span>
                  </div>
                  <div>
                    <h3 className="text-white text-[16px] font-semibold">
                      Custom Patches & Caps
                    </h3>
                    <p className="text-white text-[16px] font-normal">
                      Add a unique touch with our custom patches.
                    </p>
                  </div>
                </div>
                <div className="flex justify-start items-center gap-[12px] mt-[15px]">
                  <div>
                    <span className="inline-block text-[#0E6ACE] text-[26px] font-semibold rounded-full bg-white w-[69px] h-[69px] text-center py-[15px]">
                      03
                    </span>
                  </div>
                  <div>
                    <h3 className="text-white text-[16px] font-semibold">
                      Text Digitizing
                    </h3>
                    <p className="text-white text-[16px] font-normal">
                      Make your words pop with beautifully digitized text.
                    </p>
                  </div>
                </div>
                <div className="flex justify-start items-center gap-[12px] mt-[15px]">
                  <div>
                    <span className="inline-block text-[#0E6ACE] text-[26px] font-semibold rounded-full bg-white w-[69px] h-[69px] text-center py-[15px]">
                      04
                    </span>
                  </div>
                  <div>
                    <h3 className="text-white text-[16px] font-semibold">
                      Logo Designing
                    </h3>
                    <p className="text-white text-[16px] font-normal">
                      Showcase your logo with asthetic designing.
                    </p>
                  </div>
                </div>
                <div className="flex justify-start items-center gap-[12px] mt-[15px]">
                  <div>
                    <span className="inline-block text-[#0E6ACE] text-[26px] font-semibold rounded-full bg-white w-[69px] h-[69px] text-center py-[15px]">
                      05
                    </span>
                  </div>
                  <div>
                    <h3 className="text-white text-[16px] font-semibold">
                      Vector Tracing
                    </h3>
                    <p className="text-white text-[16px] font-normal">
                      Turn your raster image into a colorful vector tracing
                      image.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default AboutUs;
