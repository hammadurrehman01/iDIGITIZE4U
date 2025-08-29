"use client";

import CustomerMessages from "@/components/common/accordions/CustomerMessages";
import Delivery from "@/components/common/accordions/Delivery";
import Reply from "@/components/common/accordions/Reply";
import Requirements from "@/components/common/accordions/Requirements";
import Details from "@/components/common/afterLogin/Details";
import MessageInput from "@/components/common/MessageInput";

const OrderDetail = () => {
  return (
    <div className="px-4 md:px-6 w-full mt-4 max-w-full mx-auto xl:max-w-full flex flex-col-reverse lg:flex-row gap-5 pb-4">
      <div
        className="flex-1 rounded-[10px] lg:pr-4 lg:bg-white relative"
        style={{ filter: "drop-shadow(0px -1px 20px rgba(0, 0, 0,   0.20))" }}
      >
        <div className="hidden lg:block h-[82%] w-[1px] bg-primary absolute left-4 mt-7" />
        {/* <div className="hidden lg:block h-2 w-2 rounded-full bg-primary absolute left-3 bottom-[470px] mt-7" /> */}
        <div className="lg:pr-[18px]">
          <div className="flex items-center gap-1 lg:pt-6 lg:pl-2">
            <div className="w-4 h-4 border border-primary rounded-full flex items-center justify-center">
              <div className="w-2.5 h-2.5 bg-primary rounded-full" />
            </div>

            <p className="text-primary text-[12px] font-semibold">
              Aug 7, 8:03 PM
            </p>
          </div>

          <Requirements />
        </div>

        <div className="pt-6 lg:pl-2 lg:pr-[18px] lg:pb-3">
          <div className="flex items-center gap-1">
            <div className="w-4 h-4 border border-primary rounded-full flex items-center justify-center">
              <div className="w-2.5 h-2.5 bg-primary rounded-full" />
            </div>
            <p className="text-primary text-[12px] font-semibold">
              Aug 7, 8:03 PM
            </p>
          </div>
          <CustomerMessages />
          <Delivery />
          <Reply />
          <MessageInput />
        </div>
      </div>

      <div className="w-full lg:w-[300px]">
        <Details />
      </div>
    </div>
  );
};

export default OrderDetail;
