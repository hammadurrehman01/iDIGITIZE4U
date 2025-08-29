import RequestRevision from "@/components/modal/RequestRevision";
import Review from "@/components/modal/Review";
import * as Accordion from "@radix-ui/react-accordion";
import { ArrowBigDown, ChevronDown, ChevronUp, Download } from "lucide-react";
import Image from "next/image";
import { orderFiles } from "@/services/(dashboard)/order";
import { quotationFilesDelete } from "@/services/(dashboard)/quotations";

const Delivery = ({
  showReviewButton,
  item,
  order_id,
  setSelectedFile,
  setIsModalOpen,
  setReloadData,
  customer,
}) => {
  const downloadAllFile = async (order_id, value, message_id) => {
    try {
      const res = await orderFiles(
        order_id,
        value,
        message_id,
        customer?.access_token
      );
      window.open(res?.response?.download_url, "_self");
      if (res?.response?.filename) {
        quotationFilesDelete(res?.response?.filename, customer?.access_token);
      }
    } catch (error) {
      console.log("err", error);
    }
  };

  const downloadFile = async (url, name) => {
    try {
      const response = await fetch(url);
      const blob = await response.blob();

      const blobUrl = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = blobUrl;
      link.download = name || "download";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(blobUrl);
    } catch (error) {
      console.error("Failed to download file:", error);
    }
  };

  return (
    <Accordion.Root
      type="single"
      collapsible
      defaultValue="item-1"
      className="w-full rounded-lg border mt-4 lg:ml-6 bg-white"
    >
      <Accordion.Item value="item-1">
        <Accordion.Header>
          <Accordion.Trigger className="rounded-lg flex w-full items-center justify-between p-4 text-lg font-semibold text-primary transition hover:bg-gray-50 pb-3 border-b">
            <div>
              <div className="text-black text-lg font-semibold pb-1.5">
                {item?.title}
              </div>
              <div className="h-1 w-30 mr-auto bg-primary" />
            </div>
            <ChevronDown
              id="chevronDown"
              className="h-7 w-7 shrink-0 transition-transform duration-200 text-primary"
            />
            <ChevronUp
              id="chevronUp"
              className="h-7 w-7 shrink-0 transition-transform duration-200 hidden text-primary"
            />
          </Accordion.Trigger>
        </Accordion.Header>

        <Accordion.Content className="p-4 -space-y-5">
          <div className="pb-3  border px-4 bg-gray-50 rounded-[20px]">
            <div className={`flex gap-4 items-center rounded-xl pt-8 `}>
              <Image
                src="/user-dashboard/chat-company-logo.svg"
                alt="avatar"
                width={100}
                height={100}
                className="rounded-full object-cover"
              />

              <div className="flex-1 space-y-1">
                <p className="font-medium">iDIGITIZE4U</p>
                <p className="text-gray-600 text-sm">{item?.message}</p>
              </div>
            </div>
            <p className="text-xs text-gray-400 mt-1 text-end">{item?.date}</p>
          </div>
          <>
            {item?.files && item?.files?.length > 0 && (
              <div className="flex items-center justify-between mb-6">
                <p className="pt-7 font-semibold">Attachments</p>
                <button
                  onClick={() => downloadAllFile(order_id, "message", item?.id)}
                  className="mt-12 cursor-pointer flex items-center justify-center gap-2.5 rounded-md bg-black px-5 py-3 text-white max-w-36"
                >
                  <Download className="!w-3 !h-3" />
                  <span className="text-[10px] font-semibold">
                    Download All
                  </span>
                </button>
              </div>
            )}
            <div className="pb-12">
              {item?.files && item?.files?.length > 0 && (
                <div className="grid grid-cols-3 lg:grid-cols-8 mt-7 gap-3 pb-12">
                  {item?.files.map((image, i) => (
                    <div key={i} className=" bg-white relative max-w-36">
                      <div className="rounded-[10px] border border-[#EBF0ED] p-3">
                        <div
                          onClick={() =>
                            downloadFile(image?.file_url, image?.file_name)
                          }
                          className="cursor-pointer bg-white w-4 h-4 border lg:border-2 border-primary rounded-full flex items-center justify-center absolute right-2 lg:right-4 top-3 lg:top-4"
                        >
                          <ArrowBigDown
                            height={15}
                            width={15}
                            className="text-primary"
                            fill="#0E6ACE"
                          />
                        </div>
                        <div
                          onClick={() => {
                            setSelectedFile(image?.file_url);
                            setIsModalOpen(true);
                          }}
                        >
                          <Image
                            src={image?.file_url}
                            alt="Attachment"
                            width={300}
                            height={250}
                            className="object-contain w-full"
                          />
                        </div>
                      </div>
                      <p className="text-xs text-left mt-1 font-medium break-words">
                        {image?.file_name}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>

          <div className="pt-[21px] flex flex-col lg:flex-row items-center justify-end pb-3 lg:gap-2">
            <div className="flex flex-col lg:flex-row items-center justify-end gap-3 mt-3">
              <RequestRevision
                setReloadData={setReloadData}
                order_id={order_id}
                showButton={item?.is_request_revision}
              />
              {/* <button className="whitespace-nowrap text-[12px] px-5 py-2.5  bg-primary text-white font-medium rounded-md w-full lg:w-fit flex items-center justify-center gap-2">
                Yes I Approve Delivery
              </button> */}
              <Review
                customer={customer}
                order_id={order_id}
                showButton={item?.is_request_revision && showReviewButton}
              />
            </div>
          </div>

          {/* Final CTA Section */}
        </Accordion.Content>
      </Accordion.Item>
    </Accordion.Root>
  );
};

export default Delivery;
