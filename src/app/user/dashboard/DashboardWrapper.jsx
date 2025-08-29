"use client";

import { useEffect, useState } from "react";
import CustomerSideBar from "../CustomerSideBar";
import CustomerDashboard from "./CustomerDashboard";
import { useQuery } from "@tanstack/react-query";
import { useSelector } from "react-redux";
import { getDashboard } from "@/services/(dashboard)/index";
import { getEmailVerifyStatus } from "@/services/(auth)/email-verify-status";

const DashboardWrapper = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const customer = useSelector((state) => state?.auth?.customer);
  const { data, refetch, isFetching } = useQuery({
    queryKey: ["getDashboard"],
    queryFn: () => getDashboard(customer?.access_token),
    retry: false,
    staleTime: 0,
    refetchOnWindowFocus: false,
    suspense: true,
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const emailVerifyStatus = await getEmailVerifyStatus(customer?.access_token);
        // if (!customerStatus.data.response.status) {
        //   cookies.set("customer_loggedin", false);
        // } else {
        //   cookies.set("customer_loggedin", true);
        // }
        if (!emailVerifyStatus.data.response.email_verified_status) {
          cookies.set("email_verification_status", false);
        } else {
          cookies.set("email_verification_status", true);
        }
      } catch (error) {
        console.log(error.message);
      }
    };
    if (customer?.access_token) {
      fetchData();
    }
  }, []);


  return (
    <div className="text-center py-3 lg:py-7 bg-[#F2F2F2] lg:flex items-start w-full">
      <CustomerSideBar
        isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
        defaultValue="0"
      />
      <CustomerDashboard
        isFetching={isFetching}
        data={data?.response}
        setIsSidebarOpen={setIsSidebarOpen}
        access_token={customer?.access_token}
      />
    </div>
  );
};

export default DashboardWrapper;
