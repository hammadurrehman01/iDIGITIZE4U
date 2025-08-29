import Link from "next/link";
import React from "react";

function CustomPlaceOrder({ text, buttonText, textInMobile, className }) {
  return (
    <section className="bg-[url(/images/order-bg1.svg)] max-md:bg-[url(/images/order-bg2.svg)] bg-center bg-no-repeat bg-cover py-[24px]">
      <div className="lg:pl-[158px] mx-auto px-[10px]">
        <div className="flex max-lg:flex-col max-lg:justify-center max-lg:text-center justify-start items-center gap-x-[110px]">
          <p
            className={`${className} hidden lg:block text-white w-[700px] ml-[-20px] text-[26px] font-light italic capitalize  max-lg:mb-[20px]`}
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
            className="text-[16px] text-primary font-bold uppercase py-[12px] px-[25px] bg-white rounded-full shadow-[2px_5px_4.8px_0px_#0B55A6] hover:shadow-xl hover:scale-[1.1] transition duration-200 ease-out lg:ml-[60px]"
          >
            {buttonText}
          </Link>
        </div>
      </div>
    </section>
  );
}

export default CustomPlaceOrder;
