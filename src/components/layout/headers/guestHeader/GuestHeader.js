"use client";

import LogoSvg from "@/assets/svg/logo.svg";
import Image from "next/image";
import Link from "next/link";
import { useSelector } from "react-redux";
import ResourceMenu from "./menu/ResourceMenu";
import ServiceMenu from "./menu/ServiceMenu";
import SidebarMenu from "./sidebarMenu/SidebarMenu";

function GuestHeader() {
  const customer = useSelector((state) => state.auth.customer);

  return (
    <div className="max-lg:pl-0 max-xl:pl-[20px] max-lg:py-[10px] pl-[30px] shadow-[0px_4px_30px_0px_rgba(0,0,0,0.08)]">
      <div className="flex justify-between items-center max-lg:px-[10px]">
        <div className="flex justify-start items-center max-xl:gap-x-[20px] gap-x-[49px]">
          <div>
            <Link href="/">
              <Image
                alt="logo"
                title="logo"
                src={LogoSvg}
                width={204}
                height={67}
                className="max-sm:w-[160px]"
              />
            </Link>
          </div>
          <nav className="flex justify-start items-center max-xl:gap-x-[20px] gap-x-[38px] max-xl:hidden">
            <Link
              href="/"
              className="text-[16px] font-normal leading-normal text-black hover:text-primary hover:font-bold transition-all"
            >
              Home
            </Link>
            <span className="text-[16px]  font-normal leading-normal text-black hover:text-primary hover:font-bold transition-all">
              <ServiceMenu />
            </span>
            <Link
              href="/gallery"
              className="text-[16px] font-normal leading-normal text-black hover:text-primary hover:font-bold transition-all"
            >
              Gallery
            </Link>
            <Link
              href="/pricing"
              className="text-[16px] font-normal leading-normal text-black hover:text-primary hover:font-bold transition-all"
            >
              Pricing
            </Link>
            <Link
              href="/contact-us"
              className="text-[16px] font-normal leading-normal text-black hover:text-primary hover:font-bold transition-all"
            >
              Contact Us
            </Link>
            <span>
              <ResourceMenu />
            </span>
          </nav>
        </div>

        <div className="">
          <div className="flex items-center gap-[14px] lg:hidden">
            <SidebarMenu accessToken={customer?.access_token} />
          </div>
          <div className="bg-primary flex justify-end items-center gap-[14px] max-xl:py-[20px] py-[28px] max-xl:px-[12px] px-[25px] rounded-l-[20px] max-lg:hidden">
            <div className="flex items-center gap-2.5">
              <Link
                href="/user/order/create"
                className="text-[14px] font-medium bg-[#F2F5F9] rounded-[10px] text-primary px-[20px] py-[10px] hover:shadow-xl hover:scale-[1.1] transition duration-200 ease-out"
              >
                Order Now
              </Link>
              <Link
                href="/user/quote/create"
                className="text-[14px] font-medium bg-black rounded-[10px] text-white px-[20px] py-[10px] hover:shadow-xl hover:scale-[1.1] transition duration-200 ease-out"
              >
                Quote Now
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default GuestHeader;
