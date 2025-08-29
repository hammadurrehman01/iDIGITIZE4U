"use client";

import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/primaryTabsVertical";
import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";

export default function MobileSideBar({
  defaultValue,
  isSidebarOpen,
  setIsSidebarOpen,
}) {
  useEffect(() => {
    if (isSidebarOpen) {
      document.body.className = "overflow-y-hidden";
    } else {
      document.body.className = "overflow-y-scroll";
    }
  }, [isSidebarOpen]);

  return (
    <>
      {isSidebarOpen && (
        <div className="lg:hidden fixed top-0 left-0 w-[350px] h-full z-[99999999999999] bg-black pl-3 pb-6 pt-4 shadow-lg transition-all duration-300">
          <div className="lg:hidden pl-[56px] pb-7 pt-7 pr-[57px] text-white rounded-t-[20px]">
            <Image
              alt="FLogoSvg"
              src="/mobile-sidebar-logo.svg"
              width={202}
              height={100}
              style={{ width: "auto", height: "auto" }}
              priority
              loading="eager"
            />
          </div>
          <div
            className="fixed w-full h-full bg-[#00000080] top-0 z-[-1]"
            onClick={() => setIsSidebarOpen(false)}
          />
          <Tabs defaultValue={defaultValue} className="w-full">
            <TabsList className="font-semibold pr-0 ">
              <div className="flex flex-col gap-3 items-center w-full">
                <Link
                  href="/user/dashboard"
                  className="text-[#FFFFFF] text-base flex items-center gap-2.5 w-full "
                >
                  <TabsTrigger
                    className="bg-transparent data-[state=active]:bg-primary data-[state=active]:text-white text-center !rounded-l-xl pl-[10px] pr-10 !py-4  lg:py-[21px] ml-auto rounded-none w-[95%] before:!rotate-180 before:!right-0 max-lg:rounded-none before:!left-[100%] before:!top-[-8px] before:!block flex items-center gap-2"
                    value="0"
                  >
                    <Image
                      className="data-[state=active]:bg-primary"
                      src="/user-dashboard/dashboard-icon.svg"
                      alt="dashboard"
                      width={22}
                      height={22}
                    />{" "}
                    Dashboard
                  </TabsTrigger>
                </Link>
                <Link
                  href="/user/order"
                  className="flex items-center gap-2.5 w-full"
                >
                  <TabsTrigger
                    className="bg-transparent data-[state=active]:bg-primary data-[state=active]:text-white text-center !rounded-l-xl pl-[10px] pr-10 !py-4  lg:py-[21px] ml-auto rounded-none w-[95%] before:!rotate-180 before:!right-0 max-lg:rounded-none before:!left-[100%] before:!top-[-8px] before:!block flex items-center gap-2"
                    value="1"
                  >
                    <Image
                      className="data-[state=active]:bg-primary"
                      src="/user-dashboard/my-order-icon.svg"
                      alt="dashboard"
                      width={22}
                      height={22}
                    />
                    <span className="text-[#FFFFFF] text-base"> My Order</span>
                  </TabsTrigger>{" "}
                </Link>
                <Link
                  href="/user/quote"
                  className="flex items-center gap-2.5 w-full"
                >
                  <TabsTrigger
                    className="bg-transparent data-[state=active]:bg-primary data-[state=active]:text-white text-center !rounded-l-xl pl-[10px] pr-10 !py-4  lg:py-[21px] ml-auto rounded-none w-[95%] before:!rotate-180 before:!right-0 max-lg:rounded-none before:!left-[100%] before:!top-[-7px] before:!block flex items-center gap-2"
                    value="2"
                  >
                    <Image
                      className="data-[state=active]:bg-primary"
                      src="/user-dashboard/my-quote-icon.svg"
                      alt="dashboard"
                      width={22}
                      height={22}
                    />
                    <span className="text-[#FFFFFF] text-base"> My Quote</span>
                  </TabsTrigger>{" "}
                </Link>
                <Link
                  href="/user/invoice"
                  className="flex items-center gap-2.5 w-full"
                >
                  <TabsTrigger
                    className="bg-transparent data-[state=active]:bg-primary data-[state=active]:text-white text-center !rounded-l-xl pl-[10px] pr-10 !py-4  lg:py-[21px] ml-auto rounded-none w-[95%] before:!rotate-180 before:!right-0 max-lg:rounded-none before:!left-[100%] before:!top-[-7px] before:!block flex items-center gap-2"
                    value="3"
                  >
                    <Image
                      className="data-[state=active]:bg-primary"
                      src="/user-dashboard/invoice-gray.svg"
                      alt="dashboard"
                      width={18}
                      height={18}
                    />
                    <span className="text-[#FFFFFF] text-base"> Invoice</span>
                  </TabsTrigger>{" "}
                </Link>
                <Link
                  href="/user/statement"
                  className="flex items-center gap-2.5 w-full"
                >
                  <TabsTrigger
                    className="bg-transparent data-[state=active]:bg-primary data-[state=active]:text-white text-center !rounded-l-xl pl-[10px] pr-10 !py-4  lg:py-[21px] ml-auto rounded-none w-[95%] before:!rotate-180 before:!right-0 max-lg:rounded-none before:!left-[100%] before:!top-[-7px] before:!block flex items-center gap-2"
                    value="4"
                  >
                    <Image
                      className="data-[state=active]:bg-primary"
                      src="/user-dashboard/statement-icon.svg"
                      alt="dashboard"
                      width={22}
                      height={22}
                    />
                    <span className="text-[#FFFFFF] text-base"> Statement</span>
                  </TabsTrigger>{" "}
                </Link>
                <Link
                  href="/user/wallet"
                  className="flex items-center gap-2.5 w-full"
                >
                  <TabsTrigger
                    className="bg-transparent data-[state=active]:bg-primary data-[state=active]:text-white text-center !rounded-l-xl pl-[10px] pr-10 !py-4  lg:py-[21px] ml-auto rounded-none w-[95%] before:!rotate-180 before:!right-0 max-lg:rounded-none before:!left-[100%] before:!top-[-7px] before:!block flex items-center gap-2"
                    value="5"
                  >
                    <Image
                      className="data-[state=active]:bg-primary"
                      src="/user-dashboard/wallet-icon.svg"
                      alt="dashboard"
                      width={22}
                      height={22}
                    />
                    <span className="text-[#FFFFFF] text-base">Wallet</span>
                  </TabsTrigger>
                </Link>
                <Link
                  href="/user/coupons"
                  className="flex items-center gap-2.5 w-full"
                >
                  <TabsTrigger
                    className="bg-transparent data-[state=active]:bg-primary data-[state=active]:text-white text-center !rounded-l-xl pl-[10px] pr-10 !py-4  lg:py-[21px] ml-auto rounded-none w-[95%] before:!rotate-180 before:!right-0 max-lg:rounded-none before:!left-[100%] before:!top-[-7px] before:!block flex items-center gap-2"
                    value="6"
                  >
                    <Image
                      className="data-[state=active]:bg-primary"
                      src="/user-dashboard/coupons-icon.svg"
                      alt="dashboard"
                      width={22}
                      height={22}
                    />
                    <span className="text-[#FFFFFF] text-base">Coupons</span>
                  </TabsTrigger>{" "}
                </Link>
                <Link
                  href="/user/share-earn"
                  className="flex items-center gap-2.5 w-full"
                >
                  <TabsTrigger
                    className="bg-transparent data-[state=active]:bg-primary data-[state=active]:text-white text-center !rounded-l-xl pl-[10px] pr-10 !py-4  lg:py-[21px] ml-auto rounded-none w-[95%] before:!rotate-180 before:!right-0 max-lg:rounded-none before:!left-[100%] before:!top-[-7px] before:!block flex items-center gap-2 !pb-7"
                    value="7"
                  >
                    <Image
                      className="data-[state=active]:bg-primary"
                      src="/user-dashboard/share-icon.svg"
                      alt="dashboard"
                      width={22}
                      height={22}
                    />
                    <span className="text-[#FFFFFF] text-base">
                      {" "}
                      Share And Earn Points
                    </span>
                  </TabsTrigger>
                </Link>
                <div className="h-[1px] bg-[#BDBBBB] w-[90%] mx-auto" />
                <Link
                  href="/user/setting"
                  className="flex items-center gap-2.5 w-full"
                >
                  <TabsTrigger
                    className="bg-transparent data-[state=active]:bg-primary data-[state=active]:text-white text-center !rounded-l-xl pl-[10px] pr-10 !py-4  lg:py-[21px] ml-auto rounded-none w-[95%] before:!rotate-180 before:!right-0 max-lg:rounded-none before:!left-[100%] before:!top-[-7px] before:!block flex items-center gap-2"
                    value="8"
                  >
                    <Image
                      className="data-[state=active]:bg-primary"
                      src="/user-dashboard/settings-icon.svg"
                      alt="dashboard"
                      width={22}
                      height={22}
                    />
                    <span className="text-[#FFFFFF] text-base">
                      {" "}
                      Account Settings
                    </span>
                  </TabsTrigger>
                </Link>
                <TabsTrigger
                  className="bg-transparent data-[state=active]:bg-primary data-[state=active]:text-white text-center !rounded-l-xl pl-[10px] pr-10 !py-4 lg:py-[21px] ml-auto rounded-none w-[95%] before:!rotate-180 before:!right-0 max-lg:rounded-none before:!left-[100%] before:!top-[-7px] before:!block flex items-center gap-2"
                  value="9"
                >
                  <div className="flex items-center gap-2.5">
                    <Image
                      className="data-[state=active]:bg-primary"
                      src="/user-dashboard/logout-icon.svg"
                      alt="dashboard"
                      width={22}
                      height={22}
                    />
                    <span className="text-[#FFFFFF] text-base"> Logout</span>
                  </div>
                </TabsTrigger>
              </div>
            </TabsList>

            <TabsContent
              value="0"
              className="flex flex-col lg:flex-row"
            ></TabsContent>

            <TabsContent
              value="1"
              className="flex flex-col lg:flex-row"
            ></TabsContent>

            <TabsContent
              value="2"
              className="flex flex-col lg:flex-row"
            ></TabsContent>
          </Tabs>
        </div>
      )}
    </>
  );
}
