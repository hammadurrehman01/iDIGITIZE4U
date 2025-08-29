"use client";
import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getQuotationByID } from "@/services/(dashboard)/quotations";
import { useSelector } from "react-redux";
import QuoteDetail from "./QuoteDetail";
import { useQuery } from "@tanstack/react-query";

function QuotationWrapper({ params }) {
  const customer = useSelector((state) => state?.auth?.customer);
  const { data } = useQuery({
    queryKey: ["getQuotationByID"],
    queryFn: () => getQuotationByID(params.id, customer?.access_token),
    retry: false,
    staleTime: 0,
    refetchOnWindowFocus: false,
    suspense: true,
  });

  return (
    <div className="bg-[#F2F2F2] lg:pl-[57px] lg:pr-[51px] lg:pt-10 lg:pb-8">
      <Link href="/user/quote" className="flex items-center justify-between ">
        <div className="text-primary flex items-center gap-2 mt-3 pl-6">
          <ArrowLeft />
          <span className="font-semibold text-[25px]">Quote Detail</span>
        </div>
        {/* <button className="border border-1 border-primary px-[60px] py-[15px] text-primary font-semibold rounded-[20px] hidden lg:block">
          Dashboard
        </button> */}
      </Link>
      <QuoteDetail params={params} infoData={data?.data?.response} />
    </div>
  );
}

export default QuotationWrapper;
