import React from "react";

function page() {
  return (
    <div>
      <div className="py-10">
        <img src="/logo.svg" width={250} className="mx-auto" />
      </div>
      <div
        className="border mx-6 xl:mx-36 rounded-2xl overflow-hidden"
        style={{ boxShadow: "0 0 12px #0000006b" }}
      >
        <div className="">
          <div className="flex flex-col-reverse lg:flex-row justify-between items-center h-auto lg:min-h-[60vh]">
            <div className="w-full lg:w-[50%] bg-slate-50 flex justify-center items-center lg:min-h-[75vh]">
              <div className="px-5 py-5 xl:py-10 xl:px-10 text-center">
                <h1 className="text-xl lg:text-4xl font-bold uppercase">Thanks For Your Payment</h1>
                <p className="text-base lg:text-lg text-center text-gray-500 mt-4">
                  Content goes here Content goes here Content goes here Content goes here Content goes here
                </p>
              </div>
            </div>
            <div className="w-full lg:w-[50%]">
              <div className="px-5 py-5 xl:py-10 xl:px-10">
        <img src="/images/thankyou.svg" width={500} className="mx-auto" />
                
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="px-5 text-center py-6 text-gray-500">
        <p className="mb-3">
          Content goes here Content goes here Content goes here Content goes
          here Content goes here
        </p>
        <p>Copyright © 2004, Desopers, All Rights Reserved.</p>
      </div>
    </div>
  );
}

export default page;
