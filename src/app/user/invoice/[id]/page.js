"use client";

import { useState } from "react";
import CustomerSideBar from "../../CustomerSideBar";
import CustomerInvoiceDetails from "./CustomerInvoiceDetails";

const page = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  return (
    <div className="text-center py-2 lg:py-10 bg-[#F2F2F2] flex flex-col lg:flex-row items-start w-full">
      <CustomerSideBar
        isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
        defaultValue="3"
      />
      <CustomerInvoiceDetails setIsSidebarOpen={setIsSidebarOpen} />
    </div>
  );
};

export default page;
