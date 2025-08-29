"use client";

import TopHeading from "@/components/common/afterLogin/TopHeading";
import * as Tabs from "@radix-ui/react-tabs";
import { Badge } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { getEmailVerifyStatus } from "@/services/(auth)/email-verify-status";
import Loader from "@/components/core/Loader";

const CustomerDashboard = ({
  setIsSidebarOpen,
  data,
  isFetching,
  access_token,
}) => {
  const activeQuotations = data?.active_quotations;
  const activeOrders = data?.active_orders;
  const activeRevisions = data?.active_revisions;

 

  return (
    <div className="px-4 md:px-6 w-full mt-4 max-w-full lg:max-w-[70%] mx-auto xl:max-w-full">
      <TopHeading setIsSidebarOpen={setIsSidebarOpen} text="Dashboard" />
      <div className="mt-[22px] mx-auto w-full space-y-6 ">
        {/* Header */}
        {/* Metrics Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className={`rounded-2xl bg-white border-0 pl-6 pr-5 py-6`}>
            <div className={`flex items-center justify-start rounded gap-2 `}>
              <Image
                src="/user-dashboard/total-orders-icons.svg"
                alt="icon"
                height={20}
                width={20}
              />
              <p className="text-[14px]  font-medium text-gray-500 uppercase tracking-wide">
                TOTAL ORDERS
              </p>
            </div>

            <p className="text-[42px] font-bold text-gray-900 mt-1  text-left">
              {data?.overview?.total_orders}
            </p>
          </div>
          <div className={`rounded-2xl bg-white border-0 pl-6 pr-5 py-6`}>
            <div className={`flex items-center justify-start rounded gap-2 `}>
              <Image
                src="/user-dashboard/spent-order-ison.svg"
                alt="icon"
                height={20}
                width={20}
              />
              <p className="text-[14px]  font-medium text-gray-500 uppercase tracking-wide">
                SPENT ORDERS
              </p>
            </div>

            <p className="text-[42px] font-bold text-gray-900 mt-1  text-left">
              ${data?.overview?.amount_spent}
            </p>
          </div>
          <div className={`rounded-2xl bg-white border-0 pl-6 pr-5 py-6`}>
            <div className={`flex items-center justify-start rounded gap-2 `}>
              <Image
                src="/user-dashboard/revision-order-icon.svg"
                alt="icon"
                height={20}
                width={20}
              />
              <p className="text-[14px]  font-medium text-gray-500 uppercase tracking-wide">
                REVISION ORDER
              </p>
            </div>

            <p className="text-[42px] font-bold text-gray-900 mt-1  text-left">
              {data?.overview?.in_revision_orders}
            </p>
          </div>
          <div className={`rounded-2xl bg-white border-0 pl-6 pr-5 py-6`}>
            <div className={`flex items-center justify-start rounded gap-2 `}>
              <Image
                src="/user-dashboard/cancel-order-icon.svg"
                alt="icon"
                height={20}
                width={20}
              />
              <p className="text-[14px]  font-medium text-gray-500 uppercase tracking-wide">
                CANCELLED ORDERS
              </p>
            </div>

            <p className="text-[42px] font-bold text-gray-900 mt-1  text-left">
              {data?.overview?.cancelled_orders}
            </p>
          </div>
        </div>

        {/* Orders Table */}
        <div className="rounded-lg bg-white shadow-[0px_4px_20px_0px_rgba(0,0,0,0.10)] border-0">
          <Tabs.Root defaultValue="active-orders" className="w-full pt-6">
            <Tabs.List className="flex w-full lg:grid lg:grid-cols-3 p-0 bg-transparent overflow-x-auto gap-2 px-5 max-sm:space-x-6">
              <Tabs.Trigger
                value="active-orders"
                className="cursor-pointer flex-shrink-0 whitespace-nowrap min-w-max py-2 text-sm font-medium text-[#898989] data-[state=active]:font-bold data-[state=active]:text-black data-[state=active]:border-b-[5px] data-[state=active]:border-blue-600 data-[state=active]:w-fit lg:data-[state=active]:w-1/2 data-[state=active]:mx-auto focus:outline-none"
              >
                Active Orders ({activeOrders?.length})
              </Tabs.Trigger>
              <Tabs.Trigger
                value="active-revisions"
                className="cursor-pointer flex-shrink-0 whitespace-nowrap min-w-max py-2 text-sm font-medium text-[#898989] data-[state=active]:font-bold data-[state=active]:text-black data-[state=active]:border-b-[5px] data-[state=active]:border-blue-600 data-[state=active]:w-fit lg:data-[state=active]:w-1/2 data-[state=active]:mx-auto focus:outline-none"
              >
                Active Revisions ({activeRevisions?.length})
              </Tabs.Trigger>
              <Tabs.Trigger
                value="active-quotations"
                className="cursor-pointer flex-shrink-0 whitespace-nowrap min-w-max py-2 text-sm font-medium text-[#898989] data-[state=active]:font-bold data-[state=active]:text-black data-[state=active]:border-b-[5px] data-[state=active]:border-blue-600 data-[state=active]:w-fit lg:data-[state=active]:w-1/2 data-[state=active]:mx-auto focus:outline-none"
              >
                Active Quotations ({activeQuotations?.length})
              </Tabs.Trigger>
            </Tabs.List>

            <Tabs.Content value="active-orders" className="mt-0">
              <div className="mt-[22px] mx-auto w-full space-y-6 bg-white">
                <div className="w-full mx-auto h-[1px] bg-gray-200" />
                <div className=" px-4 md:px-6 rounded-lg shadow-sm border-0 overflow-scroll lg:overflow-hidden w-full">
                  <div className="w-full overflow-x-auto">
                    <table className="min-w-[1024px] w-full table-auto text-sm text-gray-700 border-separate border-spacing-y-4">
                      <thead>
                        <tr className="h-[80px] text-left text-[#6B6B6B] text-sm border border-y">
                          <th className="px-4 text-center font-medium flex items-center min-h-20 gap-2 justify-center cursor-pointer whitespace-nowrap">
                            ID
                          </th>
                          <th className="px-4 text-center font-medium">
                            Design Name
                          </th>
                          <th className="px-4 text-center font-medium flex items-center min-h-20 gap-4 justify-center cursor-pointer whitespace-nowrap">
                            Date
                          </th>
                          <th className="px-4 text-center font-medium whitespace-nowrap">
                            Order Type
                          </th>
                          <th className="px-4 text-center font-medium whitespace-nowrap">
                            Amount
                          </th>
                          <th className="px-4 text-center font-medium whitespace-nowrap">
                            Action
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
                        ) : activeOrders?.length > 0 ? (
                          activeOrders?.map((order, index) => (
                            <tr
                              key={index}
                              className="shadow-md rounded-2xl border border-1 border-gray-100 whitespace-nowrap"
                            >
                              <td className="px-4 py-6 border-y border-gray-100 flex gap-3 items-center justify-center min-h-[92px] text-[#AFAFAF] rounded-l-2xl whitespace-nowrap">
                                {order.order_id}
                              </td>
                              <td className="px-4 py-6 border-y border-gray-100  text-[#AFAFAF] whitespace-nowrap">
                                {order.design_name}
                              </td>
                              <td className="px-4 py-6 border-y border-gray-100  text-[#AFAFAF] whitespace-nowrap">
                                {order.date}
                              </td>
                              <td className="px-4 py-6 border-y border-gray-100  text-[#AFAFAF] whitespace-nowrap">
                                {order.order_type}
                              </td>
                              <td className="text-black px-4 py-6 border-y border-gray-100 font-medium">
                                {!order?.amount ? "-" : `$${order.amount}`}
                              </td>
                              <td className="px-4 py-6 border-y border-gray-100 rounded-r-2xl text-[#AFAFAF]">
                                <div className="flex items-center justify-center gap-2">
                                  <Link
                                    href={`/user/order/${order?.order_id}`}
                                    className="border border-gray-300 p-3 rounded-[10px] text-xs flex items-center text-primary"
                                  >
                                    View
                                  </Link>
                                </div>
                              </td>
                            </tr>
                          ))
                        ) : (
                          <tr>
                            <td colSpan={9}>
                              <div className="w-[100%] h-[400px] text-[1.5rem] flex justify-center font-semibold items-center">
                                <h3>No Record Found</h3>
                              </div>
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </Tabs.Content>

            <Tabs.Content value="active-revisions">
              <div className="mt-[22px] mx-auto w-full space-y-6 bg-white">
                <div className="w-full mx-auto h-[1px] bg-gray-200" />
                <div className=" px-4 md:px-6 rounded-lg shadow-sm border-0 overflow-scroll lg:overflow-hidden w-full">
                  <div className="w-full overflow-x-auto">
                    <table className="min-w-[1024px] w-full table-auto text-sm text-gray-700 border-separate border-spacing-y-4">
                      <thead>
                        <tr className="h-[80px] text-left text-[#6B6B6B] text-sm border border-y">
                          <th className="px-4 text-center font-medium flex items-center min-h-20 gap-2 justify-center cursor-pointer whitespace-nowrap">
                            ID
                          </th>
                          <th className="px-4 text-center font-medium">
                            Design Name
                          </th>
                          <th className="px-4 text-center font-medium flex items-center min-h-20 gap-4 justify-center cursor-pointer whitespace-nowrap">
                            Date
                          </th>
                          <th className="px-4 text-center font-medium whitespace-nowrap">
                            Order Type
                          </th>
                          <th className="px-4 text-center font-medium whitespace-nowrap">
                            Amount
                          </th>
                          <th className="px-4 text-center font-medium whitespace-nowrap">
                            Action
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
                        ) : activeRevisions?.length > 0 ? (
                          activeRevisions?.map((order, index) => (
                            <tr
                              key={index}
                              className="shadow-md rounded-2xl border border-1 border-gray-100 whitespace-nowrap"
                            >
                              <td className="px-4 py-6 border-y border-gray-100 flex gap-3 items-center justify-center min-h-[92px] text-[#AFAFAF] rounded-l-2xl whitespace-nowrap">
                                {order.order_id}
                              </td>
                              <td className="px-4 py-6 border-y border-gray-100  text-[#AFAFAF] whitespace-nowrap">
                                {order.design_name}
                              </td>
                              <td className="px-4 py-6 border-y border-gray-100  text-[#AFAFAF] whitespace-nowrap">
                                {order.date}
                              </td>
                              <td className="px-4 py-6 border-y border-gray-100  text-[#AFAFAF] whitespace-nowrap">
                                {order.order_type}
                              </td>
                              <td className="text-black px-4 py-6 border-y border-gray-100 font-medium">
                                {!order?.amount ? "-" : `$${order.amount}`}
                              </td>
                              <td className="px-4 py-6 border-y border-gray-100 rounded-r-2xl text-[#AFAFAF]">
                                <div className="flex items-center justify-center gap-2">
                                  <Link
                                    href={`/user/order/${order?.order_id}`}
                                    className="border border-gray-300 p-3 rounded-[10px] text-xs flex items-center text-primary"
                                  >
                                    View
                                  </Link>
                                </div>
                              </td>
                            </tr>
                          ))
                        ) : (
                          <tr>
                            <td colSpan={9}>
                              <div className="w-[100%] h-[400px] text-[1.5rem] flex justify-center font-semibold items-center">
                                <h3>No Record Found</h3>
                              </div>
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </Tabs.Content>

            <Tabs.Content value="active-quotations">
              <div className="mt-[22px] mx-auto w-full space-y-6 bg-white">
                <div className="w-full mx-auto h-[1px] bg-gray-200" />
                <div className=" px-4 md:px-6 rounded-lg shadow-sm border-0 overflow-scroll lg:overflow-hidden w-full">
                  <div className="w-full overflow-x-auto">
                    <table className="min-w-[1024px] w-full table-auto text-sm text-gray-700 border-separate border-spacing-y-4">
                      <thead>
                        <tr className="h-[80px] text-left text-[#6B6B6B] text-sm border border-y">
                          <th className="px-4 text-center font-medium flex items-center min-h-20 gap-2 justify-center cursor-pointer whitespace-nowrap">
                            ID
                          </th>
                          <th className="px-4 text-center font-medium">
                            Design Name
                          </th>
                          <th className="px-4 text-center font-medium flex items-center min-h-20 gap-4 justify-center cursor-pointer whitespace-nowrap">
                            Date
                          </th>
                          <th className="px-4 text-center font-medium whitespace-nowrap">
                            Order Type
                          </th>
                          <th className="px-4 text-center font-medium whitespace-nowrap">
                            Stitches
                          </th>
                          <th className="px-4 text-center font-medium whitespace-nowrap">
                            Amount
                          </th>
                          <th className="px-4 text-center font-medium whitespace-nowrap">
                            Action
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
                        ) : activeQuotations?.length > 0 ? (
                          activeQuotations.map((order, index) => (
                            <tr
                              key={index}
                              className="shadow-md rounded-2xl border border-1 border-gray-100 whitespace-nowrap"
                            >
                              <td className="px-4 py-6 border-y border-gray-100 flex gap-3 items-center min-h-[92px] justify-center text-[#AFAFAF] rounded-l-2xl whitespace-nowrap">
                                {order.quotation_id}
                              </td>
                              <td className="px-4 py-6 border-y border-gray-100  text-[#AFAFAF] whitespace-nowrap">
                                {order.design_name}
                              </td>
                              <td className="px-4 py-6 border-y border-gray-100  text-[#AFAFAF] whitespace-nowrap">
                                {order.date}
                              </td>
                              <td className="px-4 py-6 border-y border-gray-100  text-[#AFAFAF] whitespace-nowrap">
                                {order?.quotationType}
                              </td>
                              <td className="text-black px-4 py-6 border-y border-gray-100 font-medium">
                                {!order?.stiches ? "-" : order.stiches}
                              </td>
                              <td className="text-black px-4 py-6 border-y border-gray-100 font-medium">
                                {!order?.amount ? "-" : `$${order.amount}`}
                              </td>
                              <td className="px-4 py-6 border-y border-gray-100 rounded-r-2xl text-[#AFAFAF]">
                                <div className="flex items-center justify-center gap-2">
                                  <Link
                                    href={`/user/quote/${order?.quotation_id}`}
                                    className="border border-gray-300 p-3 rounded-[10px] text-xs flex items-center text-primary"
                                  >
                                    View
                                  </Link>
                                </div>
                              </td>
                            </tr>
                          ))
                        ) : (
                          <tr>
                            <td colSpan={9}>
                              <div className="w-[100%] h-[400px] text-[1.5rem] flex justify-center font-semibold items-center">
                                <h3>No Record Found</h3>
                              </div>
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </Tabs.Content>
          </Tabs.Root>
        </div>
      </div>
    </div>
  );
};

export default CustomerDashboard;
