import Link from "next/link";
import React from "react";

function CustomPlaceOrderBlack({ text, buttonText, className }) {
  return (
    <>
      {/* For Desktop */}
      <section className="hidden lg:block bg-[url(/images/services/top-headline-bg.svg)] max-md:bg-[url(/images/order-bg2.svg)] bg-center bg-no-repeat bg-cover py-2">
        <div className="pl-[140px] mx-auto px-[10px]">
          <div className="flex max-lg:flex-col max-lg:justify-center max-lg:text-center justify-between pr-24 items-center gap-x-[110px]">
            <p
              className={`${className}  text-white w-[638px] text-[26px] font-light italic capitalize  max-lg:mb-[20px]`}
            >
              {text}
            </p>
            <Link
              href="/user/order/create"
              className="text-[16px] mr-[100px] text-primary font-bold uppercase py-[12px] px-[25px] bg-white rounded-full shadow-[2px_5px_4.8px_0px_#0B55A6] hover:shadow-xl hover:scale-[1.1] transition duration-200 ease-out"
            >
              {buttonText}
            </Link>
          </div>
        </div>
      </section>

      {/* For Mobile */}
      <section className="lg:hidden bg-black pl-[22px] pt-[43px] pb-[58px]">
        <div className="flex flex-col items-start sm:items-center justify-center gap-y-[20px] w-full mx-auto">
          <h1 className="text-white font-plus-jakarta-sans text-[25px] font-extrabold capitalize leading-none">
            {text}
          </h1>
          <Link
            href="/user/order/create"
            className="text-[10px] text-primary font-bold uppercase px-[25px] py-2 bg-white rounded-full "
          >
            {buttonText}
          </Link>
        </div>
      </section>
    </>
  );
}

export default CustomPlaceOrderBlack;
