"use client";

import CustomerMessages from "@/components/common/accordions/CustomerMessages";
import CustomOffer from "@/components/common/accordions/customOffer";
import Delivery from "@/components/common/accordions/Delivery";
import Reply from "@/components/common/accordions/Reply";
import Requirements from "@/components/common/accordions/Requirements";
import OrderDetails from "@/components/common/afterLogin/orderDetails";
import MessageInput from "@/components/common/MessageInput";
import PayPalIntegration from "@/components/main/PayPalIntegration";
import Modal from "@/components/ui/modal";
import DetailSkeleton from "@/components/ui/requirementLoadingSkeleton";
import { useBodyScrollLock } from "@/hooks/useBodyScrollLock";
import { payByStripe, payByWallet } from "@/services/(dashboard)/checkout";
import { getOrderMessages } from "@/services/(dashboard)/order";
import { setCustomer } from "@/slices/authSlice";
import { useMutation, useQuery } from "@tanstack/react-query";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";

const OrderPageContent = ({ infoData, params, orderRefetch, customer }) => {
  const [reloadData, setReloadData] = useState(false);
  const [selectedFile, setSelectedFile] = useState("");
  const [paymentLoader, setPaymentLoader] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(null);
  const [isPaymentModalOpen, setIspaymentModalOpen] = useState(null);
  const dispatch = useDispatch();
  useBodyScrollLock(isModalOpen || isPaymentModalOpen);

  const { data, isLoading, isFetching, isFetched, refetch } = useQuery({
    queryKey: ["getOrderMessages", { reloadData: reloadData }],
    queryFn: () => getOrderMessages(params, customer?.access_token),
    select: (res) => {
      return res?.data?.response?.data;
    },
    staleTime: 0,
    refetchOnWindowFocus: false,
  });

  const { mutate: payStrpeMutate } = useMutation({
    mutationKey: ["payByStripe"],
    mutationFn: payByStripe,
  });

  const { mutate: payWalletMutate, isPending } = useMutation({
    mutationKey: ["payByWallet"],
    mutationFn: payByWallet,
  });

  const walletCheck = () => {
    let total = data?.response?.payments?.total_amount;
    return customer?.wallet_balance < total;
  };

  const handlePayByStripe = () => {
    setPaymentLoader(true);

    let orderData = {
      orders: [infoData?.detail?.order_id],
      payment_for: "custom-offer",
    };
    // if (coupon) {
    //   orderData["coupon_code"] = coupon.code;
    // }
    payStrpeMutate(
      { orderData, token: customer?.access_token },
      {
        onSuccess: (e) => {
          window.location.href = e.response.redirect_url;
        },
        onError: (e) => {
          console.log("e", e);
          setPaymentLoader(false);
        },
      }
    );
  };

  const handlePayByWallet = () => {
    setPaymentLoader(true);
    let orderData = {
      orders: [infoData?.detail?.order_id],
      payment_for: "custom-offer",
    };
    // if (coupon) {
    //   orderData["coupon_code"] = coupon.code;
    // }
    payWalletMutate(
      { orderData: orderData, token: customer?.access_token },
      {
        onSuccess: (e) => {
          setPaymentLoader(false);
          setIspaymentModalOpen(null);
          setReloadData(true);
          dispatch(
            setCustomer({
              ...customer,
              wallet_balance: e?.response?.wallet_balance,
            })
          );
        },
        onError: (e) => {
          console.log("e", e);
          setPaymentLoader(false);
        },
      }
    );
  };

  useEffect(() => {
    if (reloadData) {
      orderRefetch();
      setReloadData(false);
    }
  }, [reloadData]);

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
            <div className="relative flex flex-col">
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
                          detailPage="order"
                          setIsModalOpen={setIsModalOpen}
                          setSelectedFile={setSelectedFile}
                          customer={customer}
                          quotation_id={infoData?.detail?.order_id}
                          details={item?.details}
                          files={item?.files}
                        />
                      </div>
                    );
                  }
                  if (
                    item?.message_type === "Message" ||
                    item?.message_type === "Reply" ||
                    item?.message_type === "Revision"
                  ) {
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
                          is_reply={item?.message_type === "Reply"}
                          setIsModalOpen={setIsModalOpen}
                          setSelectedFile={setSelectedFile}
                          customer={customer}
                          quotation_id={infoData?.detail?.order_id}
                          detailPage="order"
                          {...item}
                        />
                      </div>
                    );
                  }
                  if (item?.message_type === "Custom Offer") {
                    return (
                      <div key={i} className="pt-6 lg:pl-3 lg:pr-[18px] pb-6">
                        <div className="flex items-center gap-1">
                          <div className="w-2 h-2 bg-primary rounded-full" />
                          <p className="text-primary text-[12px] font-semibold">
                            {item?.date}
                          </p>
                        </div>
                        {/* <Message /> */}
                        <CustomOffer
                          customer={customer}
                          setIspaymentModalOpen={setIspaymentModalOpen}
                          isPaid={item?.is_paid === 1}
                          setReloadData={setReloadData}
                          setIsModalOpen={setIsModalOpen}
                          setSelectedFile={setSelectedFile}
                          order_id={infoData?.detail?.order_id}
                          item={item}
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
                      <Delivery
                        showReviewButton={infoData?.detail?.review_status}
                        customer={customer}
                        setReloadData={setReloadData}
                        setIsModalOpen={setIsModalOpen}
                        setSelectedFile={setSelectedFile}
                        order_id={infoData?.detail?.order_id}
                        item={item}
                      />
                    </div>
                  );
                })}
            </div>
          )}
          <MessageInput
            formName="order"
            setReloadData={setReloadData}
            id={infoData?.detail?.order_id}
          />
        </div>

        <div className="w-full lg:w-[300px] shrink-0">
          <OrderDetails
            detail={infoData?.detail}
            activity={infoData?.activity}
          />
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
      {isPaymentModalOpen && (
        <Modal
          closeOnOutsideClick={!paymentLoader}
          showCloseButton={paymentLoader ? false : true}
          className="max-w-[400px]"
          isOpen={isPaymentModalOpen}
          onClose={() => {
            setIspaymentModalOpen(null);
          }}
        >
          <div
            className={`bg-[#ECF8FF] px-[25px] pt-1 pb-[36px] rounded-xl w-full ${
              paymentLoader ? "opacity-50 cursor-not-allowed" : "opacity-100"
            }`}
          >
            <React.Fragment>
              <h3 className="my-4  font-bold text-xl">Custom Offer Checkout</h3>
              <div className="flex items-center justify-between mt-3 border-b border-gray-300 pb-3">
                <p className="font-normal">Total</p>
                <p className="font-bold ">$5.00</p>
              </div>{" "}
              <p className="text-left mt-4">How you’ll pay</p>
              <div className="space-y-2 mt-[14px]">
                <button
                  disabled={paymentLoader}
                  onClick={handlePayByStripe}
                  className="w-full flex items-center justify-center bg-[#635BFF] rounded pl-[15px] cursor-pointer py-3"
                >
                  <Image
                    src="/user-dashboard/stripe.svg"
                    alt="stripe"
                    width={44}
                    height={30}
                    className="-ml-4"
                  />
                  <span className="font-bold text-white">Pay with Stripe</span>
                </button>{" "}
                <PayPalIntegration
                  setReloadData={setReloadData}
                  setIspaymentModalOpen={setIspaymentModalOpen}
                  setLoading={setPaymentLoader}
                  payment_for="custom-offer"
                  orderIds={[infoData?.detail?.order_id]}
                />
                <button
                  onClick={handlePayByWallet}
                  disabled={walletCheck() || isPending}
                  className="w-full py-3 flex gap-3 items-center justify-center bg-[#F5F5F5] rounded pl-[15px] border border-1 border-black"
                >
                  <Image
                    src="/user-dashboard/wallet.svg"
                    alt="stripe"
                    width={25}
                    height={24}
                    className=""
                  />
                  <span className="font-medium text-black ">
                    Pay with Wallet
                  </span>
                </button>
              </div>
              <div className="mt-2.5 mx-auto w-fit">
                <span className="text-[14px] font-semibold text-primary">
                  Amount in Wallet
                </span>
                <span className={`font-light text-center`}>
                  : ${customer?.wallet_balance}
                </span>
              </div>
              <div className="flex items-center justify-center gap-2.5">
                <Image
                  src="/user-dashboard/visa-card.svg"
                  alt="visa"
                  width={44}
                  height={30}
                  className="py-[15px]"
                />{" "}
                <Image
                  src="/user-dashboard/master-card.svg"
                  alt="master"
                  width={44}
                  height={30}
                  className="py-[15px]"
                />{" "}
                <Image
                  src="/user-dashboard/amex-card.svg"
                  alt="amex"
                  width={44}
                  height={30}
                  className="py-[15px]"
                />{" "}
                <Image
                  src="/user-dashboard/discover-card.svg"
                  alt="discover"
                  width={44}
                  height={30}
                  className="py-[15px]"
                />
              </div>
            </React.Fragment>
          </div>
        </Modal>
      )}
    </>
  );
};

export default OrderPageContent;
