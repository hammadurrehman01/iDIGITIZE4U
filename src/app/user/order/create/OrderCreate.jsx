"use client";

import EmbroideryForm from "@/components/common/customerForms/EmbroideryForm";
import LogoForm from "@/components/common/customerForms/LogoForm";
import VectorForm from "@/components/common/customerForms/VectorForm";
import Loader from "@/components/core/Loader";
import * as Tabs from "@radix-ui/react-tabs";
import { NotebookPen, ShoppingCart, Upload } from "lucide-react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

const OrderCreate = ({ editData, params, isFetching = false }) => {
  const pathname = usePathname();
  const pageName = pathname.split("/")[2];
  const searhParams = useSearchParams();
  const [activeTab, setActiveTab] = useState(searhParams.get("tab"));

  useEffect(() => {
    if (searhParams.get("tab")) {
      setActiveTab(searhParams.get("tab"));
    } else {
      setActiveTab(null);
    }
  }, [searhParams.get("tab")]);

  return (
    <div className="rounded-lg bg-white pb-6 shadow-sm w-full lg:mr-[38px] lg:ml-2.5">
      <Tabs.Root defaultValue={pageName} className="w-full pt-6">
        <Tabs.List className="pl-7 lg:pl-[131px] lg:pr-[145px] flex w-full lg:grid lg:grid-cols-6 p-0 bg-transparent overflow-x-auto gap-2">
          <Link href="/user/order/create">
            <Tabs.Trigger
              value="order"
              className="cursor-pointer flex-shrink-0 whitespace-nowrap min-w-max px-4 py-2 text-sm font-medium text-[#898989] data-[state=active]:font-bold data-[state=active]:text-black data-[state=active]:border-b-[5px] data-[state=active]:border-primary focus:outline-none"
            >
              Order Now
            </Tabs.Trigger>
          </Link>
          <Link href="/user/quote/create">
            <Tabs.Trigger
              value="quote"
              className="cursor-pointer flex-shrink-0 whitespace-nowrap min-w-max px-4 py-2 text-sm font-medium text-[#898989] data-[state=active]:font-bold data-[state=active]:text-black data-[state=active]:border-b-[5px] data-[state=active]:border-primary focus:outline-none"
            >
              Quote Now
            </Tabs.Trigger>
          </Link>
        </Tabs.List>
        <div className="border-[1px]" />

        <Tabs.Content
          value="order"
          className="mt-4 lg:pl-[131px] lg:pr-[145px]"
        >
          {/* Nested Tabs */}
          <Tabs.Root defaultValue={activeTab ?? "0"} className="mt-4">
            <Tabs.List className="mx-3 flex justify-center space-x-2 border-b border-gray-200 bg-[#EFEFEF] rounded-[20px] py-1">
              <Tabs.Trigger
                disabled={activeTab && activeTab !== "0"}
                value="0"
                className="px-4 text-sm font-medium text-gray-500 data-[state=active]:text-white data-[state=active]:border-b-2 data-[state=active]:bg-primary data-[state=active]:rounded-xl py-3 flex-1"
              >
                Embroidery Digitizing
              </Tabs.Trigger>
              <Tabs.Trigger
                disabled={activeTab && activeTab !== "1"}
                value="1"
                className="px-4 text-sm font-medium text-gray-500 data-[state=active]:text-white data-[state=active]:border-b-2 data-[state=active]:bg-primary data-[state=active]:rounded-xl py-3 flex-1"
              >
                Vector Tracing
              </Tabs.Trigger>
              <Tabs.Trigger
                disabled={activeTab && activeTab !== "2"}
                value="2"
                className="px-4 text-sm font-medium text-gray-500 data-[state=active]:text-white data-[state=active]:border-b-2 data-[state=active]:bg-primary data-[state=active]:rounded-xl py-3 flex-1"
              >
                Logo Designing
              </Tabs.Trigger>
            </Tabs.List>
            {isFetching ? (
              <div className="my-40 w-fit mx-auto">
                <Loader />
              </div>
            ) : (
              <>
                <Tabs.Content value="0">
                  <EmbroideryForm
                    editData={editData}
                    tabInd={0}
                    formName="order"
                  />
                </Tabs.Content>
                <Tabs.Content value="1" tabIndex={1}>
                  <VectorForm tabInd={1} formName="order" editData={editData} />
                </Tabs.Content>
                <Tabs.Content value="2" tabIndex={3}>
                  <LogoForm tabInd={2} formName="order" editData={editData} />
                </Tabs.Content>
              </>
            )}
          </Tabs.Root>
        </Tabs.Content>
      </Tabs.Root>
    </div>
  );
};

export default OrderCreate;
