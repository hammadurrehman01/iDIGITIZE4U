"use client";

import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/primaryTabs";
import Image from "next/image";
import Link from "next/link";
import TriSvg from "@/assets/svg/triangle-shape.svg";
import usePricings from "@/hooks/pricings/usePricings";

function PricingTab() {
  const { pricings } = usePricings();

  return (
    <div className="overflow-hidden px-[10px]">
      <Tabs defaultValue="0" className="">
        <TabsList className="flex justify-center">
          {pricings.map((tab, index) => (
            <TabsTrigger key={index} value={index.toString()}>
              {tab.order_type}
            </TabsTrigger>
          ))}
        </TabsList>

        {pricings.map((pricing, outerIndex) => (
          <TabsContent key={outerIndex} value={outerIndex.toString()}>
            <div className="grid grid-cols-12 gap-[24px] max-md:gap-x-0 max-md:gap-y-[20px] items-center">
              {pricing.pricings.map((p, index) => (
                <div key={p.id} className="col-span-4 max-md:col-span-12">
                  <div
                    className={`pricing-box relative border-[4px] rounded-[16px] ${
                      index === 1 ? "border-primary" : "border-accent"
                    }`}
                  >
                    <div
                      className={`w-fit  h-[40px] absolute right-0 top-[40px] ${
                        index === 1 ? "bg-primary" : "bg-accent"
                      }`}
                    >
                      <div className="relative text-right pl-4">
                        <Image
                          alt="TriSvg"
                          src={TriSvg}
                          width={21}
                          height={40}
                          className="absolute left-[-1px] top-[-11px]"
                        />
                        <p className="text-[16px] text-white font-medium mt-[5px] px-[20px]">
                          {p.amount_type}
                        </p>
                      </div>
                    </div>
                    <div className="relative px-[40px] pt-[50px] pb-[36px] max-xl:px-[20px]">
                      <strong
                        className={`text-[40px] font-plusJakartaSans font-semibold leading-tight ${
                          index === 1 ? "text-primary" : "text-[#00194C]"
                        }`}
                      >
                        ${p.amount}
                      </strong>
                      <h3 className="text-[16px] text-[#445375] font-medium uppercase mt-[15px]">
                        {p.name}
                      </h3>
                      <p className="text-[16px] text-[#445375] font-normal leading-[28px] mt-[32px]">
                        {p.short_description}
                      </p>
                      <hr className="mt-[30px] mb-[30px]" />
                      <ul
                        className={`h-[151px] overflow-y-auto pri-lt list-disc list-inside list-image-[url(${
                          index === 1
                            ? "/images/checkmark2.svg"
                            : "/images/checkmark.svg"
                        })]`}
                      >
                        {p.descriptions.map((point, i) => (
                          <li
                            key={i}
                            className="text-[16px] text-[#445375] font-medium mb-[18px]"
                          >
                            {point}
                          </li>
                        ))}
                      </ul>
                      <div
                        className={`text-center ${
                          index === 1 ? "mt-[80px]" : "mt-[50px]"
                        }`}
                      >
                        <Link
                          href="/user/order/create"
                          className={`text-white text-[16px] font-bold uppercase font-plusJakartaSans leading-tight ${
                            index === 1 ? "bg-primary" : "bg-accent"
                          } py-[16px] block rounded-full hover:shadow-xl hover:scale-[1.1] transition duration-200 ease-out`}
                        >
                          Get The Plan Now
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}

export default PricingTab;
