"use client";

import { getCoupons } from "@/services/(dashboard)/coupons";
import { useQuery } from "@tanstack/react-query";
import React from "react";
import { useSelector } from "react-redux";
import CustomerCoupons from "./CustomerCoupons";
import CustomerSideBar from "../CustomerSideBar";

export default function couponWrapper() {
  const customer = useSelector((state) => state?.auth?.customer);
  const { data } = useQuery({
    queryKey: ["getCoupons"],
    queryFn: () => getCoupons(customer?.access_token),
    staleTime: 0,
    suspense: true, 
    refetchOnWindowFocus: false,
  });
  return (
    <div className="text-center py-10 bg-[#F2F2F2] lg:flex items-start w-full">
      <CustomerSideBar defaultValue="6" />
      <CustomerCoupons data={data?.response} />
    </div>
  );
}
