import EmbroideryForm from "@/components/common/customerForms/EmbroideryForm";
import LogoForm from "@/components/common/customerForms/LogoForm";
import VectorForm from "@/components/common/customerForms/VectorForm";
import * as Tabs from "@radix-ui/react-tabs";
import Link from "next/link";
import { usePathname } from "next/navigation";

const QuoteCreate = () => {
  const pathname = usePathname();
  const pageName = pathname.split("/")[2];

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
          <Tabs.Root defaultValue="embroidery" className="w-full">
            <Tabs.List className="mx-3 flex justify-center space-x-2 border-b border-gray-200 bg-[#EFEFEF] rounded-[20px] py-1">
              <Tabs.Trigger
                value="embroidery"
                className="px-4 text-sm font-medium text-gray-500 data-[state=active]:text-white data-[state=active]:border-b-2 data-[state=active]:bg-primary data-[state=active]:rounded-xl py-3 flex-1"
              >
                Embroidery Digitizing
              </Tabs.Trigger>
              <Tabs.Trigger
                value="vector"
                className="px-4 text-sm font-medium text-gray-500 data-[state=active]:text-white data-[state=active]:border-b-2 data-[state=active]:bg-primary data-[state=active]:rounded-xl py-3 flex-1"
              >
                Vector Tracing
              </Tabs.Trigger>
              <Tabs.Trigger
                value="logo"
                className="px-4 text-sm font-medium text-gray-500 data-[state=active]:text-white data-[state=active]:border-b-2 data-[state=active]:bg-primary data-[state=active]:rounded-xl py-3 flex-1"
              >
                Logo Designing
              </Tabs.Trigger>{" "}
            </Tabs.List>

            <Tabs.Content value="embroidery">
              <EmbroideryForm formName="quotation" />
            </Tabs.Content>
            <Tabs.Content value="vector">
              <VectorForm formName="quotation" />
            </Tabs.Content>
            <Tabs.Content value="logo">
              <LogoForm formName="quotation" />
            </Tabs.Content>
          </Tabs.Root>
        </Tabs.Content>

        <Tabs.Content
          value="quote"
          className="mt-4 lg:pl-[131px] lg:pr-[145px]"
        >
          {/* Nested Tabs */}
          <Tabs.Root defaultValue="embroidery" className="w-full">
            <Tabs.List className="mx-3 flex justify-center space-x-2 border-b border-gray-200 bg-[#EFEFEF] rounded-[20px] py-1">
              <Tabs.Trigger
                value="embroidery"
                className="px-4 text-sm font-medium text-gray-500 data-[state=active]:text-white data-[state=active]:border-b-2 data-[state=active]:bg-primary data-[state=active]:rounded-xl py-3 flex-1"
              >
                Embroidery Digitizing
              </Tabs.Trigger>
              <Tabs.Trigger
                value="vector"
                className="px-4 text-sm font-medium text-gray-500 data-[state=active]:text-white data-[state=active]:border-b-2 data-[state=active]:bg-primary data-[state=active]:rounded-xl py-3 flex-1"
              >
                Vector Tracing
              </Tabs.Trigger>
              <Tabs.Trigger
                value="logo"
                className="px-4 text-sm font-medium text-gray-500 data-[state=active]:text-white data-[state=active]:border-b-2 data-[state=active]:bg-primary data-[state=active]:rounded-xl py-3 flex-1"
              >
                Logo Designing
              </Tabs.Trigger>
            </Tabs.List>

            <Tabs.Content value="embroidery">
              <EmbroideryForm pageName={pageName} formName="quotation" />
            </Tabs.Content>
            <Tabs.Content value="vector">
              <VectorForm pageName={pageName} formName="quotation" />
            </Tabs.Content>
            <Tabs.Content value="logo">
              <LogoForm pageName={pageName} formName="quotation" />
            </Tabs.Content>
          </Tabs.Root>
        </Tabs.Content>
      </Tabs.Root>
    </div>
  );
};

export default QuoteCreate;
