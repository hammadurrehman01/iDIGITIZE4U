import Image from "next/image";
import React from "react";

const Steps = ({ image, heading, text, miniText, className, isDesktop }) => {
  return (
    <>
      <div
        className={`${className} flex  flex-row lg:flex-col gap-5 lg:hidden`}
      >
        <Image
          src={image}
          alt="step-image"
          width={isDesktop ? 259 : 163}
          height={201}
        />
        <div className="text-white self-center">
          <h4 className="font-semibold text-base lg:text-center">{heading}</h4>
          <p className="font-light text-[14px] ">{text}</p>
          <span className="font-light text-[12px] ml-3">{miniText}</span>
        </div>
      </div>
    </>
  );
};

export default Steps;
