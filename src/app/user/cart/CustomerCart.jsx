"use client";

import CartItems from "@/components/common/afterLogin/CartItems";
import { getCartItems } from "@/services/(dashboard)/cart";
import { useQuery } from "@tanstack/react-query";
import { ChevronRight, Trash2, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import CartLoadingSkeleton from "./loading";

const CustomerCart = () => {
  const [couponCode, setCouponCode] = useState("");
  const [isCouponApplied, setIsCouponApplied] = useState(false);

  const handleCouponCode = (e) => {

    setCouponCode(e.target.value);
    setIsCouponApplied(true);
  };
  const [currentPage, setCurrentPage] = useState(1);
  const customer = useSelector((state) => state?.auth?.customer);
  const [reloadData, setReloadData] = useState(false);
  const { data, isFetching } = useQuery({
    queryKey: ["getCartItems", { reloadData: reloadData }],
    queryFn: () => getCartItems(customer?.access_token),
    // suspense: true,
    staleTime: 0,
    refetchOnWindowFocus: false,
  });

  useEffect(() => {
    setReloadData(false);
  }, [reloadData]);


  return (
    <div
      className="mt-4 lg:w-full mx-4 xl:max-w-full bg-white rounded-[10px]"
      style={{ filter: "drop-shadow(0px -1px 20px rgba(0, 0, 0, 0.20))" }}
    >
      <div className="flex items-center justify-between">
        <p className="text-3xl font-semibold text-left pl-[22px] py-4">
          My Cart
        </p>
        <Link
          className="text-lg text-black border border-black rounded-full my-4 mr-12 font-semibold text-left pl-[22px] py-2 hover:opacity-50 pr-5"
          href="/user/order/create"
        >
          Add More
        </Link>
      </div>
      <div className="w-full mx-auto h-[1px] bg-gray-200 hidden lg:block" />

      <div className="border border-1 border-[#DBDBDB] bg-[#FBFBFB] lg:ml-[30px] lg:mr-11 mt-8 rounded-xl mb-12">
        <div className="flex flex-col lg:flex-row items-start  gap-4 pt-16 ml-[17px] mr-[18px] pb-12">
          {isFetching ? (
            <CartLoadingSkeleton />
          ) : data?.response?.items?.length < 1 ? (
            <div className="w-[100%] h-[400px] text-[1.5rem] flex justify-center font-semibold items-center">
              <h3>There are no items in this cart</h3>
            </div>
          ) : (
            <CartItems
              setReloadData={setReloadData}
              cartItems={data?.response?.items}
            />
          )}
          {data?.response?.items?.length > 0 && (
            <div className="bg-white px-[25px] pt-[35px] pb-[36px] rounded-xl shadow-[0px_2px_5px_rgba(0,0,0,0.15)] w-full lg:w-[30%] ">
              <p className="font-semibold text-[#3E3E3E] text-left text-[20px] ">
                Overview
              </p>
              <div className="flex items-center justify-between mt-3">
                <p>Total Item</p>
                <p className="font-semibold text-[#3E3E3E]">
                  ${data?.response?.payments?.items_total}
                </p>
              </div>{" "}
              <div className="bg-[#838B9C] w-full h-[1px] mt-4" />
              <Link href="/user/checkout" className="">
                <div className="bg-black text-white w-full py-[10px] rounded-lg mt-[25px]">
                  Check Out
                </div>
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CustomerCart;
