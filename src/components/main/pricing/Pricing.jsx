import BannerImg from "@/assets/webp/price-banner.webp";
import SpOfImg from "@/assets/webp/special-offer-img.webp";
import FeaturesImg from "@/assets/webp/key-features.webp";
import Image from "next/image";
import PricingTab from "@/components/core/pricingTab/PricingTab";
import Link from "next/link";
import ArrowSvg from "@/assets/svg/arrow-btn-icon.svg";
import PlaceOrder from "../home/placeOrder/PlaceOrder";

function Pricing() {
  return (
    <div>
      <section className="bg-[#CFE1F5] overflow-hidden">
        <div className="flex justify-start pt-[30px] max-lg:justify-center max-lg:py-[40px]">
          <Image
            alt="Prices"
            src={BannerImg}
            width={566}
            height={366}
            className="max-xl:w-[400px] max-lg:hidden"
          />
          <div className="max-w-[750px] ml-[150px] mt-[60px] max-2xl:ml-[60px] max-xl:mt-[30px] max-lg:mt-0 max-lg:ml-0 max-lg:text-center max-lg:px-[20px]">
            <h1 className="text-[50px] text-primary font-extrabold capitalize leading-normal mb-[5px] max-xl:text-[32px]">
              Prices
            </h1>
            <p className="text-[16px] text-[#676767] leading-[26px] font-normal tracking-[0.32px]">
              Explore iDIGITIZE4U’s pricing plans for custom embroidery
              digitizing and vector tracing services. We offer competitive rates
              to fit your budget, ensuring top-quality results. Have questions?
              Contact us anytime at 855-344-4872.
            </p>
          </div>
        </div>
      </section>
      <section className="py-[80px] px-[10px] overflow-hidden max-lg:py-[40px]">
        <div className="max-w-[1400px] mx-auto">
          <h2 className="text-primary text-[45px] font-extrabold leading-tight text-center mb-[40px] max-lg:text-[25px] max-lg:mb-[30px]">
            Discover Affordable Digitizing Pricing at iDIGITIZE4U
          </h2>
          <PricingTab />
        </div>
      </section>
      <section className="bg-[#0E6ACE] py-[38px] px-[10px] overflow-hidden">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-12 gap-[24px] max-md:gap-x-0 max-md:gap-y-[20px] items-center">
            <div className="col-span-6 max-md:col-span-12 max-md:px-[20px]">
              <Image
                alt="Special Offer"
                src={SpOfImg}
                width={455}
                height={448}
                className="mx-auto"
              />
            </div>
            <div className="col-span-6 max-md:col-span-12">
              <div className="max-w-[440px]">
                <p className="text-[16px] text-white font-bold uppercase mb-[10px]">
                  Special Offer
                </p>
                <h2 className="text-white text-[50px] font-extrabold leading-tight max-lg:text-[25px]">
                  Start Your Project Today!
                </h2>
                <p className="text-white text-[16px] font-semibold mt-[10px] mb-[30px] max-lg:mb-[20px]">
                  Take the first step toward stunning embroidery with
                  iDIGITIZE4U. Order now and experience our expert services!
                </p>
                <Link
                  href="#"
                  className="inline-flex gap-x-[6px] items-center hover:scale-[1.1] transition duration-200 ease-out"
                >
                  <span className="text-primary font-plusJakartaSans text-[16px] max-lg:text-[10px] font-bold bg-white py-[10px] px-[25px] rounded-full max-md:px-[16px] max-md:py-[8px]">
                    ORDER NOW
                  </span>
                  <span>
                    <Image
                      alt="ArrowSvg"
                      src={ArrowSvg}
                      width={52}
                      height={52}
                      className="max-lg:w-[40px] max-lg:h-[40px] max-md:hidden"
                    />
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      <PlaceOrder />
      <section className="py-[60px] overflow-hidden max-lg:py-[40px]">
        <div className="">
          <div className="grid grid-cols-12 gap-[24px] max-md:gap-x-0 max-md:gap-y-[20px] items-center">
            <div className="col-span-6 max-lg:col-span-12 max-lg:order-2">
              <div className="flex justify-end max-lg:block max-lg:px-[10px]">
                  <div className="max-w-[650px] max-lg:max-w-full">
                    <h2 className="text-[50px] text-accent font-extrabold mb-[40px] max-lg:text-[25px] max-md:mb-[24px]">
                      Key Features
                    </h2>
                    <div className="grid grid-cols-12 gap-[20px] max-md:gap-x-0 max-md:gap-y-[20px]">
                      <div className="col-span-6 max-md:col-span-12">
                        <p className="relative text-[16px] text-black font-medium leading-normal pl-[30px] before:absolute before:top-1 before:left-0 before:content-[url(/images/checkmark.svg)]">
                          Custom Embroidery Digitizing: Tailored designs for
                          logos, patches, and mor.
                        </p>
                      </div>
                      <div className="col-span-6 max-md:col-span-12">
                        <p className="relative text-[16px] text-black font-medium leading-normal pl-[30px] before:absolute before:top-1 before:left-0 before:content-[url(/images/checkmark.svg)]">
                          Quick Turnaround: Delivery within 4–24 hours, depending
                          on complexity.
                        </p>
                      </div>
                      <div className="col-span-6 max-md:col-span-12">
                        <p className="relative text-[16px] text-black font-medium leading-normal pl-[30px] before:absolute before:top-1 before:left-0 before:content-[url(/images/checkmark.svg)]">
                          Available 24/7 Support: Our team is here to assist you
                          anytime.
                        </p>
                      </div>
                      <div className="col-span-6 max-md:col-span-12">
                        <p className="relative text-[16px] text-black font-medium leading-normal pl-[30px] before:absolute before:top-1 before:left-0 before:content-[url(/images/checkmark.svg)]">
                          High-Quality Results: Precision stitching with
                          close-to-close communication to ensure perfection.
                        </p>
                      </div>
                      <div className="col-span-12">
                        <p className="relative text-[16px] text-black font-medium leading-normal pl-[30px] before:absolute before:top-1 before:left-0 before:content-[url(/images/checkmark.svg)]">
                          Additional Services: Includes vector art conversion and
                          a variety of design styles available.
                        </p>
                      </div>
                    </div>
                    <p className="text-[#656262] text-[16px] font-medium leading-normal mt-[50px] max-md:mt-[24px]">Our commitment at iDIGITIZE4U is to provide the best embroidery digitizing experience with excellent customer satisfaction. Connect with us to discuss your project needs!</p>
                  </div>
              </div>
            </div>
            <div className="col-span-6 max-lg:col-span-12 max-lg:order-1">
                <div className="flex justify-end max-md:pl-[40px]">
                <Image
                alt="Special Offer"
                src={FeaturesImg}
                width={758}
                height={771}
                />
                </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Pricing;
