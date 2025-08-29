"use client";

import LogoSvg from "@/assets/svg/logo.svg";
import * as Accordion from "@radix-ui/react-accordion";
import { ArrowBigDown, ChevronDown, ChevronUp, Paperclip } from "lucide-react";
import Image from "next/image";
import CTASection from "../CTASection";
import MessageInput from "../MessageInput";

export default function Message({ detailPage }) {
  return (
    <div className="bg-white rounded-xl pb-8 mb-3">
      <Accordion.Root
        type="single"
        collapsible
        defaultValue="item-1"
        className="w-full rounded-lg lg:border mt-3"
      >
        <Accordion.Item value="item-1">
          <Accordion.Header className="flex">
            <Accordion.Trigger className="flex w-full items-center justify-between p-4 pb-4 lg:pb-0 font-medium transition lg:hover:bg-gray-50 [&[data-state=open]>svg[id=chevronDown]]:hidden [&[data-state=open]>svg[id=chevronUp]]:inline-block lg:border-b">
              <div>
                <span className="text-primary lg:text-black">Message</span>
                <div className="h-1 bg-primary w-full mr-auto mt-2 hidden lg:block text-primary" />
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
          <Accordion.Content className="p-4 data-[state=closed]:animate-slideUp data-[state=open]:animate-slideDown">
            <div className="rounded-md border p-4 space-y-4 text-sm bg-white">
              {/* Header section */}
              <div className="flex items-center gap-4 lg:pl-8 mt-6">
                <div className="">
                  <div className="w-[94px] h-[94px] rounded-full border border-primary flex items-center justify-center overflow-hidden">
                    <Image
                      src={LogoSvg}
                      alt="logo"
                      width={70}
                      height={70}
                      className="object-contain"
                    />
                  </div>
                </div>
                <div>
                  <h2 className="font-semibold">Idigitize4u</h2>
                  <p className="text-gray-500 text-[10px] lg:text-sm">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                    do eiusmod tempor incididunt ut labore et dolore magna
                    aliqua. Ut enim ad minim veniam, quis nostrud
                  </p>
                </div>
              </div>

              <div className="lg:pl-[139px]">
                {/* Stitches & Price */}
                <div className="flex gap-6 text-base font-medium ">
                  <div className="text-[10px] lg:text-base">
                    <span>Stitches:</span>
                    <span className="font-light text-gray-700">15000</span>
                  </div>
                  <div className="text-[10px] lg:text-base">
                    <span> Price:</span>
                    <span className="text-blue-600 font-semibold">15$</span>
                  </div>
                </div>

                {/* Attachments */}
                <div className="mt-5">
                  <div className="font-semibold mb-2 flex items-center pr-3 gap-1 text-[#898989]">
                    <div className="flex items-center gap-2">
                      <Paperclip className="w-4 h-4" />
                      <span className="uppercase text-[12px] lg:text-base">
                        Attachments
                      </span>
                    </div>
                    <div className="w-4 h-4 border lg:border-2 border-primary rounded-full flex items-center justify-center">
                      <ArrowBigDown className="text-primary" fill="#0E6ACE" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2 lg:gap-4 w-[80%] lg:w-[35%]">
                    {Array.from({ length: 2 }).map((_, i) => (
                      <div key={i} className="rounded p-1 bg-white">
                        <Image
                          src="/user-dashboard/attachment-one.svg" // Replace with actual image URL
                          alt="Attachment"
                          width={80}
                          height={80}
                          className="object-contain w-full h-auto"
                        />
                        <p className="text-xs mt-1 text-left font-medium">
                          abcdefg.jpeg
                        </p>
                        <p className="text-xs text-left text-gray-500">14 MB</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              {/* CTA Row */}
              <CTASection className="" detailPage="quote" />
            </div>
          </Accordion.Content>
        </Accordion.Item>
      </Accordion.Root>

      <MessageInput />
    </div>
  );
}
