import React from "react";

const SampleBox = ({ heading, text, className }) => {
  return (
    <div
      className={`${className} bg-primary w-[230px] xl:w-[270px] px-[20px] xl:pl-[27px] xl:pr-[70px] py-[20px] xl:py-[27px] rounded-[20px] text-white hidden lg:block`}
    >
      <h2 className="font-bold text-[20px]">{heading}</h2>
      <p className="font-light text-[12px]">{text}</p>
    </div>
  );
};

export default SampleBox;
