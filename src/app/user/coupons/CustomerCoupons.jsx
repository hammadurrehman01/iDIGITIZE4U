"use client";

import { useState } from "react";

const coupons = [
  {
    id: "2345",
    banner_image: "/user-dashboard/coupon-banner-image.svg",
    icon: "/user-dashboard/yellow-calendar-check-fill.svg",
    date: "25 Nov,25",
    title: "First Order Discount",
    code: "123321",
  },
  {
    id: "2346",
    banner_image: "/user-dashboard/coupon-banner-image.svg",
    icon: "/user-dashboard/yellow-calendar-check-fill.svg",
    date: "25 Nov,25",
    title: "First Order Discount",
    code: "112321",
  },
  {
    id: "2347",
    banner_image: "/user-dashboard/coupon-banner-image.svg",
    icon: "/user-dashboard/yellow-calendar-check-fill.svg",
    date: "25 Nov,25",
    title: "First Order Discount",
    code: "174321",
  },
];

const CustomerCoupons = ({ data }) => {

  const [copiedCode, setCopiedCode] = useState(null);

  const handleCopy = async (code) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(code);
      setTimeout(() => setCopiedCode(null), 2000);
    } catch (error) {
      console.error("Failed to copy URL:", error);
    }
  };

  return (
    <div className="xl:w-[77%] bg-white mx-4 pt-[27px] rounded-lg">
      <div className="border-b">
        <p className="text-2xl font-semibold text-left pl-[22px] pb-[27px]">
          Coupons
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 pl-[22px] pr-[22px] lg:pr-[81px] pb-12 mt-[19px]">
        {data &&
          data?.available_coupons?.length > 0 &&
          data?.available_coupons.map((coupon) => (
            <div
              key={coupon.id}
              className=" bg-white rounded-3xl shadow-md overflow-hidden border border-gray-200"
            >
              <div className="flex bg-[#CAE3FF]">
                <div className="flex flex-col items-center justify-center py-8 rounded-tl-xl rounded-bl-xl border-r border-dashed border-primary w-[25%]">
                  <span className="text-lg whitespace-nowrap font-semibold text-primary -rotate-90">
                    {coupon?.name}
                  </span>
                </div>

                <div className="w-2/3 flex flex-col items-center justify-center py-8">
                  <h2
                    className="text-[100px] font-medium text-white drop-shadow-sm font-bebas"
                    style={{ textShadow: "0px 4px 4px rgba(0, 0, 0, 0.25)" }}
                  >
                    {coupon?.discount_percentage}%
                  </h2>
                  <p className="text-primary text-[44px] font-medium font-bebas -mt-9">
                    DISCOUNT
                  </p>
                </div>
              </div>

              <div className="p-4 text-center">
                <div
                  onClick={() => handleCopy(coupon.code)}
                  className="border-2 border-dotted border-primary px-6 py-2 rounded-full inline-block text-primary font-semibold text-lg cursor-pointer"
                >
                  Code: {coupon.code}
                </div>
                {copiedCode === coupon.code && (
                  <p className="text-gray-400 text-[12px] mt-3">Code Copied</p>
                )}
              </div>
            </div>
          ))}
      </div>
      <p className="font-bold text-3xl text-left ml-8 ">Used Coupons</p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 pl-[22px] pr-[22px] lg:pr-[81px] pb-12 mt-[19px]">
        {data &&
          data?.used_coupons?.length > 0 &&
          data?.used_coupons.map((coupon) => (
            <div
              key={coupon.id}
              className=" bg-white rounded-3xl shadow-md overflow-hidden border border-gray-200"
            >
              <div className="flex bg-gray-400">
                <div className="flex flex-col items-center justify-center py-8 rounded-tl-xl rounded-bl-xl border-r border-dashed border-gray-500 w-[25%]">
                  <span className="text-lg text-gray-500  whitespace-nowrap font-semibold  -rotate-90">
                    {coupon?.name}
                  </span>
                </div>

                <div className="w-2/3 flex flex-col items-center justify-center py-8">
                  <h2
                    className="text-[100px] font-medium text-gray-500  drop-shadow-sm font-bebas"
                    style={{ textShadow: "0px 4px 4px rgba(0, 0, 0, 0.25)" }}
                  >
                    {coupon?.discount_percentage}%
                  </h2>
                  <p className="text-gray-500  text-[44px] font-medium font-bebas -mt-9">
                    DISCOUNT
                  </p>
                </div>
              </div>

              <div className="p-4 text-center">
                <div
                  className="border-2 border-dotted border-gray-500 px-6 py-2 rounded-full inline-block text-gray-500  font-semibold text-lg"
                >
                  Code: {coupon.code}
                </div>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
};

export default CustomerCoupons;
