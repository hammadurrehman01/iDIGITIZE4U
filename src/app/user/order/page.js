"use client";

import { Suspense, useState } from "react";
import CustomerSideBar from "../CustomerSideBar";
import CustomerOrder from "./CustomerOrder";
import Loader from "@/components/core/Loader";

const page = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <Suspense
      fallback={
        <div className="my-40">
          <Loader />
        </div>
      }
    >
      <div className="text-center lg:py-10 bg-[#F2F2F2] lg:flex items-start w-full">
        <CustomerSideBar
          isSidebarOpen={isSidebarOpen}
          setIsSidebarOpen={setIsSidebarOpen}
          defaultValue="1"
        />
        <CustomerOrder setIsSidebarOpen={setIsSidebarOpen} />
      </div>
    </Suspense>
  );
};

export default page;
