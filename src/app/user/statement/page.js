"use client";

import { useState } from "react";
import CustomerSideBar from "../CustomerSideBar";
import CustomerStatement from "./CustomerStatement";

const page = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  return (
    <div className="text-center py-10 bg-[#F2F2F2] lg:flex items-start w-full px-4">
      <CustomerSideBar
        isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
        defaultValue="4"
      />
      <CustomerStatement setIsSidebarOpen={setIsSidebarOpen} />
    </div>
  );
};

export default page;
