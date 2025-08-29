"use client";

import CartItems from "@/components/common/afterLogin/CartItems";
import { getCartItems } from "@/services/(dashboard)/cart";
import {
  getCheckout,
  payByStripe,
  payByWallet,
} from "@/services/(dashboard)/checkout";
import { useMutation, useQuery } from "@tanstack/react-query";
import { ArrowLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import CartLoadingSkeleton from "../cart/loading";
import PayPalIntegration from "@/components/main/PayPalIntegration";
import Loader from "@/components/core/Loader";
import Modal from "@/components/ui/modal";
import { useBodyScrollLock } from "@/hooks/useBodyScrollLock";
import { setCustomer } from "@/slices/authSlice";
import { getCoupons } from "@/services/(dashboard)/coupons";
import { applyDiscount } from "@/helpers";

const CustomerCheckout = () => {
  const [coupon, setCoupon] = useState("");
  const [couponError, setCouponError] = useState("");
  const [isCouponApplied, setIsCouponApplied] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const dispatch = useDispatch();
  const customer = useSelector((state) => state?.auth?.customer);
  const [reloadData, setReloadData] = useState(false);
  const [stripeLoader, setStripeLoader] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [total, setTotal] = useState();
  useBodyScrollLock(isModalOpen);
  const { data, isFetching } = useQuery({
    queryKey: ["getCheckout", { reloadData: reloadData }],
    queryFn: () => getCheckout(customer?.access_token),
    // suspense: true,
    staleTime: 0,
    refetchOnWindowFocus: false,
  });

  const { data: coupons, isFetchingCoupons } = useQuery({
    queryKey: ["getCoupons", { reloadData: reloadData }],
    queryFn: () => getCoupons(customer?.access_token),
    // suspense: true,
    staleTime: 0,
    refetchOnWindowFocus: false,
  });

  useEffect(() => {
    setReloadData(false);
  }, [reloadData]);

  const orderIds = useMemo(() => {
    return data?.response?.items.map((item) => item.order_id) || [];
  }, [data?.response?.items]);

  const { payments = {}, items = [] } = data?.response || {};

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
    setStripeLoader(true);

    let orderData = {
      orders: orderIds,
      payment_for: "order",
    };
    if (isCouponApplied && coupon?.code) {
      orderData["coupon_code"] = coupon.code;
    }
    payStrpeMutate(
      { orderData, token: customer?.access_token },
      {
        onSuccess: (e) => {
          setCoupon(null);
          window.location.href = e.response.redirect_url;
        },
        onError: (e) => {
          console.log("e", e);
          setStripeLoader(false);
        },
      }
    );
  };

  const handlePayByWallet = () => {
    setIsModalOpen(true);
    let orderData = {
      orders: orderIds,
      payment_for: "order",
    };
    if (isCouponApplied && coupon?.code) {
      orderData["coupon_code"] = coupon.code;
    }
    payWalletMutate(
      { orderData: orderData, token: customer?.access_token },
      {
        onSuccess: (e) => {
          dispatch(
            setCustomer({
              ...customer,
              wallet_balance: e?.response?.wallet_balance,
            })
          );
          setIsModalOpen(false);
          window.location.href = "/user/order";
        },
        onError: (e) => {
          console.log("e", e);
        },
      }
    );
  };

  const handleCouponCode = (e) => {

    setCouponError("");
    const matchedCoupon = coupons?.response?.available_coupons?.find(
      (c) => c.code?.trim().toLowerCase() === coupon?.trim().toLowerCase()
    );
    if (matchedCoupon) {
      setCoupon(matchedCoupon);
      setIsCouponApplied(true);
      setTotal(
        applyDiscount(payments?.items_total, matchedCoupon?.discount_percentage)
      );
    } else {
      setCouponError("Please enter a valid coupon");
    }
    e.preventDefault();
  };

  return (
    <>
      {" "}
      <div
        className="mt-4 lg:w-full mx-4 xl:max-w-full bg-white rounded-[10px]"
        style={{ filter: "drop-shadow(0px -1px 20px rgba(0, 0, 0, 0.20))" }}
      >
        <div className="flex items-center pb-3 lg:pb-8 pl-[22px] gap-5 pt-4">
          <Link
            href="/user/cart"
            className="w-[60px] h-[60px] bg-[#FBFBFB] border border-1 border-[#D9D9D9] flex items-center justify-center rounded-full"
          >
            <ArrowLeft />
          </Link>
          <p className="text-2xl font-semibold text-left">Check Out</p>
        </div>
        <div className="w-full mx-auto h-[1px] bg-gray-200 hidden lg:block" />
        <div className="border border-1 border-[#DBDBDB] bg-[#FBFBFB] lg:ml-[30px] lg:mr-11 mt-8 rounded-xl">
          <div className="flex flex-col xl:flex-row items-start  gap-4 pt-16 ml-[17px] mr-[18px] pb-10">
            {isFetching ? (
              <CartLoadingSkeleton showActionButton={false} />
            ) : (
              <CartItems
                showActionButton={false}
                className="xl:w-[1/2]"
                setReloadData={setReloadData}
                cartItems={items ?? []}
              />
            )}
            <div className="bg-[#ECF8FF] px-[25px] pt-1 pb-[36px] rounded-xl w-full xl:w-[30%]">
              {!isCouponApplied && (
                <div className="w-full flex items-center bg-[#F6F7F8] border border-1 border-[#838B9C] rounded-[10px] pl-[15px] mt-[15px]">
                  <input
                    onChange={(e) => setCoupon(e.target.value)}
                    type="text"
                    placeholder="Enter Coupon Code"
                    className="placeholder:text-[#838B9C] placeholder:text-[14px] focus:outline-none bg-inherit w-full lg:w-[85%] pr-4"
                  />
                  <button
                    onClick={(e) => handleCouponCode(e)}
                    className="bg-primary rounded-[10px] flex items-center justify-center py-3  ml-2 w-[53px] text-white font-semibold h-full"
                  >
                    <ChevronRight />
                  </button>
                </div>
              )}
              {couponError && (
                <p className="text-red-600 mt-4 text-base">{couponError}</p>
              )}
              <React.Fragment>
                <div className="flex items-center justify-between mt-3">
                  <p className="font-normal">Item(s) Total </p>
                  <p className="font-bold ">${payments?.items_total}</p>
                </div>{" "}
                {isCouponApplied && (
                  <div className="flex items-center justify-between mt-3">
                    <p className="font-normal">Coupon Discount</p>
                    <p className="font-medium text-[#19A463]">
                      -$
                      {(payments?.items_total * coupon?.discount_percentage) /
                        100}
                    </p>
                  </div>
                )}
                {isCouponApplied && (
                  <div className="flex items-center justify-between mt-1">
                    <p className="text-[#898989] text-[14px]">{coupon?.code}</p>
                    <p
                      onClick={() => {
                        setCoupon(null);
                        setIsCouponApplied(false);
                      }}
                      className="text-[14px] underline cursor-pointer"
                    >
                      Remove Coupon
                    </p>
                  </div>
                )}
                <div className="bg-[#D9D9D9] w-full h-[1px] mt-5" />
                <div className="flex items-center justify-between mt-3">
                  <p className="font-normal">Total</p>
                  <p className="font-bold ">
                    ${isCouponApplied ? total : payments?.items_total}
                  </p>
                </div>{" "}
                <p className="text-left mt-4">How you’ll pay</p>
                <div className="space-y-2 mt-[14px]">
                  <button
                    disabled={items?.length < 1 || stripeLoader}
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
                    <span className="font-bold text-white">
                      Pay with Stripe
                    </span>
                  </button>{" "}
                  <PayPalIntegration
                    isCouponApplied={isCouponApplied}
                    coupon={coupon}
                    setLoading={setIsModalOpen}
                    orderIds={orderIds}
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
                <div className="mt-2.5">
                  <span className="text-[14px] font-semibold text-primary">
                    Amount in Wallet
                  </span>
                  <span
                    className={`font-light ${
                      walletCheck() ? "text-red-600" : "text-[#898989] "
                    }`}
                  >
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
          </div>
        </div>
      </div>
      {isModalOpen && (
        <Modal
          className="z-[100]"
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          closeOnOutsideClick={false}
          showCloseButton={false}
        >
          <div className="bg-[#E6F0FC] rounded-[20px] py-10 px-4 flex flex-col justify-center items-center z-50">
            <Loader />
            <p className="mt-2 font-medium lg:text-3xl">
              Please wait for payment to be processed...
            </p>
          </div>
        </Modal>
      )}
    </>
  );
};

export default CustomerCheckout;
