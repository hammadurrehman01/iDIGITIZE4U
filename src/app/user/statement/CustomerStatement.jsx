"use client";

import TopHeading from "@/components/common/afterLogin/TopHeading";
import MonthlyOrYearly from "@/components/common/dropdowns/MonthlyOrYearly";
import Months from "@/components/common/dropdowns/Months";
import Years from "@/components/common/dropdowns/Years";
import { Badge } from "lucide-react";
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

const getStatusBadge = (status) => {
  switch (status) {
    case "Cancelled":
      return (
        <div
          variant="destructive"
          className="bg-red-100 text-red-700 border border-1 border-red-700 hover:bg-red-100 p-2 rounded-xl"
        >
          {status}
        </div>
      );
    case "Completed":
      return (
        <div className="bg-green-100 text-green-700  border border-1 border-green-700 hover:bg-green-100 p-2 rounded-xl">
          {status}
        </div>
      );
    case "In Progress":
      return (
        <div
          variant="secondary"
          className="bg-purple-100 text-purple-700  border border-1 border-purple-700 hover:bg-purple-100 p-2 rounded-xl"
        >
          {status}
        </div>
      );
    case "Estimation Provided":
      return (
        <div className="bg-yellow-100 text-yellow-700  border border-1 border-yellow-700 hover:bg-yellow-100 p-2 rounded-xl">
          {status}
        </div>
      );
    case "Converted to Order":
      return (
        <div className="bg-blue-100 text-blue-700  border border-1 border-blue-700 p-2 rounded-xl">
          {status}
        </div>
      );
    default:
      return <Badge variant="secondary">{status}</Badge>;
  }
};

const CustomerStatement = ({ setIsSidebarOpen }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [statementCalender, setStatementCalender] = useState("Monthly");

  return (
    <div className="w-full lg:mt-0 lg:ml-5 lg:pt-4 max-w-full lg:max-w-[70%] mx-auto xl:max-w-full lg:bg-white xl:rounded-2xl lg:mr-5">
      <div className="flex flex-col justify-between lg:pb-4">
        <div className="pb-8 px-4 md:px-6 ">
          <TopHeading
            setIsSidebarOpen={setIsSidebarOpen}
            text="Download Statement"
          />
        </div>
        <div className="w-full mx-auto h-[1px] bg-gray-200" />

        <div className="flex flex-col xl:flex-row xl:items-center justify-between px-4 md:px-6 mt-4">
          <div className="flex flex-col lg:flex-row items-center gap-4">
            <div className="flex items-center gap-3 w-full">
              <MonthlyOrYearly setStatementCalender={setStatementCalender} />
              {statementCalender === "Monthly" && (
                <>
                  <Months />
                  <Years />
                </>
              )}
              {statementCalender === "Yearly" && <Years />}
            </div>
            <div className="flex flex-col w-full lg:flex-row items-center gap-1">
              <button className="w-full font-semibold bg-primary flex items-center justify-center text-white px-12 py-[14px] rounded-lg gap-[5px]">
                <Image
                  src="/user-dashboard/white-search.svg"
                  alt="icon"
                  height={12}
                  width={12}
                />
                <span className="text-[15px]">Search</span>
              </button>
              <button className="w-full mt-2 lg:mt-0 font-semibold bg-black flex items-center justify-center text-white px-12 py-[14px] rounded-lg gap-[5px]">
                Reset
              </button>
            </div>
          </div>
          <div>
            <div className="flex items-center justify-center lg:justify-start gap-3 py-4">
              <input id="wallet" type="checkbox" />
              <label
                htmlFor="wallet"
                className="text-primary text-[15px] font-semibold"
              >
                Wallet Payment Included
              </label>
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-lg shadow-sm border-0 overflow-scroll lg:overflow-hidden w-full bg-white">
        <div className="w-full overflow-x-auto">
          <table className="min-w-[1000px] px-4 w-full table-auto text-sm text-gray-700 border-separate border-spacing-y-4">
            <thead>
              <tr className="h-[80px] text-left text-[#6B6B6B] text-sm border border-y">
                <th className="px-4 text-center">ID</th>
                <th className="px-4 text-center">Design Name</th>
                <th className="px-4 text-center">Locations</th>
                <th className="px-4 text-center">Date</th>
                <th className="px-4 text-center">Order Type</th>
                <th className="px-4 text-center">Status</th>
                <th className="px-4 text-center">Amount</th>
                <th className="px-4 text-center">Action</th>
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
                    {order.designName}
                  </td>
                  <td className="px-4 py-6 border-y border-gray-100  text-[#AFAFAF]">
                    {order.location}
                  </td>
                  <td className="px-4 py-6 border-y border-gray-100  text-[#AFAFAF]">
                    {order.date}
                  </td>
                  <td className="px-4 py-6 border-y border-gray-100  text-[#AFAFAF]">
                    {order.orderType}
                  </td>
                  <td className="px-4 py-6 border-y border-gray-100 whitespace-nowrap">
                    {getStatusBadge(order.status)}
                  </td>
                  <td className="px-4 py-6 border-y border-gray-100  text-[#AFAFAF]">
                    {order.amount}
                  </td>
                  <td className="px-4 py-6 border-y border-gray-100 rounded-r-2xl text-[#AFAFAF]">
                    <div className="flex items-center  gap-2">
                      <button
                        className={`w-[170px] ${
                          index === 0 || index === 2 ? "bg-black" : "bg-primary"
                        } font-semibold text-white px-3 rounded-xl text-xs flex gap-2 items-center justify-center py-3`}
                      >
                        <Image
                          src="/user-dashboard/revision.svg"
                          alt="icon"
                          height={15}
                          width={15}
                        />
                        {index === 0 || index === 2
                          ? "Converted to Order"
                          : "Convert   to Order"}
                      </button>
                      <Link
                        href="/user/order-detail"
                        className="border border-gray-300 p-3 rounded-[10px] text-xs flex items-center text-primary"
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
  );
};

export default CustomerStatement;
