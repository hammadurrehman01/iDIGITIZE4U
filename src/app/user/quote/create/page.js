"use client";

import { useState } from "react";
import CustomerSideBar from "../../CustomerSideBar";
import OrderCreate from "./QuoteCreate";
import QuoteCreate from "./QuoteCreate";

const page = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="text-center py-10 bg-[#F2F2F2] lg:flex items-start w-full">
      <CustomerSideBar
        isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
        defaultValue=""
      />
      <QuoteCreate />
    </div>
  );
};

export default page;
