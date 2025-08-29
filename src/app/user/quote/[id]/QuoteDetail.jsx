"use client";

import Reply from "@/components/common/accordions/Reply";
import Requirements from "@/components/common/accordions/Requirements";
import Details from "@/components/common/afterLogin/Details";
import MessageInput from "@/components/common/MessageInput";
import Loader from "@/components/core/Loader";
import Modal from "@/components/ui/modal";
import DetailSkeleton from "@/components/ui/requirementLoadingSkeleton";
import { useBodyScrollLock } from "@/hooks/useBodyScrollLock";
import {
  convertToOrder,
  getQuotationMessages,
} from "@/services/(dashboard)/quotations";
import { setQuotationIds } from "@/slices/quotationSlice";
import { useMutation, useQuery } from "@tanstack/react-query";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

const QuoteDetail = ({ infoData, params }) => {
  const customer = useSelector((state) => state?.auth?.customer);
  const [reloadData, setReloadData] = useState();
  const [selectedFile, setSelectedFile] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(null);
  const [convertOrderModal, setConvertOrderModal] = useState(null);
  useBodyScrollLock(isModalOpen || convertOrderModal);
  const { data, isLoading, isFetching, isFetched, refetch } = useQuery({
    queryKey: ["getQuotationMessages", { reloadData: reloadData }],
    queryFn: () => getQuotationMessages(params?.id, customer?.access_token),
    select: (res) => {
      return res?.data?.response?.data;
    },
    staleTime: 0,
    refetchOnWindowFocus: false,
  });

  useEffect(() => {
    setReloadData(false);
  }, [reloadData]);

  const dispatch = useDispatch();
  const quotationIds = useSelector((state) => state?.quotations?.quotationIds);
  useBodyScrollLock(isModalOpen);
  const { mutate: cvtOrdMutate } = useMutation({
    mutationKey: ["convertToOrder"],
    mutationFn: convertToOrder,
  });

  const cvtOrderFnCall = () => {
    cvtOrdMutate(
      { data: [infoData?.detail?.quotation_id], token: customer?.access_token },
      {
        onSuccess: (e) => {
          setIsModalOpen(null);
          if (quotationIds?.includes(infoData?.detail?.quotation_id)) {
            dispatch(
              setQuotationIds(
                quotationIds.filter(
                  (id) => id !== infoData?.detail?.quotation_id
                )
              )
            );
          }
          window.location.href = "/user/cart";
        },
        onError: (e) => {
          console.log("e", e);
        },
      }
    );
  };

  return (
    <>
      <div className="px-4 md:px-6 w-full mt-4 max-w-full mx-auto xl:max-w-full flex flex-col-reverse lg:flex-row gap-5 pb-4">
        {/* Left Column (Accordions) */}
        <div
          className="flex-1 rounded-[10px] lg:pr-4 lg:bg-white"
          style={{ filter: "drop-shadow(0px -1px 20px rgba(0, 0, 0, 0.20))" }}
        >
          {isFetching ? (
            <div className="my-20">
              <DetailSkeleton />
            </div>
          ) : (
            <div className="relative">
              <div className="hidden lg:block h-[calc(100%-50px)] w-[1px] bg-primary absolute left-4 mt-7" />
              {data &&
                data?.length > 0 &&
                data?.map((item, i) => {
                  if (item?.title === "Requirements") {
                    return (
                      <div key={i} className="lg:pr-[18px]">
                        <div className="flex items-center gap-1 lg:pt-6 lg:pl-2">
                          <div className="w-4 h-4 border border-primary rounded-full flex items-center justify-center">
                            <div className="w-2.5 h-2.5 bg-primary rounded-full" />
                          </div>

                          <p className="text-primary text-[12px] font-semibold">
                            {item?.date}
                          </p>
                        </div>

                        <Requirements
                          setIsModalOpen={setIsModalOpen}
                          setSelectedFile={setSelectedFile}
                          customer={customer}
                          quotation_id={infoData?.detail?.quotation_id}
                          details={item?.details}
                          files={item?.files}
                        />
                      </div>
                    );
                  }
                  return (
                    <div key={i} className="pt-6 lg:pl-3 lg:pr-[18px] pb-6">
                      <div className="flex items-center gap-1">
                        <div className="w-2 h-2 bg-primary rounded-full" />
                        <p className="text-primary text-[12px] font-semibold">
                          {item?.date}
                        </p>
                      </div>
                      {/* <Message /> */}
                      <Reply
                        setConvertOrderModal={setConvertOrderModal}
                        setIsModalOpen={setIsModalOpen}
                        setSelectedFile={setSelectedFile}
                        customer={customer}
                        quotation_id={infoData?.detail?.quotation_id}
                        detailPage="quote"
                        {...item}
                      />
                    </div>
                  );
                })}
            </div>
          )}
          <MessageInput
            setReloadData={setReloadData}
            id={infoData?.detail?.quotation_id}
          />
        </div>

        <div className="w-full lg:w-[300px] shrink-0">
          <Details detail={infoData?.detail} activity={infoData?.activity} />
        </div>
      </div>
      {isModalOpen && selectedFile && (
        <Modal
          showCloseButton={false}
          className="max-w-[400px]"
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(null);
            setSelectedFile(null);
          }}
        >
          <Image
            className="w-full"
            height={200}
            width={350}
            src={selectedFile}
            alt="image preview"
          />
        </Modal>
      )}
      {convertOrderModal && (
        <Modal
          className="!fixed z-[900]"
          isOpen={convertOrderModal}
          onClose={() => setConvertOrderModal(null)}
        >
          <div className="bg-[#E6F0FC] rounded-[20px] py-10 px-4 flex flex-col justify-center items-center">
            <Image
              src="/images/quote-icon.png"
              height={98}
              width={98}
              alt="quote icon"
            />
            <p className="mt-2 font-medium lg:text-3xl text-center">
              {`Are you sure you want to covert this quotation into order?`}
            </p>
            <div className="flex items-center justify-center gap-[18px] mt-7 w-full">
              <button
                onClick={() => setConvertOrderModal(null)}
                className="py-5 px-6 rounded-full text-white bg-[#0E6ACE] text-base font-bold uppercase w-full max-w-[158px] text-center"
              >
                No
              </button>
              <button
                onClick={cvtOrderFnCall}
                className={`py-5 px-6 bg-black text-white rounded-full text-base font-bold uppercase w-full max-w-[158px] text-center`}
              >
                yes
              </button>
            </div>
          </div>
        </Modal>
      )}
    </>
  );
};

export default QuoteDetail;
