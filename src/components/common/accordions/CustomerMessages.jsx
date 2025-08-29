"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { ArrowBigDown, ChevronDown, ChevronUp, Download } from "lucide-react";
import Image from "next/image";
import { messages } from "./data";
import { imageExtensions } from "@/lib/utils";
import { stringEndsWithAny } from "@/helpers";

export default function CustomerMessages() {
  return (
    <>
      {messages.map((message, index) => (
        <Accordion.Root
          key={index}
          type="single"
          collapsible
          defaultValue="item-1"
          className="w-full rounded-lg border mt-3 pb-3 bg-white lg:ml-6"
        >
          <Accordion.Item value="item-1">
            <Accordion.Header>
              <Accordion.Trigger className="flex w-full items-center justify-between p-4 text-lg font-semibold text-primary transition hover:bg-gray-50 pb-3 [&[data-state=open]>svg[id=chevronDown]]:hidden [&[data-state=open]>svg[id=chevronUp]]:inline-block border-b">
                <div>
                  <div className="text-black text-lg font-semibold pb-1.5">
                    Message From {message.sender}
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

            <Accordion.Content className="p-4 -space-y-5 data-[state=closed]:animate-slideUp data-[state=open]:animate-slideDown">
              <div className="pb-3  border px-4 bg-gray-50 rounded-[20px]">
                <div className={`flex gap-4 items-start rounded-xl pt-8 `}>
                  <Image
                    src={message.avatar}
                    alt={message.sender}
                    width={80}
                    height={80}
                    className="rounded-full object-cover"
                  />
                  <div className="flex-1 space-y-1">
                    <p className="font-medium">{message.sender}</p>
                    <p className="text-gray-600 text-sm">{message.message}</p>
                  </div>
                </div>
                <p className="text-xs text-gray-400 mt-1 text-end">
                  {message.date}
                </p>
              </div>
              {message.images && message.images.length > 0 && (
                <>
                  <div className="flex items-center justify-between">
                    <p className="pt-7 font-semibold">Attachments</p>
                    <button className="mt-12 flex items-center justify-center gap-2.5 rounded-md bg-black px-5 py-3 text-white w-full lg:w-auto">
                      <Download className="!w-3 !h-3" />
                      <span className="text-[10px] font-semibold">
                        Download All
                      </span>
                    </button>
                  </div>
                  <div className="flex pt-7 gap-3 pb-12">
                    {message.images.map((image, i) => (
                      <div key={i}>
                        <div className="rounded px-3 border py-2 relative w-[158px] h-[149px]">
                          <div className="cursor-pointer w-3 h-3 border lg:border-2 border-primary rounded-full flex items-center justify-center absolute right-2 lg:right-4 top-3 lg:top-4">
                            <ArrowBigDown
                              className="text-primary cursor-pointer"
                              fill="#0E6ACE"
                            />
                          </div>
                          <Image
                            src={
                              stringEndsWithAny(
                                image?.name,
                                imageExtensions
                              )
                                ? image?.link
                                : "/images/file.svg"
                            }
                            alt={image?.name}
                            width={80}
                            height={80}
                            className="mx-auto w-[80%]"
                          />
                        </div>
                        <p className="text-xs text-left mt-1 font-medium">
                          {image.name}
                        </p>
                      </div>
                    ))}
                  </div>
                </>
              )}

              {/* <div
                className={`gap-4 items-start border rounded-xl px-4 pt-8 py-12 bg-gray-50`}
              >
                <div className="flex items-center gap-[17px]">
                  <Image
                    src="/user-dashboard/chat-company-logo.svg"
                    alt="avatar"
                    width={100}
                    height={100}
                    className="rounded-full object-cover"
                  />
                  <div className="flex-1 space-y-1">
                    <p className="font-medium">iDIGITIZE4U</p>
                    <p className="text-gray-600 text-sm">
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit,
                      sed do eiusmod tempor incididunt ut labore et dolore magna
                      aliqua. Ut enim ad minim veniam, quis nostrud
                    </p>
                    <p className="text-xs text-gray-400 mt-1">10:10 AM</p>
                  </div>
                </div>
                <div className="border border-t-none rounded-md mx-3 p-4 shadow-sm bg-gray-100 mt-[42px]">
                  <div className="flex items-center justify-between">
                    <h4 className="font-semibold mb-2">
                      Here Is Your Custom Offer
                    </h4>
                    <p className="text-[25px] font-bold text-primary">
                      Total: $10
                    </p>
                  </div>
                  <div className="border rounded-md py-[29px] px-[18px] bg-white text-sm mt-7 text-[#6B6B6B] flex items-center justify-between">
                    <div> This Will Cost You $10. Please Accept $</div>
                    <div className="flex justify-between items-center gap-1  text-sm">
                      <span>Your Offer Includes:</span>
                      <Clock className="text-primary" />
                      <span className="font-medium text-primary">
                        2 Days Delivery
                      </span>
                    </div>
                  </div>

                   <div className="mt-4 flex justify-end gap-3">
                    <button className="px-4 py-2 text-sm text-primary font-semibold">
                      No thanks
                    </button>
                    <button className="px-4 py-2 text-sm bg-primary text-white font-semibold rounded-lg">
                      Continue
                    </button>
                  </div>
                </div>
                <CTASection className="!mt-3" />
              </div> */}
            </Accordion.Content>
            {/* <MessageInput /> */}
          </Accordion.Item>
        </Accordion.Root>
      ))}
    </>
  );
}
