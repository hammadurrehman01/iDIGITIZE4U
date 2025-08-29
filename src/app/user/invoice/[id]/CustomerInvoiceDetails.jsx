import TopHeading from "@/components/common/afterLogin/TopHeading";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const invoices = [
  {
    service: "Item Name",
    quantity: 1,
    rate: "$3,000.00",
    line_total: "$3,000.00",
  },
  {
    service: "Item Name",
    quantity: 1,
    rate: "$3,000.00",
    line_total: "$3,000.00",
  },
  {
    service: "Item Name",
    quantity: 1,
    rate: "$3,000.00",
    line_total: "$1,500.00",
  },
  {
    service: "Item Name",
    quantity: 1,
    rate: "$3,000.00",
    line_total: "$1,500.00",
  },
  {
    service: "Subtotal",
    quantity: "",
    rate: "",
    line_total: "$9,000.00",
  },
  {
    service: "Tax (10%)",
    quantity: "",
    rate: "",
    line_total: "$900.00",
  },
  {
    service: "Total due",
    quantity: "",
    rate: "",
    line_total: "US$ 9,900.00",
  },
];

const CustomerInvoiceDetails = ({ setIsSidebarOpen }) => {
  return (
    <>
      <div className="flex items-center gap-[18px] lg:hidden pt-7 pb-5 pl-2">
        <TopHeading setIsSidebarOpen={setIsSidebarOpen} text="Invoice" />
      </div>
      <div className="lg:bg-white ml-5 lg:mt-3 mr-[50px] pr-8 lg:pb-4 flex flex-col-reverse lg:flex-row gap-2 items-start lg:items-center justify-between px-3 w-full ">
        <div className="w-[20%] hidden lg:block"></div> 
        <div className="overflow-auto w-full ">
          <div
            className="min-w-[1000px] lg:min-w-0 lg:w-full mt-7  lg:mt-[29px] lg:mb-4 "
            style={{ boxShadow: "0px 4px 20px 0px rgba(0, 0, 0, 0.10)" }}
          >
            <div className="bg-[#F1F8FF] pt-7 pl-3 lg:pl-8 pr-2 lg:pr-7 pb-3">
              <p className="uppercase text-lg lg:text-[28px] font-bold text-left">
                Invoice
              </p>
              <div className="flex items-center justify-between">
                <div className="flex flex-col items-start gap-1 text-xs lg:text-base">
                  <p className="font-semibold">iDIGITIZE4U</p>
                  <p className="font-medium">16-06-2025</p>
                  <p className="font-medium">team@iDIGITIZE4U.com.pk</p>
                </div>
                <div className="flex flex-col items-end gap-1 text-xs lg:text-base">
                  <p className="text-gray-500 font-medium">Client Name</p>
                  <p className="font-medium">Basit Shaikh</p>
                  <p className="font-medium">Basit Enterprises</p>
                  <p className="font-medium">0323-3232423</p>
                  <p className="font-medium">khi.gr8@gmail.com</p>
                </div>
              </div>
            </div>
            <div className="bg-white ">
              <div className="flex items-center justify-between w-full pt-4 pl-8 pr-7 text-xs lg:text-base">
                <div className="flex flex-col gap-1">
                  <p className="font-semibold">Invoice #</p>
                  <p className="font-medium text-gray-600">AB2324-01</p>
                </div>
                <div className="flex flex-col gap-1">
                  <p className="font-semibold">Invoice date</p>
                  <p className="font-medium text-gray-600">01 Aug, 2025</p>
                </div>
              </div>
              <div className="pl-[35px] pr-[29px] mt-[19px]">
                <table className=" w-full text-sm text-gray-700 rounded-2xl border border-separate border-spacing-0">
                  <thead className="">
                    <tr className="h-[80px] text-left text-[#6B6B6B] text-xs lg:text-base">
                      <th className="px-4 text-center font-medium ">
                        Services
                      </th>
                      <th className="px-4 text-center font-medium">Qty</th>
                      <th className="px-4 text-center font-medium">Rate</th>
                      <th className="px-4 text-center font-medium">
                        Line Total
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {invoices.map((invoice, index) => (
                      <tr
                        key={index}
                        className="border border-1 border-gray-100 text-xs lg:text-base"
                      >
                        <td
                          className={`py-3 border-t border-gray-100 font-semibold ${
                            index + 1 === invoices.length &&
                            "text-primary bg-gray-100 rounded-bl-2xl"
                          } ${index + 2 === invoices.length && "border-none"}`}
                        >
                          {invoice.service}
                        </td>
                        <td
                          className={`py-3 border-t border-gray-100 text-gray-600 font-medium ${
                            index + 1 === invoices.length && " bg-gray-100"
                          } ${index + 2 === invoices.length && "border-none"}`}
                        >
                          {invoice.quantity}
                        </td>
                        <td
                          className={`py-3 border-t border-gray-100 text-gray-600 font-medium ${
                            index + 1 === invoices.length && "bg-gray-100 "
                          } ${index + 2 === invoices.length && "border-none"}`}
                        >
                          {invoice.rate}
                        </td>
                        <td
                          className={`py-3 border-t border-gray-100 text-gray-600 font-medium ${
                            index + 1 === invoices.length &&
                            " text-primary bg-gray-100 rounded-br-2xl font-semibold "
                          } ${index + 2 === invoices.length && "border-none"}`}
                        >
                          {invoice.line_total}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="mt-[343px]">Thanks for the business.</p>
              </div>
              <div className="bg-[#F1F8FF] px-[35px] py-7 flex items-center justify-around lg:gap-32 mt-6 text-gray-600  text-[8px] lg:text-[10px]">
                <p>www.idigitize4u.com</p>
                <p>+1 23 456 789</p>
                <p>hello@idigitize4u.com</p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center self-start justify-start lg:justify-center gap-2 w-full lg:w-[20%] lg:mt-[29px]">
          <div className="border border-1 border-primary  w-[45px] h-[50px] rounded-xl flex items-center justify-center">
            <Image
              src="/user-dashboard/download.svg"
              alt="download"
              height={22}
              width={22}
            />
          </div>
          <button className="bg-primary rounded-xl px-[35px] text-white py-3 border border-1 border-black whitespace-nowrap">
            Print Now
          </button>
        </div>
      </div>
    </>
  );
};

export default CustomerInvoiceDetails;
