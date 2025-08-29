import Link from "next/link";
import React from "react";

function PlaceOrder() {
  return (
    <section className="bg-[url(/images/order-bg1.svg)] max-md:bg-[url(/images/order-bg2.svg)] bg-center bg-no-repeat bg-cover py-[24px]">
      <div className="max-w-[1140px] mx-auto px-[10px]">
        <div className="flex max-lg:flex-col max-lg:justify-center max-lg:text-center justify-start items-center gap-x-[110px]">
          <p
            data-aos="fade-right"
            data-aos-easing="ease-out-cubic"
            data-aos-duration="1000"
            className="text-white text-[25px] font-medium capitalize max-lg:mb-[20px]"
          >
            Get Premium Embroidery Digitizing Services!
          </p>
          <Link
            data-aos="fade-left"
            data-aos-easing="ease-out-cubic"
            data-aos-duration="1000"
            href="/user/order/create"
            className="text-[16px] text-primary font-bold uppercase py-[12px] px-[25px] bg-white rounded-full shadow-[2px_5px_4.8px_0px_#0B55A6] hover:shadow-xl hover:scale-[1.1] transition duration-200 ease-out"
          >
            Place your order Now
          </Link>
        </div>
      </div>
    </section>
  );
}

export default PlaceOrder;
