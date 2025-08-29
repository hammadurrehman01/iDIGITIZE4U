import Image from "next/image";
import React from "react";

const ChooseUsBox = ({ className, title, content, icon, iconSize }) => {
  return (
    <div
      className={`${className} lg:w-[340px] min-h-[414px] pl-[16px] pr-[19px] pb-[23px] pt-[16px] lg:pl-[26px] lg:pr-[30px] lg:pt-[60px] lg:pb-[54px] rounded-[40px]`}
    >
      <div>
        <div className="w-[80px] mx-auto h-[80px] rounded-full bg-[#F4F2F9] flex items-center justify-center">
          <Image
            src={icon}
            alt="icon"
            height={iconSize}
            width={iconSize}
            className=""
          />
        </div>
      </div>
      <div className="text-white">
        <h3 className="mt-[30px] text-[20px] font-semibold text-center">
          {title}
        </h3>
        <p
          className="text-base font-light text-center mt-[20px]  whychooseus-content"
          dangerouslySetInnerHTML={{ __html: content }}
        />
      </div>
    </div>
  );
};

export default ChooseUsBox;
