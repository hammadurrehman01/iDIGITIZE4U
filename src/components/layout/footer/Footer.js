import FLogoSvg from "@/assets/svg/f-logo.svg";
import FBSvg from "@/assets/svg/fb-icon.svg";
import INSvg from "@/assets/svg/in-icon.svg";
import IGSvg from "@/assets/svg/ig-icon.svg";
import YTSvg from "@/assets/svg/yt-icon.svg";
import PYMthSvg from "@/assets/svg/pay-methods.svg";
import { FaPhoneAlt, FaPinterestP } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { FaWhatsapp } from "react-icons/fa";
import StarsSvg from "@/assets/svg/stars-icon.svg";

import Image from "next/image";
import Link from "next/link";
import { FaXTwitter } from "react-icons/fa6";

function Footer() {
  return (
    <footer className="overflow-hidden">
      <div className="bg-secondary py-[40px]">
        <div className="max-w-[1430px] px-[10px] mx-auto">
          <div className="grid grid-cols-12 gap-[20px]">
            <div className="col-span-3 max-xl:col-span-6 max-md:col-span-12">
              <div>
                <div>
                  <Image
                    alt="FLogoSvg"
                    src={FLogoSvg}
                    width={191}
                    height={75}
                    style={{ width: "auto", height: "auto" }}
                  />
                </div>
                <hr className="opacity-[0.2] mt-[15px]" />
                <p className="text-[14px] text-white font-normal mb-[40px] mt-[32px]">
                  iDIGITIZE4U is a group of professionals offering Embroidery
                  Digitizing services at amazing rates.
                  <br />
                  We take pride in 10 years of solid experience in digitizing.
                </p>
                <h3 className="text-[20px] text-white font-medium">
                  Social Connections
                </h3>
                <hr className="opacity-[0.2] mt-[25px] mb-[30px]" />
                <div className="flex items-center justify-start gap-[15px]">
                  <a
                    href="#"
                    className="hover:shadow-xl hover:scale-[1.1] transition duration-200 ease-out"
                  >
                    <Image alt="FBSvg" src={FBSvg} width={34} height={34} />
                  </a>
                  <a
                    href="#"
                    className="hover:shadow-xl hover:scale-[1.1] transition duration-200 ease-out"
                  >
                    <Image alt="INSvg" src={INSvg} width={34} height={34} />
                  </a>
                  <a
                    href="#"
                    className="hover:shadow-xl hover:scale-[1.1] transition duration-200 ease-out"
                  >
                    <Image alt="IGSvg" src={IGSvg} width={34} height={34} />
                  </a>
                  <a
                    href="#"
                    className="hover:shadow-xl hover:scale-[1.1] transition duration-200 ease-out"
                  >
                    <Image alt="YTSvg" src={YTSvg} width={34} height={34} />
                  </a>{" "}
                  <a
                    href="#"
                    className="hover:shadow-xl hover:scale-[1.1] transition duration-200 ease-out"
                  >
                    <div className="bg-primary rounded-full p-2.5">
                      <FaPinterestP color="white" />
                    </div>
                    {/* <Image alt="YTSvg" src={YTSvg} width={34} height={34} /> */}
                  </a>{" "}
                  <a
                    href="#"
                    className="hover:shadow-xl hover:scale-[1.1] transition duration-200 ease-out"
                  >
                    <div className="bg-primary rounded-full p-2.5">
                      <FaXTwitter color="white" />
                    </div>
                    {/* <Image alt="YTSvg" src={YTSvg} width={34} height={34} /> */}
                  </a>{" "}
                </div>
              </div>
            </div>
            <div className="col-span-3 max-xl:col-span-6 max-md:col-span-12">
              <div>
                <h3 className="text-[20px] font-medium text-white leading-[76px]">
                  Services
                </h3>
                <hr className="opacity-[0.2]" />
                <ul className="mt-[26px] px-[10px] ft-lk-lt list-disc list-inside list-image-[url(/images/li-icon.svg)]">
                  <li className="text-[16px] font-light text-white leading-[30px]">
                    <Link
                      href="/embroidery-digitizing"
                      className="hover:text-primary transition-all"
                    >
                      Embroidery Digitizing
                    </Link>
                  </li>
                  <li className="text-[16px] font-light text-white leading-[30px]">
                    <Link
                      href="/applique-digitizing"
                      className="hover:text-primary transition-all"
                    >
                      Applique Digitizing
                    </Link>
                  </li>
                  <li className="text-[16px] font-light text-white leading-[30px]">
                    <Link
                      href="/3d-puff-embroidery"
                      className="hover:text-primary transition-all"
                    >
                      3D Puff Digitizing
                    </Link>
                  </li>
                  <li className="text-[16px] font-light text-white leading-[30px]">
                    <Link
                      href="/chenille-embroidery-digitizing"
                      className="hover:text-primary transition-all"
                    >
                      Chenille Digitizing
                    </Link>
                  </li>
                  <li className="text-[16px] font-light text-white leading-[30px]">
                    <Link
                      href="/embroidery-patches"
                      className="hover:text-primary transition-all"
                    >
                      Embroidery Patches
                    </Link>
                  </li>
                  <li className="text-[16px] font-light text-white leading-[30px]">
                    <Link
                      href="/vector-tracing"
                      className="hover:text-primary transition-all"
                    >
                      Vector Tracing
                    </Link>
                  </li>
                  <li className="text-[16px] font-light text-white leading-[30px]">
                    <Link
                      href="/logo-digitizing"
                      className="hover:text-primary transition-all"
                    >
                      Logo Digitizing
                    </Link>
                  </li>
                  <li className="text-[16px] font-light text-white leading-[30px]">
                    <Link
                      href="/tshirt-digitizing-service"
                      className="hover:text-primary transition-all"
                    >
                      T-shirt Digitizing
                    </Link>
                  </li>
                  <li className="text-[16px] font-light text-white leading-[30px]">
                    <Link
                      href="/cap-digitizing"
                      className="hover:text-primary transition-all"
                    >
                      Cap Digitizing
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-span-3 max-xl:col-span-6 max-md:col-span-12">
              <div>
                <h3 className="text-[20px] font-medium text-white leading-[76px]">
                  Main Links
                </h3>
                <hr className="opacity-[0.2]" />
                <ul className="mt-[26px] px-[10px] ft-lk-lt list-disc list-inside list-image-[url(/images/li-icon.svg)]">
                  <li className="text-[16px] font-light text-white leading-[30px]">
                    <Link
                      href="/"
                      className="hover:text-primary transition-all"
                    >
                      Home
                    </Link>
                  </li>
                  <li className="text-[16px] font-light text-white leading-[30px]">
                    <Link
                      href="/gallery"
                      className="hover:text-primary transition-all"
                    >
                      Gallery
                    </Link>
                  </li>
                  <li className="text-[16px] font-light text-white leading-[30px]">
                    <Link
                      href="/pricing"
                      className="hover:text-primary transition-all"
                    >
                      Prices
                    </Link>
                  </li>
                  <li className="text-[16px] font-light text-white leading-[30px]">
                    <Link
                      href="#"
                      className="hover:text-primary transition-all"
                    >
                      Blogs
                    </Link>
                  </li>
                  <li className="text-[16px] font-light text-white leading-[30px]">
                    <Link
                      href="/size-guideline"
                      className="hover:text-primary transition-all"
                    >
                      Size guideline
                    </Link>
                  </li>
                  <li className="text-[16px] font-light text-white leading-[30px]">
                    <Link
                      href="/faq"
                      className="hover:text-primary transition-all"
                    >
                      FAQ's
                    </Link>
                  </li>
                  <li className="text-[16px] font-light text-white leading-[30px]">
                    <Link
                      href="/about-us"
                      className="hover:text-primary transition-all"
                    >
                      About Us
                    </Link>
                  </li>
                  <li className="text-[16px] font-light text-white leading-[30px]">
                    <Link
                      href="/contact-us"
                      className="hover:text-primary transition-all"
                    >
                      Contact Us
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-span-3 max-xl:col-span-6 max-md:col-span-12">
              <div>
                <h3 className="text-[20px] font-medium text-white leading-[76px]">
                  Secure Payments
                </h3>
                <hr className="opacity-[0.2] mb-[32px]" />
                <Image alt="PYMthSvg" src={PYMthSvg} width={304} height={31} />
                <h3 className="text-[20px] font-medium text-white leading-[76px] mt-[10px]">
                  Customers Support
                </h3>
                <hr className="opacity-[0.2] mb-[20px]" />
                <ul className="">
                  <li className="text-[16px] font-light text-white leading-[30px] flex items-center gap-x-[5px]">
                    <FaPhoneAlt size={15} color="#0E6ACE" />
                    <a href="#" className="hover:text-primary transition-all">
                      1(855) 344-4872
                    </a>
                  </li>
                  <li className="text-[16px] font-light text-white leading-[30px] flex items-center gap-x-[5px]">
                    <MdEmail size={15} color="#0E6ACE" />
                    <a
                      href="mailto:order@idigitize4u.com"
                      className="hover:text-primary transition-all"
                    >
                      Email Us
                    </a>
                  </li>
                  <li className="text-[16px] font-light text-white leading-[30px] flex items-center gap-x-[5px]">
                    <FaWhatsapp size={15} color="#0E6ACE" />
                    <a href="#" className="hover:text-primary transition-all">
                      Whatsapp Us
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="text-center relative mt-[40px]">
          <hr className="absolute top-[20px] z-0 left-0 right-0 opacity-[0.2]" />
          <p className="inline-block bg-secondary text-[25px] max-md:text-[18px] font-medium text-[#fff] z-10 relative px-[26px]">
            Serving clients with ❤ since 2016
          </p>
        </div>
        <div className="text-center mt-[10px]">
          <p className="text-[16px] font-light text-white leading-[30px] flex max-md:flex-col justify-center items-center gap-[10px]">
            <Image
              alt="star"
              src={StarsSvg}
              width={100}
              height={15}
              style={{ width: "auto", height: "auto" }}
            />
            Rated 4.8 out of 5 based on 1,482 Reviews
          </p>
        </div>
      </div>
      <div className="bg-accent py-[20px] px-[10px]">
        <div className="max-w-[1250px] mx-auto">
          <div className="flex justify-between max-lg:flex-col max-lg:justify-center max-lg:gap-y-[10px] items-center">
            <div className="flex justify-start items-center gap-[10px] max-md:flex-wrap max-lg:justify-center">
              <Link
                href="/privacy-policy"
                className="text-[16px] font-light text-white"
              >
                Privacy Policy
              </Link>
              <Link
                href="terms-and-conditions"
                className="text-[16px] font-light text-white"
              >
                Terms & Conditions
              </Link>
              <Link
                href="/refund-policy"
                className="text-[16px] font-light text-white"
              >
                Refund Policy
              </Link>
            </div>
            <p className="text-[16px] font-light text-white max-lg:text-center">
              Copyright © 2004 - All rights reserved by iDIGITIZE4U.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
