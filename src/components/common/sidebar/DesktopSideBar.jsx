import Image from "next/image";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/primaryTabsVertical";
import Link from "next/link";

const DesktopSideBar = ({defaultValue}) => {
  return (
    <div className="bg-black mt-3 hidden lg:block">
   
      <Tabs defaultValue={defaultValue} className="w-full">
        <TabsList className="font-semibold pr-0">
          <div className="flex flex-col items-center ">
            <Link
              href="/user/dashboard"
              className="text-[#FFFFFF] text-base flex items-center gap-2.5 w-full"
            >
              <TabsTrigger
                className="bg-transparent data-[state=active]:bg-primary data-[state=active]:text-white text-center !rounded-l-xl pl-[10px] pr-10 py-2.5 lg:py-[21px] ml-auto rounded-none w-[95%] before:rotate-180 before:right-0 max-lg:rounded-none max-lg:before:right-0 max-lg:before:rotate-180 max-lg:before:left-[100%] before:left-[100%] before:top-[-5px] max-lg:before:top-[-5px] flex items-center gap-2 mt-3"
                value="0"
              >
                <Image
                  className="data-[state=active]:bg-primary"
                  src="/user-dashboard/dashboard-icon-gray.svg"
                  alt="dashboard"
                  width={22}
                  height={22}
                />{" "}
                 <span className="text-[#FFFFFF] text-base"> Dashboard</span>
              </TabsTrigger>
            </Link>
            <Link
              href="/user/order"
              className="flex items-center gap-2.5 w-full"
            >
              <TabsTrigger
                className="bg-transparent data-[state=active]:bg-primary data-[state=active]:text-white  text-center !rounded-l-xl pl-[10px] pr-10 py-2.5 lg:py-[21px] sm:mt-0 relative ml-auto rounded-none w-[95%] before:rotate-180 before:right-0 before:left-[100%] before:top-[-5px] flex items-center gap-2"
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
                className="bg-transparent data-[state=active]:bg-primary data-[state=active]:text-white  text-center !rounded-l-xl pl-[10px] pr-10 py-2.5 lg:py-[21px]  sm:mt-0 relative ml-auto rounded-none w-[95%] before:rotate-180 before:right-0 before:left-[100%] before:top-[-5px] flex items-center gap-2"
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
                className="bg-transparent data-[state=active]:bg-primary data-[state=active]:text-white  text-center !rounded-l-xl pl-[10px] pr-10 py-2.5 lg:py-[21px]  sm:mt-0 relative ml-auto rounded-none w-[95%] before:rotate-180 before:right-0 before:left-[100%] before:top-[-5px] flex items-center gap-2"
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
              href="/user/wallet"
              className="flex items-center gap-2.5 w-full"
            >
              <TabsTrigger
                className="bg-transparent data-[state=active]:bg-primary data-[state=active]:text-white  text-center !rounded-l-xl pl-[10px] pr-10 py-2.5 lg:py-[21px]  sm:mt-0 relative ml-auto rounded-none w-[95%] before:rotate-180 before:right-0 before:left-[100%] before:top-[-5px] flex items-center gap-2"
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
                className="bg-transparent data-[state=active]:bg-primary data-[state=active]:text-white  text-center !rounded-l-xl pl-[10px] pr-10 py-2.5 lg:py-[21px]  sm:mt-0 relative ml-auto rounded-none w-[95%] before:rotate-180 before:right-0 before:left-[100%] before:top-[-5px] flex items-center gap-2"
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
                className="bg-transparent data-[state=active]:bg-primary data-[state=active]:text-white  text-center !rounded-l-xl pl-[10px] pr-10 py-2.5 lg:py-[21px]  sm:mt-0 relative ml-auto rounded-none w-[95%] before:rotate-180 before:right-0 before:left-[100%] before:top-[-5px] flex items-center gap-2"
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
            <br />
            <br />
            <br />
            <div className="w-[192px] h-[1px] bg-[#BDBBBB]" />
            <br />
            <Link
              href="/user/setting"
              className="flex items-center gap-2.5 w-full"
            >
              <TabsTrigger
                className="bg-transparent data-[state=active]:bg-primary data-[state=active]:text-white  text-center !rounded-l-xl pl-[10px] pr-10 py-2.5 lg:py-[21px]  sm:mt-0 relative ml-auto rounded-none w-[95%] before:rotate-180 before:right-0 before:left-[100%] before:top-[-5px] flex items-center gap-2"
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
              className="bg-transparent data-[state=active]:bg-primary data-[state=active]:text-white text-center !rounded-l-xl pl-[10px] pr-10 py-2.5 lg:py-[21px]  sm:mt-0 relative ml-auto rounded-none w-[95%] before:rotate-180 before:right-0 before:left-[100%] before:top-[-5px] flex items-center gap-2"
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
  );
};

export default DesktopSideBar;
