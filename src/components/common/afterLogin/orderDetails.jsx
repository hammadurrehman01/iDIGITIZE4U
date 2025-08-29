"use client";

import { hexToRGBA } from "@/helpers";
import { Badge, Check, X } from "lucide-react";
import Link from "next/link";
import { MdQuestionMark } from "react-icons/md";

const OrderDetails = ({ detail, activity }) => {
  return (
    <div className="lg:w-[315px]">
      {/* Order Details */}
      <div
        className="bg-white w-full rounded-xl pt-[21px] pb-[17px] shadow-sm border"
        style={{ filter: "drop-shadow(0px -1px 20px rgba(0, 0, 0, 0.20))" }}
      >
        <div className="border-b flex items-start justify-between pr-3">
          <span>
            <h2 className="font-semibold text-gray-800 px-4 mb-2 ">
              Order Details
            </h2>
            <div className="w-1/3 h-1 bg-primary ml-4" />
          </span>
          <div
            style={{
              backgroundColor: hexToRGBA(
                detail?.status?.color_code,
                detail?.status?.opacity
              ),
            }}
            className={`px-2 py-1 rounded-md text-xs`}
          >
            {detail?.status?.name}
          </div>
        </div>

        <div className="text-sm space-y-3 px-4 mt-3">
          <div className="flex justify-between">
            <span className="">Order ID</span>
            <span className="font-normal text-[#6B6B6B]">
              {detail?.order_id}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="">Order Created at</span>
            <span className="font-normal text-[#6B6B6B]">
              {detail?.order_created_at}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="">Order Type</span>
            <span className="font-normal text-[#6B6B6B]">
              {detail?.order_type?.name}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="">Price</span>
            <span className="font-normal text-[#6B6B6B]">
              {detail?.price ? `$${detail?.price}` : "-"}
            </span>
          </div>
        </div>
      </div>

      {/* Track Quotation */}
      <div
        className="bg-white rounded-xl shadow-sm border pt-[21px] pb-[17px] mt-5"
        style={{ filter: "drop-shadow(0px -1px 20px rgba(0, 0, 0, 0.20))" }}
      >
        <div className="border-b">
          <h2 className="font-semibold text-gray-800 px-4 mb-2 ">
            Track Order
          </h2>
          <div className="w-[40%] h-1 bg-primary ml-4" />
        </div>

        <div className="space-y-4 ml-4  relative border-l-2 border-primary  mt-3">
          {activity &&
            activity?.length > 0 &&
            activity
              ?.filter((n) => n?.is_shown === 1)
              .map((item, i) => (
                <div key={i} className="flex items-start space-x-3">
                  <div
                    className={`w-5 h-5 -ml-[11px] rounded-full border-2 flex items-center justify-center ${
                      item?.is_ticked
                        ? "bg-primary border-primary"
                        : "bg-white border-primary"
                    }`}
                  >
                    <Check className="w-3 h-3 text-white" />
                  </div>
                  <span
                    className={`text-sm ${
                      item.active ? "text-primary font-medium" : "text-gray-500"
                    }`}
                  >
                    {item.name}
                  </span>
                </div>
              ))}
        </div>
      </div>

      {/* Support */}
      <div
        className="bg-white rounded-xl pt-[21px] pb-[17px] shadow-sm border mt-5"
        style={{ filter: "drop-shadow(0px -1px 20px rgba(0, 0, 0, 0.20))" }}
      >
        <div className="border-b">
          <h2 className="font-semibold text-gray-800 px-4 mb-2">Support</h2>
          <div className="w-1/3 h-1 bg-primary ml-4" />
        </div>

        <div className="divide-y text-sm px-4">
          <Link
            href="/faqs"
            className="flex justify-between items-center py-3 text-blue-600 font-medium hover:underline"
          >
            <div>
              <div className="flex items-center gap-1">
                <div className="w-[14px] h-[14px] rounded-full  bg-primary flex items-center justify-center">
                  <MdQuestionMark className="text-white w-3 h-3" />
                </div>
                <span>FAQs</span>
              </div>
              <div className="text-gray-500 text-xs font-normal">
                Find Needed Answer
              </div>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default OrderDetails;
