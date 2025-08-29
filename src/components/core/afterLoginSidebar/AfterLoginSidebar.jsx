"use client";
import MenuSvg from "@/assets/svg/menu-icon.svg";
import PhoneSvg from "@/assets/svg/phone-icon.svg";
import ServiceMenu from "@/components/layout/headers/guestHeader/menu/ServiceMenu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/mobileNavSheet";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

function AfterLoginSidebar({ accessToken }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <button onClick={() => setIsOpen(true)}>
        <Image
          alt="menu-button"
          title="menu-button"
          src={MenuSvg}
          width={50}
          height={50}
        />
      </button>
      <SheetContent className="bg-[#CFE1F5] w-[100%]">
        <SheetHeader>
          <SheetTitle></SheetTitle>
        </SheetHeader>
        <div className="px-[10px] py-[30px]">
          <div className="flex flex-col gap-y-[20px]">
            <Link
              href="/"
              onClick={() => setIsOpen(false)}
              className="inline-block text-[20px] text-black capitalize leading-normal hover:font-extrabold hover:text-primary"
            >
              Home
            </Link>
            <ServiceMenu />
            <Link
              href="/gallery"
              onClick={() => setIsOpen(false)}
              className="inline-block text-[20px] text-black capitalize leading-normal hover:font-extrabold hover:text-primary"
            >
              Gallery
            </Link>
            <Link
              href="/pricing"
              onClick={() => setIsOpen(false)}
              className="inline-block text-[20px] text-black capitalize leading-normal hover:font-extrabold hover:text-primary"
            >
              Pricing
            </Link>
            <Link
              href="/contact-us"
              onClick={() => setIsOpen(false)}
              className="inline-block text-[20px] text-black capitalize leading-normal hover:font-extrabold hover:text-primary"
            >
              Contact Us
            </Link>
            <Link
              href="#"
              onClick={() => setIsOpen(false)}
              className="inline-block text-[20px] text-black capitalize leading-normal hover:font-extrabold hover:text-primary"
            >
              Resources
            </Link>
          </div>
          {!accessToken ? (
            <>
              <div className="flex justify-center mt-[100px]">
                <a href="#" className="inline-flex justify-start items-center">
                  <Image
                    alt="Phone"
                    title="Phone"
                    src={PhoneSvg}
                    width={39}
                    height={39}
                  />
                  <div className="ml-[18px]">
                    <span className="text-[17px] font-medium text-primary leading-normal">
                      Call Anytime
                    </span>
                    <p className="text-[23px] max-xl:text-[14px] font-bold text-primary">
                      855-344-4872
                    </p>
                  </div>
                </a>
              </div>
            </>
          ) : (
            <div className="bg-primary p-[10px] rounded-[4px] flex gap-2.5 justify-center mt-[40px]">
              <Link
                href="#"
                className="bg-[#F2F5F9] text-primary font-medium text-[14px] rounded-[10px] py-[10px] px-[20px]"
              >
                Order Now
              </Link>{" "}
              <Link
                href="#"
                className="bg-black text-white font-medium text-[14px] rounded-[10px] py-[10px] px-[20px]"
              >
                Quote Now
              </Link>
            </div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}

export default AfterLoginSidebar;
