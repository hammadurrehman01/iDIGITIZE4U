"use client";

import Modal from "@/components/ui/modal";
import { hexToRGBA } from "@/helpers";
import { useBodyScrollLock } from "@/hooks/useBodyScrollLock";
import { cancelQuotation } from "@/services/(dashboard)/quotations";
import { useMutation } from "@tanstack/react-query";
import { Badge, Check, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { MdQuestionMark } from "react-icons/md";
import { useSelector } from "react-redux";

const Details = ({ detail, activity }) => {
  const [isModalOpen, setIsModalOpen] = useState(null);
  const router = useRouter();
  const customer = useSelector((state) => state?.auth?.customer);
  useBodyScrollLock(isModalOpen);

  const { mutate } = useMutation({
    mutationKey: ["cancelQuotation"],
    mutationFn: cancelQuotation,
  });

  const cancelQuotationFunc = () => {
    mutate(
      { id: detail?.quotation_id, token: customer?.access_token },
      {
        onSuccess: (e) => {
          router.push("/user/quote");
        },
        onError: (e) => {
          console.log("e", e);
        },
      }
    );
  };

  return (
    <div className="lg:w-[315px]">
      {/* Quote Details */}
      <div
        className="bg-white w-full rounded-xl pt-[21px] pb-[17px] shadow-sm border"
        style={{ filter: "drop-shadow(0px -1px 20px rgba(0, 0, 0, 0.20))" }}
      >
        <div className="border-b flex items-start justify-between pr-3">
          <span>
            <h2 className="font-semibold text-gray-800 px-4 mb-2 ">
              Quote Details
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
            <span className="">Quote ID</span>
            <span className="font-normal text-[#6B6B6B]">
              {detail?.quotation_id}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="">Stitches</span>
            <span className="font-normal text-[#6B6B6B]">
              {detail?.stiches ?? "-"}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="">Quotation Created At</span>
            <span className="font-normal text-[#6B6B6B]">
              {detail?.quotation_created_at}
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
            Track Quotation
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
          {detail?.status?.name === "In Progress" && (
            <button
              onClick={() => setIsModalOpen(true)}
              className="flex justify-between items-center py-3 text-red-600 font-medium hover:underline"
            >
              <div>
                <div className="flex items-center gap-1">
                  <div className="w-[14px] h-[14px] rounded-full bg-red-600 flex items-center justify-center">
                    <X className="text-white w-3 h-3" />
                  </div>
                  <span> Cancel Quotation</span>
                </div>
                <div className="text-gray-500 text-xs font-normal">
                  Resolve Quotation Issue
                </div>
              </div>
            </button>
          )}
        </div>
      </div>
      {isModalOpen && (
        <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(null)}>
          <div className="bg-[#E6F0FC] rounded-[20px] py-10 px-4 flex flex-col justify-center items-center">
            <Image
              src="/images/quote-icon.png"
              height={98}
              width={98}
              alt="quote icon"
            />
            <p className="mt-2 font-medium lg:text-3xl">
              Are you sure you want to cancel this quotation ?
            </p>
            <div className="flex items-center justify-center gap-[18px] mt-7 w-full">
              <button
                onClick={() => setIsModalOpen(null)}
                className="py-5 px-6 rounded-full text-white bg-[#0E6ACE] text-base font-bold uppercase w-full max-w-[158px] text-center"
              >
                No
              </button>
              <button
                onClick={cancelQuotationFunc}
                className={`py-5 px-6 bg-black text-white rounded-full text-base font-bold uppercase w-full max-w-[158px] text-center`}
              >
                yes
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default Details;
