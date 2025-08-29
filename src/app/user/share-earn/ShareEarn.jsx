"use client";

import EarningSteps from "@/components/common/EarningSteps";
import Image from "next/image";
import { useState } from "react";
import { earnPoints, redeemPoints, socialAccounts } from "./data";
import TopHeading from "@/components/common/afterLogin/TopHeading";
import { getRedeem, getShareEarn } from "@/services/(dashboard)/share-earn";
import { useDispatch, useSelector } from "react-redux";
import { useMutation, useQuery } from "@tanstack/react-query";
import { BASE_URL } from "@/lib/environments";
import { setCustomer } from "@/slices/authSlice";
import toast from "react-hot-toast";
import { FaXTwitter } from "react-icons/fa6";

const ShareEarn = ({ setIsSidebarOpen }) => {
  const customer = useSelector((state) => state.auth.customer);
  const dispatch = useDispatch();
  const {
    data: res,
    isFetching,
    refetch,
  } = useQuery({
    queryKey: ["getShareEarn"],
    queryFn: () => getShareEarn(customer?.access_token),
    suspense: true,
    staleTime: 0,
    refetchOnWindowFocus: false,
    retry: 0,
  });
  const { mutate, isPending } = useMutation({
    mutationKey: ["getRedeem"],
    mutationFn: getRedeem,
  });
  const data = res?.response;
  const [inputValue, setInputValue] = useState(
    `${BASE_URL}/rf/${data?.referral_code}`
  );
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(inputValue);
    setCopied(true);
    setTimeout(() => {
      setCopied(false);
    }, 1000);
  };

  const handleRedeem = async () => {
    mutate(customer?.access_token, {
      onSuccess: (e) => {
        dispatch(
          setCustomer({
            ...customer,
            wallet_balance: e?.response?.wallet_balance,
          })
        );
        refetch();
        toast.success(e?.message, { removeDelay: 1500 });
      },
      onError: (err) => {
        toast.error(err);
        console.log("err", err);
      },
    });
  };

  return (
    <div className="px-3 lg:px-0 w-full mt-4 lg:mt-0 lg:ml-5 lg:pt-4 max-w-full lg:max-w-[70%] mx-auto xl:max-w-full lg:bg-white xl:rounded-2xl lg:mr-5">
      <div className="lg:pt-5 pb-4 lg:px-5">
        <TopHeading
          setIsSidebarOpen={setIsSidebarOpen}
          text="Earning Overview"
        />
      </div>
      <div className="w-full mx-auto h-[1px] bg-gray-200 hidden lg:block" />

      <div className="pt-[22px] text-[14px] text-left lg:px-5">
        <span>
          Share the link with your friends and earn 5 points on every purchase
          they make on
        </span>
        &nbsp;
        <span className="font-semibold">iDIGITIZE4U</span>
      </div>

      <div className="flex flex-col lg:flex-row gap-4 lg:gap-6 mt-[23px] lg:mt-12 lg:px-5">
        <div className="flex lg:flex-col justify-center lg:justify-between gap-[7px] lg:gap-5 lg:w-[25%]">
          <div className="pt-6 px-2 pb-2 py-5 rounded-2xl border border-primary bg-white w-full">
            <p className="text-primary text-base font-semibold text-center">
              Redeem Points
            </p>
            <div className="bg-[#F8F9FA] px-[18px] flex items-center gap-2 justify-between mt-6 py-5 rounded-xl">
              <span className="text-[#3D475C] text-2xl font-bold">
                {data?.overview.total_points}
              </span>
              <button
                onClick={handleRedeem}
                disabled={data?.overview?.total_points < 50 || isPending}
                className={`text-white  bg-[#11B981] px-2 py-0.5 rounded-full text-[9px] lg:text-[12px] whitespace-nowrap ${
                  isPending ? "opacity-50" : "opacity-100"
                }`}
              >
                Claim Now
              </button>
            </div>
          </div>{" "}
          <div className="pt-6 px-2 pb-2 py-5 rounded-xl border border-primary bg-white w-full">
            <p className="text-primary text-base font-semibold text-center">
              Total Points
            </p>
            <div className="bg-[#F8F9FA] px-[18px] flex items-center justify-between gap-3 mt-6 py-5 rounded-xl">
              <span className="text-[#3D475C] text-2xl font-bold">
                {data?.overview?.total_redeem_points}
              </span>
              <p className="text-white bg-[#E11D48] px-4 py-0.5 rounded-full text-[12px]">
                Claimed
              </p>
            </div>
          </div>
        </div>
        <div className="border border-1 border-primary rounded-2xl pl-6 pr-9 py-6 bg-white">
          <div className="border-b border-dashed border-primary ">
            <p className="text-[#3D475C] font-medium text-left">
              Invite Your Friends
            </p>
            <p className="text-[#9499A1] text-[14px] text-left">
              Add your friends email address and sent them invitations to join!
            </p>
            <div className="flex items-center gap-[15px] mt-[15px] pb-[30px]">
              <input
                type="text"
                placeholder="Email Address"
                className="w-full border border-1 border-[#DEE2E6] pl-[9px] rounded-md focus:outline-none py-2"
              />
              <button className="text-primary px-7 py-2 rounded-lg bg-[#0E6ACE1A]">
                Send
              </button>
            </div>
          </div>{" "}
          <div className="mt-5 leading-4">
            <p className="text-[#3D475C] font-medium text-left">
              Share The Referral Link
            </p>
            <p className="text-[#9499A1] text-[14px] text-left mt-1">
              You can also share your referral link by copying and sending it to
              your friends Or sharing to new Members to earn 15$  redeem $15 in
              your wallet.
            </p>
            <div className="flex items-center gap-[15px] mt-[15px] pb-[30px]">
              <input
                readOnly
                value={inputValue}
                type="text"
                className="w-full border border-1 border-[#DEE2E6] pl-[9px] rounded-md focus:outline-none py-2 placeholder:text-[14px]"
              />
              <button
                onClick={handleCopy}
                className="text-primary w-[96px] px-2 py-3 text-[14px] rounded-lg bg-[#0E6ACE1A] whitespace-nowrap"
              >
                {copied ? "Copied" : "Copy Link"}
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-8 pr-4 lg:px-5">
        <div className="hidden lg:block">
          <Image
            src="/user-dashboard/desktop-pattern.png"
            alt="bg"
            height={100}
            width={1600}
            // className="w-full h-[100px]"
          />
        </div>{" "}
        <div className="w-full lg:hidden">
          <Image
            src="/user-dashboard/mobile-pattern-bg.png"
            alt="bg"
            height={80}
            width={200}
            className="bg-cover w-full"
          />
        </div>
        <div className="lg:-mt-12">
          {/* <div>
              <span>Sliver Tier</span>
              <div>
                <Image
                  src="/user-dashboard/shield.svg"
                  alt="bg"
                  height={2}
                  width={200}
                  className="bg-cover w-full"
                />
              </div>
              <MonthlyOrYearly setStatementCalender={setStatementCalender} />
            </div> */}
          <EarningSteps data={data} />
        </div>
        <div className="bg-black flex items-center justify-center gap-[13px] pt-7 pb-4 -mt-2 rounded-b-2xl">
          <a
            href={`https://www.facebook.com/sharer/sharer.php?u=${BASE_URL}/rf/${data?.referral_code}`}
            target="_blank"
            className="mx-[10px] sm:mb-[20px]"
          >
            <Image
              alt="FbCircleSvg"
              src="/user-dashboard/facebook.svg"
              width={30}
              height={30}
              className="select-none"
            />
          </a>
          <a
            href={`https://www.linkedin.com/shareArticle?mini=true&url=${BASE_URL}/rf/${data?.referral_code}`}
            target="_blank"
            className="mx-[10px] sm:mb-[20px]"
          >
            <Image
              alt="LinkdinCircleSvg"
              src="/user-dashboard/linkedin.svg"
              width={30}
              height={30}
              className="select-none"
            />
          </a>
          <a
            href={`https://api.whatsapp.com/send?text=${BASE_URL}/rf/${data?.referral_code}`}
            target="_blank"
            className="mx-[10px] sm:mb-[20px]"
          >
            <Image
              alt="WhatsappCSvg"
              src="/images/services/whatsapp.svg"
              width={30}
              height={30}
              className="select-none"
            />
          </a>
          <a
            href={`https://twitter.com/intent/tweet?text=Share & Earns&url=${BASE_URL}/rf/${data?.referral_code}`}
            target="_blank"
            className="mx-[10px] sm:mb-[20px]"
          >
            <FaXTwitter color="white" className="w-6 h-6" />
          </a>
        </div>
      </div>

      <div className="mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Earn Points */}
        <div>
          <div className="flex justify-between px-4 text-sm font-semibold text-gray-600 mb-3">
            <span>EARN POINTS</span>
            <span className="flex items-center gap-1 mr-5">DATE</span>
          </div>
          <div className="rounded-2xl border border-gray-200 p-4 space-y-4 bg-white">
            {data?.earn_points?.map((item, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between px-4 py-3 rounded-xl bg-gray-50 text-sm font-medium text-gray-700"
              >
                <span>{item.points} Points</span>
                <span>{item.date}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Redeem Points */}
        <div>
          <div className="flex justify-between pl-6 pr-12 text-xs font-semibold text-gray-600 mb-3">
            <span>REDEEM POINTS</span>
            {/* <div className="flex gap-12"> */}
            <span className="mr-12">AMOUNT</span>
            <span className="flex items-center gap-1">DATE</span>
            {/* </div> */}
          </div>
          <div className="rounded-2xl border border-gray-200 p-4 space-y-4 bg-white">
            {data?.redeem_points.map((item, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between px-4 py-3 rounded-xl bg-gray-50 text-sm font-medium text-gray-700"
              >
                <span>{item?.redeem_points}&nbsp;Points</span>
                <span>${item.amount}</span>
                <span>{item.date}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShareEarn;
