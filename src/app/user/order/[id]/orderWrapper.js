"use client";
import React from "react";
import { getOrderByID } from "@/services/(dashboard)/order";
import { useSelector } from "react-redux";
import { useQuery } from "@tanstack/react-query";
import OrderPageContent from "./order-page-content";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

function OrderWrapper({ params }) {
  const customer = useSelector((state) => state?.auth?.customer);
  const { data, refetch } = useQuery({
    queryKey: ["getOrderByID"],
    queryFn: () => getOrderByID(params.id, customer?.access_token),
    retry: false,
    staleTime: 0,
    refetchOnWindowFocus: false,
    suspense: true,
  });

  return (
    <div className="bg-[#F2F2F2] lg:pl-[57px] lg:pr-[51px] lg:pt-10 lg:pb-8">
      <Link href="/user/order" className="flex items-center justify-between ">
        <div className="text-primary flex items-center gap-2 mt-3 pl-6">
          <ArrowLeft />
          <span className="font-semibold text-[25px]">Order Detail</span>
        </div>
      </Link>
      <OrderPageContent
        customer={customer}
        infoData={data?.response}
        params={params.id}
        orderRefetch={refetch}
      />
    </div>
  );
}

export default OrderWrapper;
