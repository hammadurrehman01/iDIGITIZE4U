"use client";
import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getCartOrder } from "@/services/(dashboard)/cart";
import OrderCreate from "../../create/OrderCreate";
import { useSelector } from "react-redux";
import CustomerSideBar from "@/app/user/CustomerSideBar";

function EditWrapper({ params }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const customer = useSelector((state) => state?.auth?.customer);
  const { data, isError, isFetching } = useQuery({
    queryKey: ["getCartOrder"],
    queryFn: () => getCartOrder(params.id, customer?.access_token),
    suspense: true,
    staleTime: 0,
  });

  return (
    <div className="text-center py-10 bg-[#F2F2F2] lg:flex items-start w-full">
      <CustomerSideBar
        isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
        defaultValue=""
      />
      <OrderCreate isFetching={isFetching} editData={data?.response} />
    </div>
  );
}

export default EditWrapper;
