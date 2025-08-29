"use client";

import { useState } from "react";
import CustomerSideBar from "../CustomerSideBar";
import CustomerInvoice from "./CustomerInvoice";

const page = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="text-center lg:py-10 bg-[#F2F2F2] lg:flex items-start w-full ">
      <CustomerSideBar
        isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
        defaultValue="3"
      />
      <CustomerInvoice setIsSidebarOpen={setIsSidebarOpen} />
    </div>
  );
};

export default page;
