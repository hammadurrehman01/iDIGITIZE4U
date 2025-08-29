"use client";

import TopHeading from "@/components/common/afterLogin/TopHeading";
import { getWallet } from "@/services/(dashboard)/wallet";
import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import { useState } from "react";
import { useSelector } from "react-redux";
import Paginations from "../quote/pagination";
import Loader from "@/components/core/Loader";


const CustomerDashboard = ({ setIsSidebarOpen }) => {
  const customer = useSelector((state) => state.auth.customer);
  const [currentPage, setCurrentPage] = useState(1);
  const { data, isFetching, refetch } = useQuery({
    queryKey: ["getWallet", { currentPage }],
    queryFn: () => getWallet(customer?.access_token),
    suspense: true,
    staleTime: 0,
    refetchOnWindowFocus: false,
    retry: 0,
    per_page: 8,
    page: currentPage,
  });

  let transactions = data?.response?.transactions || [];
  let balance = data?.response?.balance?.toString() || "";

  return (
    <div className="mx-5 rounded-[10px] pt-5 max-w-full lg:w-[80%] xl:max-w-full lg:bg-white">
      <div className="pl-7 pb-2">
        <TopHeading setIsSidebarOpen={setIsSidebarOpen} text="Wallet" />
      </div>
      <div className="h-[1px] w-full bg-[#D9D9D9] hidden lg:block" />
      <div className="px-4 md:px-6 mt-5 lg:mt-[22px] mx-auto w-full space-y-6 ">
        {/* Orders Table */}
        <div className="rounded-lg shadow-sm border-0">
          <div className="bg-[#CDE5FF] border border-1 border-[#0E6ACE] pt-[18px] pb-[21px] rounded-[10px]">
            <div
              style={{ boxShadow: "-2px 3px 5.6px 1px #ADD1CF inset" }}
              className="flex items-center justify-center rounded-full w-[191px] h-[191px] mx-auto bg-white p-2"
            >
              <Image
                src="/user-dashboard/wallet-image.svg"
                alt="wallet"
                width={191}
                height={191}
              />
            </div>
            <div className="text-[#15323C] text-[26px] font-normal">
              You have{" "}
              <span className="text-primary font-semibold">${balance ?? '0'}</span> in
              your wallet
            </div>
          </div>

          <div className="w-full overflow-x-auto bg-white xl:bg-inherit rounded-[10px] mt-3 xl:mt-0">
            <table className="min-w-[1000px] w-full px-4 table-auto text-sm text-[#6B6B6B] border-separate border-spacing-y-4">
              <thead>
                <tr className="h-[80px] text-left  font-normal text-sm border border-y">
                  <th className="px-4 text-center font-medium text-[12px]">
                    ID
                  </th>
                  <th className="px-4 text-center font-medium text-[12px]">
                    AMOUNT
                  </th>
                  <th className="px-4 text-center font-medium text-[12px]">
                    INVOICE ID
                  </th>
                  <th className="px-4 text-center font-medium text-[12px]">
                    PAYMENT METHOD
                  </th>
                  <th className="px-4 text-center font-medium text-[12px]">
                    DATE
                  </th>
                </tr>
              </thead>
              <tbody>
                {isFetching ? (
                  <tr>
                    <td colSpan={9}>
                      <div className="w-[100%] h-[400px] text-[1.5rem] flex justify-center font-semibold items-center">
                        <Loader />
                      </div>
                    </td>
                  </tr>
                ) : (
                  transactions.map((wallet) => (
                    <tr
                      key={wallet?.id}
                      className="bg-white shadow-md rounded-2xl border border-1 border-gray-100"
                    >
                      <td className="border-y border-gray-100 px-4 py-6 rounded-l-2xl text-[#AFAFAF]">
                        {wallet?.id}
                      </td>
                      <td
                        className={`px-4 py-6 border-y border-gray-100 font-semibold ${
                          wallet?.type === "credit"
                            ? "text-green-900"
                            : "text-red-600"
                        }`}
                      >
                        {wallet?.type === "credit"
                          ? "$" + wallet?.amount
                          : "-" + "$" + wallet?.amount}
                      </td>
                      <td className="px-4 py-6 border-y border-gray-100 text-[#AFAFAF]">
                        {wallet?.invoice_id ?? "-"}
                      </td>
                      <td className="px-4 py-6 border-y border-gray-100 text-[#AFAFAF]">
                        {wallet?.payment_method ?? "-"}
                      </td>
                      <td className="px-4 py-6 border-y border-gray-100 text-[#AFAFAF]">
                        {wallet?.date}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
          <div className="flex justify-end pb-5">
            {/* Pagination */}
            <Paginations
              pagination={data?.response?.meta?.pagination}
              page={currentPage}
              setPage={setCurrentPage}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerDashboard;
