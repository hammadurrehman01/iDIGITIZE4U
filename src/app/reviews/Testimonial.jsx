"use client";

import { useMediaQuery } from "@/hooks/useMediaQuery";
import Image from "next/image";
import React from "react";
import { FaStar } from "react-icons/fa";

const Testimonial = ({
  customer,
  published_at,
  rating,
  text,
  uploaded_files,
}) => {
  const isDesktop = useMediaQuery("(min-width: 768px)");

  return (
    <div className="mt-[42px]">
      <div className="border border-primary rounded-lg p-4 md:p-8">
        <Image
          alt="quote-mark"
          src="/images/services/testimonial-quot.svg"
          width={42}
          height={31}
        />
        <div className="flex mb-2 mt-3">
          {Array.from({ length: 5 }, (_, i) =>
            rating - 1 >= i ? (
              <FaStar
                key={i}
                className="text-yellow-400 text-[24px] mr-[8px]"
              />
            ) : (
              <FaStar key={i} className="text-[#D9D9D9] text-[24px] mr-[8px]" />
            )
          )}
        </div>
        <p className="text-[#0066CC] text-sm md:text-base italic mb-4">
          {text}
        </p>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Image
              alt="dp"
              src="/images/services/dp.svg"
              width={36}
              height={36}
            />
            <span className="text-[#0066CC] font-semibold text-2xl">
              {customer?.name}
            </span>
          </div>

          <span className="text-[#0066CC] text-sm">{published_at}</span>
        </div>
        {uploaded_files && uploaded_files?.length > 0 && (
          <div className="bg-primary h-[1px] mt-7"></div>
        )}
        <div className="flex items-center gap-4 mt-6">
          {uploaded_files &&
            uploaded_files?.length > 0 &&
            uploaded_files.map((file, i) => (
              <Image
                key={file?.id}
                alt={file?.file_name}
                src={file?.file_url}
                width={141}
                height={116}
              />
            ))}
        </div>{" "}
      </div>
    </div>
  );
};

export default Testimonial;
