import {
  get_below_div_heading,
  get_below_div_text,
  get_left_div_button_text,
  get_left_div_heading,
  get_left_div_text,
  get_right_div_heading,
  get_right_div_text,
} from "@/lib/servicesContent";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const Service = ({ brandsLogo, image_one, image_two, service_name }) => {
  return (
    <>
      {/* For Desktop */}
      <section className="hidden lg:block pl-[150px] pr-[130px] py-12 bg-white text-[#1A1A1A] font-sans">
        <div className="flex gap-[30px]">
          {/* left div */}
          <div className="w-1/2">
            <div className="bg-[#0E6ACE] rounded-xl p-4 shadow-md flex justify-between items-center relative z-0">
              <Image
                src="/images/services/fade-bg.svg"
                alt="fade"
                width={160}
                height={61}
                className="absolute -z-[1] left-2 top-24 xl:top-36"
              />
              <Image
                src="/images/services/fade-bg.svg"
                alt="fade"
                width={140}
                height={61}
                className="absolute -z-[1] left-0 top-40 xl:top-64 xxl:top-80"
              />
              <Image
                src="/images/services/fade-three.svg"
                alt="fade"
                width={251}
                height={217}
                className="absolute -z-[1] left-[280px] scale-125 bottom-[5px]"
              />
              <Image
                src={brandsLogo}
                alt="Brands Logo"
                width={640}
                height={432}
                className="object-contain"
              />
            </div>
            <div className="font-light text-[22px] mt-[42px]">
              <p
                className="text-[24px] text-primary font-normal pb-2 tracking-[0px]"
                dangerouslySetInnerHTML={{
                  __html: get_left_div_heading(service_name),
                }}
              />

              <p
                className="left-div leading-[28px] text-[#343434] text-[20px]"
                dangerouslySetInnerHTML={{
                  __html: get_left_div_text(service_name),
                }}
              ></p>
              <div className="mt-4">
                {(service_name === "cap" || service_name === "puff") && (
                  <Link
                    href="#"
                    className="text-[12px] border-2 border-[#004188] lg:text-[16px] text-primary font-bold uppercase py-[12px] px-[25px] bg-white rounded-full shadow-[2px_5px_4.8px_0px_#0B55A6] hover:shadow-xl hover:scale-[1.1] transition duration-200 ease-out"
                  >
                    Book quotation now
                  </Link>
                )}
              </div>
            </div>
          </div>
          {/* right div */}
          <div className="w-1/2">
            <p className="text-[#0E6ACE] text-[25px] pb-2">
              {get_right_div_heading(service_name)}
            </p>
            <p
              className="text-sm md:text-[22px] leading-[28px] font-light text-[#343434]"
              dangerouslySetInnerHTML={{
                __html: get_right_div_text(service_name),
              }}
            />

            {/* right below div */}
            {service_name !== "tShirt" && (
              <div className="flex items-center gap-5 mt-[87px]">
                {/* left div of the right below div */}
                <div className="lg:w-1/2">
                  {/* top div of the left div of the right below div */}
                  <div className="bg-white drop-shadow-lg pl-[26px] pr-[24px] pt-[25px] pb-[20px] rounded-[10px]">
                    <p>120k+ Satisfied Client</p>
                    <div className="flex items-center space-x-[-20px]">
                      <Image
                        src="/images/services/user-client-avatar.svg"
                        alt="Client"
                        width={69}
                        height={32}
                        className="rounded-full -mx-1"
                      />
                      <Image
                        src="/images/services/user-client-avatar.svg"
                        alt="Client"
                        width={69}
                        height={32}
                        className="rounded-full -mx-1"
                      />
                      <Image
                        src="/images/services/user-client-avatar.svg"
                        alt="Client"
                        width={69}
                        height={32}
                        className="rounded-full -mx-1"
                      />
                      <Image
                        src="/images/services/plus-with-border.svg"
                        alt="Client"
                        width={69}
                        height={32}
                        className="rounded-full -mx-1"
                      />
                    </div>
                  </div>
                  {/* bottom div of the left div of the right below div */}
                  <div className="bg-[#0E6ACE] rounded-xl pt-[61px] pb-[96px] pl-[17px] pr-[10px] mt-10 flex items-center justify-center">
                    <Image
                      src={image_one}
                      alt="Brand Logo"
                      width={263}
                      height={60}
                      className="object-contain"
                    />
                  </div>
                </div>
                {/* right div of the right below div */}
                <div className="bg-black self-end pt-[100px] pb-[67px] rounded-xl text-white flex flex-col gap-2 text-center relative">
                  <Image
                    src={image_two}
                    alt="Brand Logo"
                    width={518}
                    height={350}
                    className=""
                  />
                  <Image
                    src="/images/services/view-more-button.svg"
                    alt="View More Logo"
                    width={148}
                    height={148}
                    className="absolute -top-20 left-1/2 -translate-x-1/2"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
        <div className="flex flex-col md:flex-row gap-10 items-start">
          {/* Left Column (Logos) */}

          {/* Right Column (Text) */}
          <div className="w-full mt-[42px]">
            {service_name === "embroidery" && (
              <p className="text-[#0E6ACE] text-center text-base lg:text-[25px] font-semibold">
                Why Embroidery Digitizing
              </p>
            )}
            {service_name !== "vector" && (
              <p
                className={`${
                  service_name === "logo"
                    ? "text-[22px]"
                    : "text-[25px] font-normal text-primary"
                }  font-light text-center leading-[28px] mt-3 ${
                  service_name === "cap" && "w-[550px] mx-auto"
                }`}
                dangerouslySetInnerHTML={{
                  __html: get_below_div_text(service_name),
                }}
              />
            )}
            {service_name === "patches"  ? (
              <div className="mt-8 text-center">
                <Link
                  href="#"
                  className="text-[12px] border-2 border-[#004188] lg:text-[16px] text-primary font-bold uppercase py-[12px] px-[25px] bg-white rounded-full shadow-[2px_5px_4.8px_0px_#0B55A6] hover:shadow-xl hover:scale-[1.1] transition duration-200 ease-out"
                >
                  Book quotation now
                </Link>
              </div>
            ) : service_name === "applique" ? (
              <div className="mt-8 text-center">
                <Link
                  href="/user/order/create"
                  className="text-[12px] border-2 border-[#004188] lg:text-[16px] text-primary font-bold uppercase py-[12px] px-[25px] bg-white rounded-full shadow-[2px_5px_4.8px_0px_#0B55A6] hover:shadow-xl hover:scale-[1.1] transition duration-200 ease-out"
                >
                  Get started now
                </Link>
              </div>
            ) : service_name === "chenille" ? (
              <div className="mt-8 text-center">
                <Link
                  href="#"
                  className="text-[12px] border-2 border-[#004188] lg:text-[16px] text-primary font-bold uppercase py-[12px] px-[25px] bg-white rounded-full shadow-[2px_5px_4.8px_0px_#0B55A6] hover:shadow-xl hover:scale-[1.1] transition duration-200 ease-out"
                >
                  Get your custom quote now
                </Link>
              </div>
            ) : null}
            {service_name === "logo" && (
              <p className="text-center text-primary italic font-semibold text-[22px] mt-[22px]">
                Get our digitizing services and let your business touch the
                zenith of height.
              </p>
            )}
            {service_name === "embroidery" && (
              <div className="flex items-center justify-around mt-10 text-[#0E6ACE] font-semibold text-[25px] text-center">
                <p>
                  High-quality results <br /> Captivating appearance
                </p>
                <p>
                  Durability <br /> Branding purpose
                </p>
                <p>
                  Cost-effective <br /> Scalability
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* For Mobile */}

      <section className="pl-[25px] pr-[28px] mt-[15px] lg:hidden">
        <div className="bg-[#0E6ACE] z-0 rounded-xl p-4 shadow-md  relative">
          <Image
            src={brandsLogo}
            alt="Falcons Logo"
            width={322}
            height={218}
            className="object-contain mx-auto"
          />
          <Image
            src="/images/services/fade-bg.svg"
            alt="fade"
            width={140}
            height={61}
            className="absolute -z-[1] left-[-30] lg:left-0 top-12 lg:top-20"
          />
          <Image
            src="/images/services/fade-bg.svg"
            alt="fade"
            width={140}
            height={61}
            className="absolute -z-[1] left-0 top-28 "
          />
          <Image
            src="/images/services/fade-three.svg"
            alt="fade"
            width={251}
            height={217}
            className="absolute -z-[1] left-[30px] bottom-[5px]"
          />
        </div>
        <p className="text-[#0E6ACE] text-lg text-center mt-3">
          {get_right_div_heading(service_name)}
        </p>
        <p className="mt-5 text-base font-light text-center text-[#343434]">
          {get_right_div_text(service_name)}
        </p>
        {/* complex layout */}
        <div className="flex items-center gap-5 mt-[40px] justify-center ">
          <div>
            <div className="bg-white drop-shadow-lg pl-[20px] pr-[18px] pt-[25px] pb-[20px] rounded-[10px]">
              <p className="text-xs text-center mt-[7px]">
                120k+ Satisfied Client
              </p>
              <div className="flex items-center justify-center">
                <Image
                  src="/images/services/user-client-avatar.svg"
                  alt="Client"
                  width={33}
                  height={32}
                  className="rounded-full -mx-1"
                />
                <Image
                  src="/images/services/user-client-avatar.svg"
                  alt="Client"
                  width={33}
                  height={32}
                  className="rounded-full -mx-1"
                />
                <Image
                  src="/images/services/user-client-avatar.svg"
                  alt="Client"
                  width={33}
                  height={32}
                  className="rounded-full -mx-1"
                />
                <Image
                  src="/images/services/plus-with-border.svg"
                  alt="Client"
                  width={33}
                  height={32}
                  className="rounded-full -mx-1"
                />
              </div>
            </div>
            <div className="bg-[#0E6ACE] rounded-xl pt-[27px] pb-[50px] pl-[17px] pr-[10px] mt-[15px] flex items-center justify-center">
              <Image
                src={image_one}
                alt="Antero Logo"
                width={134}
                height={98}
                className="object-contain"
              />
            </div>
          </div>
          <div>
            <div className="bg-black self pt-[91px] pb-[86px] rounded-xl text-white flex gap-2 text-center relative">
              <Image
                src={image_two}
                alt="royal Logo"
                width={170}
                height={115}
                className=""
              />
              <Image
                src="/images/services/view-more-button.svg"
                alt="view more"
                width={64}
                height={64}
                className="absolute -top-8 left-1/2 -translate-x-1/2"
              />
            </div>
          </div>
        </div>
        <div className="font-light text-base">
          <p
            className="mt-[31px] left-div text-[#343434]"
            dangerouslySetInnerHTML={{
              __html: get_left_div_text(service_name),
            }}
          />
          <p className="text-[#0E6ACE] text-lg text-center mt-3 font-semibold">
            {get_below_div_heading(service_name)}
          </p>
          <p
            className={`${
              service_name !== "logo" && "text-primary"
            } mt-[27px] text-center`}
            dangerouslySetInnerHTML={{
              __html: get_below_div_text(service_name),
            }}
          />
          <div className="pb-12">
          {service_name === "patches" || service_name === "puff" ? (
            <div className="mt-8 text-center">
              <Link
                href="#"
                className="text-[12px] border-2 border-[#004188] lg:text-[16px] text-primary font-bold uppercase py-[12px] px-[25px] bg-white rounded-full shadow-[2px_5px_4.8px_0px_#0B55A6] hover:shadow-xl hover:scale-[1.1] transition duration-200 ease-out"
              >
                Book quotation now
              </Link>
            </div>
          ) : service_name === "applique" ? (
            <div className="mt-8 text-center">
              <Link
                href="/user/order/create"
                className="text-[12px] border-2 border-[#004188] lg:text-[16px] text-primary font-bold uppercase py-[12px] px-[25px] bg-white rounded-full shadow-[2px_5px_4.8px_0px_#0B55A6] hover:shadow-xl hover:scale-[1.1] transition duration-200 ease-out"
              >
                Get started now
              </Link>
            </div>
          ) : service_name === "chenille" ? (
            <div className="mt-8 text-center">
              <Link
                href="#"
                className="text-[12px] border-2 border-[#004188] lg:text-[16px] text-primary font-bold uppercase py-[12px] px-[25px] bg-white rounded-full shadow-[2px_5px_4.8px_0px_#0B55A6] hover:shadow-xl hover:scale-[1.1] transition duration-200 ease-out"
              >
                Get your custom quote now
              </Link>
            </div>
          ) : null}
          </div>
          {service_name === "embroidery" && (
            <div className="flex flex-col items-center justify-center mt-5 text-[#0E6ACE] font-normal text-[12px] xs:text-base">
              <p>High-quality results Captivating appearance.</p>
              <p>Durability Branding purpose.</p>
              <p>Cost-effective Scalability.</p>
            </div>
          )}
          {service_name === "logo" && (
            <p className="text-center text-primary italic font-semibold text-lg mt-[22px]">
              Get our digitizing services and let your business touch the zenith
              of height.
            </p>
          )}
        </div>
      </section>
    </>
  );
};

export default Service;
