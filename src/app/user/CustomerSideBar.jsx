"use client";

import DesktopSideBar from "@/components/common/sidebar/DesktopSideBar";
import MobileSideBar from "@/components/common/sidebar/MobileSideBar";
import Image from "next/image";
import Link from "next/link";

const CustomerSideBar = ({ defaultValue, isSidebarOpen, setIsSidebarOpen }) => {
  return (
    <div className="w-[300px] ml-5">
      <div className="hidden lg:block bg-primary pl-[56px] pb-[29px] pt-[38px] pr-[57px] text-white rounded-t-[20px]">
        <span>Total Orders</span>
        <p className="font-bold text-[45px]">$ 565</p>
      </div>{" "}
      <DesktopSideBar defaultValue={defaultValue} />
      <MobileSideBar
        defaultValue={defaultValue}
        isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
      />
      <div className="bg-primary py-5 mt-[13px] rounded-b-xl px-[22px] hidden lg:block">
        <button className="flex items-center gap-1 bg-white pl-[41px] pr-[36px] py-[12px] w-full rounded-[10px]">
          <Image
            src="/user-dashboard/chat-with-us-icon.svg"
            alt="chat with us"
            width={20}
            height={20}
          />
          <span className="text-primary font-semibold">Chat with us</span>
        </button>
        <div className="flex flex-col">
          <Link
            href="/user/order/create"
            className="bg-white pl-3 pr-3 py-[12px] mt-[14px] rounded-[10px] text-primary font-semibold"
          >
            Order Now
          </Link>
          <Link
            href="/user/quote/create"
            className="bg-black pl-3 pr-3 py-[12px] mt-[14px] rounded-[10px] font-semibold text-white"
          >
            Quote Now
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CustomerSideBar;
