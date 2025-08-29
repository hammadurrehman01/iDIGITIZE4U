"use client";

import { useState } from "react";
import CustomerSideBar from "../../CustomerSideBar";
import OrderCreate from "./OrderCreate";

const page = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="text-center py-10 bg-[#F2F2F2] lg:flex items-start w-full">
      <CustomerSideBar
        isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
        defaultValue=""
      />
      <OrderCreate />
    </div>
  );
};

export default page;
