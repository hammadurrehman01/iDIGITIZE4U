import Link from "next/link";
import React from "react";

function CustomPlaceOrderBlue({ text, textInMobile, buttonText, className }) {
  return (
    <section className="bg-[url(/images/services/bottom-headline-bg.svg)] max-md:bg-[url(/images/order-bg2.svg)] bg-center bg-no-repeat bg-cover py-6">
      <div className="lg:pl-[158px] mx-auto px-[10px]">
        <div className="flex max-lg:flex-col max-lg:justify-center max-lg:text-center justify-center lg:gap-[300px] lg:pr-24 items-center ">
          <p
            className={`${className} hidden lg:block text-white w-[638px] text-[26px] font-light capitalize  max-lg:mb-[20px] lg:ml-[-200px]`}
          >
            {text}
          </p>
          <p
            className={`lg:hidden text-white text-[15px] font-light capitalize max-lg:mb-[20px]`}
          >
            {textInMobile}
          </p>

          <Link
            href="/user/order/create"
            className="text-[12px] lg:text-[16px] text-primary font-bold uppercase py-[12px] px-[25px] bg-white rounded-full shadow-[2px_5px_4.8px_0px_#0B55A6] hover:shadow-xl hover:scale-[1.1] transition duration-200 ease-out lg:ml-[-300px]"
          >
            {buttonText}
          </Link>
        </div>
      </div>
    </section>
  );
}

export default CustomPlaceOrderBlue;
