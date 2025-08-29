"use client";

import DesignNameSearch from "@/components/common/afterLogin/DesignNameSearch";
import TopHeading from "@/components/common/afterLogin/TopHeading";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const orders = [
  {
    id: "2345",
    designName: "Test test",
    location: "Left Chest",
    date: "09/12/2024",
    orderType: "Embroidery Digitizing",
    status: "Cancelled",
    amount: "$430",
  },
  {
    id: "2345",
    designName: "Test test",
    location: "Left Chest",
    date: "09/12/2024",
    orderType: "Embroidery Digitizing",
    status: "Completed",
    amount: "$430",
  },
  {
    id: "2345",
    designName: "Test test",
    location: "Left Chest",
    date: "09/12/2024",
    orderType: "Embroidery Digitizing",
    status: "In Progress",
    amount: "$430",
  },
  {
    id: "2345",
    designName: "Test test",
    location: "Left Chest",
    date: "09/12/2024",
    orderType: "Embroidery Digitizing",
    status: "Estimation Provided",
    amount: "$430",
  },
  {
    id: "2345",
    designName: "Test test",
    location: "Left Chest",
    date: "09/12/2024",
    orderType: "Embroidery Digitizing",
    status: "Converted to Order",
    amount: "$430",
  },
  {
    id: "2345",
    designName: "Test test",
    location: "Left Chest",
    date: "09/12/2024",
    orderType: "Embroidery Digitizing",
    status: "Cancelled",
    amount: "$430",
  },
  {
    id: "2345",
    designName: "Test test",
    location: "Left Chest",
    date: "09/12/2024",
    orderType: "Embroidery Digitizing",
    status: "In Progress",
    amount: "$430",
  },
];

const CustomerInvoice = ({ setIsSidebarOpen }) => {
  const [currentPage, setCurrentPage] = useState(1);

  return (
    <div className="pt-8 w-full mt-4 lg:mt-0 lg:ml-5 lg:pt-4 max-w-full lg:max-w-[70%] mx-auto xl:max-w-full lg:bg-white xl:rounded-2xl lg:mr-5">
      <div className="px-4 md:px-6 flex flex-col lg:flex-row justify-between lg:pb-4">
        <TopHeading setIsSidebarOpen={setIsSidebarOpen} text="My Invoice" />
        <div className="flex items-center flex-col xl:flex-row gap-3">
          <div className="flex flex-col lg:flex-row items-center gap-2 w-full">
            <DesignNameSearch />
          </div>
          <div className="flex flex-col lg:flex-row w-full items-center gap-[15px]">
            <button className="border border-black bg-primary px-5 py-[15px] mt-3 lg:mt-0 rounded-lg text-white w-full whitespace-nowrap">
              Print All Now
            </button>
            <button className="px-8 whitespace-normal flex items-center justify-center gap-[9px] border p-3 border-1 border-primary rounded-xl w-full">
              <Image
                src="/user-dashboard/download.svg"
                alt="icon"
                height={20}
                width={20}
              />
              <span className="text-[15px] font-semibold text-primary whitespace-nowrap">
                Download All Invoices
              </span>
            </button>
          </div>
        </div>
      </div>

      <div className="mt-[22px] space-y-6 bg-white">
        <div className="w-full mx-auto h-[1px] bg-gray-200" />
        <div className="flex items-center justify-between px-4 lg: pt-5 mx-3">
          <div>
            <span className="text-primary text-[20px] font-bold">
              All Invoices
            </span>
            <span className="text-[#AFAFAF] text-[20px] font-semibold">
              -14
            </span>
          </div>
        </div>

        <div className="rounded-lg shadow-sm border-0 overflow-scroll lg:overflow-hidden w-full">
          <div className="w-full overflow-x-auto">
            <table className="min-w-[1000px] px-4 w-full table-auto text-sm text-gray-700 border-separate border-spacing-y-4">
              <thead>
                <tr className="h-[80px] text-left text-[#6B6B6B] text-sm border border-y">
                  <th className="px-4 text-center font-medium">ID</th>
                  <th className="px-4 text-center font-medium">Date</th>
                  <th className="px-4 text-center font-medium">Amount</th>
                  <th className="px-4 text-center font-medium">Order Type</th>
                  <th className="px-4 text-center font-medium">Action</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order, index) => (
                  <tr
                    key={index}
                    className="shadow-md rounded-2xl border border-1 border-gray-100"
                  >
                    <td className="px-4 py-6 border-y border-gray-100  text-[#AFAFAF] rounded-l-2xl">
                      {order.id}
                    </td>
                    <td className="px-4 py-6 border-y border-gray-100  text-[#AFAFAF]">
                      {order.date}
                    </td>
                    <td className="px-4 py-6 border-y border-gray-100 font-semibold">
                      {order.amount}
                    </td>
                    <td className="px-4 py-6 border-y border-gray-100  text-[#AFAFAF]">
                      {order.orderType}
                    </td>

                    <td className="px-4 py-6 border-y border-gray-100 rounded-r-2xl text-[#AFAFAF]">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          className={`bg-primary font-semibold text-white px-3 rounded-[10px] text-xs flex gap-2 items-center py-3`}
                        >
                          Download
                        </button>
                        <Link
                          href={`/user/invoice/${order.id}`}
                          className="border border-gray-300 px-3 py-2.5 rounded-[10px] text-xs flex items-center text-primary font-bold"
                        >
                          View
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between p-4 mt-3">
            <p className="text-[10px] lg:text-[14px] text-gray-500">
              SHOWING 9 OF 32 RESULTS
            </p>
            <div className="flex items-center gap-1">
              <button
                className={`inline-flex h-8 w-8 items-center justify-center rounded-md ${
                  currentPage === 1
                    ? "bg-primary text-white"
                    : "border border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
                }`}
                onClick={() => setCurrentPage(1)}
              >
                1
              </button>
              <button
                className={`inline-flex h-8 w-8 items-center justify-center rounded-md ${
                  currentPage === 2
                    ? "bg-primary text-white"
                    : "border border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
                }`}
                onClick={() => setCurrentPage(2)}
              >
                2
              </button>
              <button
                className={`inline-flex h-8 w-8 items-center justify-center rounded-md ${
                  currentPage === 3
                    ? "bg-primary text-white"
                    : "border border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
                }`}
                onClick={() => setCurrentPage(3)}
              >
                3
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerInvoice;
