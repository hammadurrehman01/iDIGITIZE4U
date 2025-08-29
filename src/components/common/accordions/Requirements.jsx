"use client";

import Modal from "@/components/ui/modal";
import { stringEndsWithAny } from "@/helpers";
import { imageExtensions } from "@/lib/utils";
import {
  quotationFiles,
  quotationFilesDelete,
} from "@/services/(dashboard)/quotations";
import * as Accordion from "@radix-ui/react-accordion";
import { ArrowBigDown, ChevronDown, ChevronUp, Paperclip } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

export default function Requirements({
  details,
  title = "Requirements",
  files,
  quotation_id,
  customer,
  setSelectedFile,
  setIsModalOpen,
  detailPage = "quotation",
}) {
  const downloadAllFile = async (quotation_id, value, message_id) => {
    let dataToSend = {};
    if (detailPage === "quotation") {
      dataToSend = {
        quotation_id: quotation_id,
        value: value,
        message_id: message_id,
      };
    } else {
      dataToSend = {
        order_id: quotation_id,
        value: value,
        message_id: message_id,
      };
    }
    try {
      const res = await quotationFiles(
        dataToSend,
        customer?.access_token,
        detailPage
      );
      window.open(res?.response?.download_url, "_self");
      if (res?.response?.filename) {
        quotationFilesDelete(res?.response?.filename, customer?.access_token);
      }
    } catch (error) {
      console.log("err", error);
    }
  };

  const downloadFile = async (url, name) => {
    try {
      const response = await fetch(url);
      const blob = await response.blob();

      const blobUrl = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = blobUrl;
      link.download = name || "download";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(blobUrl);
    } catch (error) {
      console.error("Failed to download file:", error);
    }
  };

  return (
    <>
      <Accordion.Root
        type="single"
        collapsible={true}
        defaultValue="item-1"
        className="w-full rounded-lg lg:border bg-white mt-3 lg:ml-6"
      >
        <Accordion.Item value="item-1">
          <Accordion.Header className="flex">
            <Accordion.Trigger className="flex w-full items-center justify-between p-4 pb-4 lg:pb-0 font-medium transition lg:hover:bg-gray-50 [&[data-state=open]>svg[id=chevronDown]]:hidden [&[data-state=open]>svg[id=chevronUp]]:inline-block lg:border-b rounded-xl ">
              <div>
                <div className="text-black text-lg font-semibold pb-3">
                  {title}
                </div>
                <div className="h-1 w-30 mr-auto bg-primary" />
              </div>
              <ChevronDown
                id="chevronDown"
                className="h-7 w-7 shrink-0 transition-transform duration-200 text-primary"
              />
              <ChevronUp
                id="chevronUp"
                className="h-7 w-7 shrink-0 transition-transform duration-200 hidden text-primary"
              />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content className="px-4 pb-4 mt-6 data-[state=closed]:animate-slideUp data-[state=open]:animate-slideDown">
            <div className="flex flex-col items-start md:flex-row gap-6">
              {/* Left Table */}
              <div className="text-sm rounded-[20px] overflow-hidden border border-1 md:w-1/2">
                {details &&
                  details?.length > 0 &&
                  details?.map((item, i) => (
                    <TableRow key={i} label={item?.key} value={item?.value} />
                  ))}
              </div>

              <div className="md:w-1/2">
                {files && files?.length > 0 && (
                  <div className="font-semibold mb-2 flex items-center justify-between pr-3 gap-1 text-[#898989]">
                    <div className="flex items-center gap-2">
                      {" "}
                      <Paperclip />{" "}
                      <span className="uppercase">Attachments</span>
                    </div>
                    <div
                      onClick={() =>
                        downloadAllFile(quotation_id, detailPage, "")
                      }
                      className="w-4 lg:w-5 h-4 lg:h-5 border lg:border-2 border-primary rounded-full flex items-center justify-center cursor-pointer"
                    >
                      <ArrowBigDown className="text-primary" fill="#0E6ACE" />
                    </div>
                  </div>
                )}
                <div className="grid grid-cols-3 gap-4 overflow-y-auto max-h-96">
                  {files?.map((image, i) => (
                    <div key={i} className=" bg-white relative">
                      <div className="rounded-[10px] border border-[#EBF0ED] p-3">
                        <div
                          onClick={() =>
                            downloadFile(image?.file_url, image?.file_name)
                          }
                          className="cursor-pointer bg-white w-4 h-4 border lg:border-2 border-primary rounded-full flex items-center justify-center absolute right-2 lg:right-4 top-3 lg:top-4"
                        >
                          <ArrowBigDown
                            height={15}
                            width={15}
                            className="text-primary"
                            fill="#0E6ACE"
                          />
                        </div>
                        <div
                          onClick={() => {
                            setIsModalOpen(true);
                            setSelectedFile(image?.file_url);
                          }}
                        >
                          <Image
                            src={
                              stringEndsWithAny(
                                image?.file_name,
                                imageExtensions
                              )
                                ? image?.file_url
                                : "/images/file.svg"
                            }
                            alt="Attachment"
                            width={300}
                            height={250}
                            className="object-contain w-full h-auto cursor-pointer"
                          />
                        </div>
                      </div>
                      <p className="text-xs text-left mt-1 font-medium break-words">
                        {image?.file_name}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Accordion.Content>
        </Accordion.Item>
      </Accordion.Root>
    </>
  );
}

function TableRow({ label, value }) {
  return (
    <div
      className={`flex justify-between border-b bg-gray-50 border-1 border-[#EBF0ED] ${
        label === "Design Name" && "rounded-t-[20px]"
      }`}
    >
      <span
        className={`font-semibold w-[40%] border-r-2 border-[#EBF0ED] py-3 pl-5 `}
      >
        {label}
      </span>
      <span className="text-gray-600 pl-2.5 pt-3 w-[70%] text-left pr-4 pb-4 break-words">
        {value ? value.split(",").join(", ") : "-"}
      </span>
    </div>
  );
}
