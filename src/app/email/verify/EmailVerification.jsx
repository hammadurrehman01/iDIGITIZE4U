"use client";

import Loader from "@/components/core/Loader";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { emailVerify } from "@/services/(auth)/email-verify";
import { useSelector } from "react-redux";
import toast from "react-hot-toast";
import { resendEmail } from "@/services/(auth)/resend-email";
import { useCookies } from "next-client-cookies";

const EmailVerification = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [hasTriggered, setHasTriggered] = useState(false);
  const cookies = useCookies();

  const router = useRouter();
  const [searchParams] = useSearchParams();
  const customer = useSelector((state) => state.auth.customer);

  const handleEmailVerify = async () => {
    const data = {
      email: customer?.email,
      token: searchParams[1],
    };
    setIsLoading(true);
    try {
      const response = await emailVerify(data, customer?.access_token);
      if (response.data.status) {
        toast.success(response.data.message, { removeDelay: 1500 });
        cookies.set("email_verification_status", true);
        router.push("/user/dashboard");
      } else {
        toast.error("There was an issue submitting your message.");
      }
    } catch (error) {
      console.error(error.message);
      toast.error(error.message);
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (searchParams && !hasTriggered) {
      setHasTriggered(true);
      handleEmailVerify();
    }
  }, [searchParams]);

  const handleResendEmail = async () => {
    setIsLoading(true);
    try {
      const response = await resendEmail(customer?.access_token);
      if (response.data.status) {
        toast.success(response.data.message, { removeDelay: 1500 });
        setIsLoading(false);
      } else {
        toast.error("There was an issue submitting your message.");
      }
    } catch (error) {
      console.error(error.message);
      toast.error(error.message);
    }
  };

  return (
    <section className="bg-[#F2F2F2] pl-11 pr-[41px] pt-[14px] pb-[208px]">
      <div className="bg-white  rounded-[10px] shadow-[0px_4px_20px_0px_rgba(0,0,0,0.10)] py-[27px] lg:pl-[32px] px-4 lg:pr-11">
        <div className="border-b-1 borer-[#F2F2F2] text-lg lg:text-2xl font-semibold">
          Email Verification
        </div>
        <div className="pl-[5px] border-4 border-solid rounded-[10px] border-[var(--line-gradient,_#0E6ACE)]  pr-1 mt-[39px] pb-[42px]">
          <div className="relative">
            <Image
              src="/images/services/email-verification-banner-elipse.svg"
              alt=""
              height={100}
              width={1000}
              className="w-full"
            />
            <Image
              src="/images/services/email-letter.svg"
              alt=""
              height={166}
              width={166}
              className="w-[80px] lg:w-[166px] absolute top-2 sm:top-20 xl:top-44 xxl:top-56 left-[50%] translate-x-[-50%]"
            />
          </div>
          <h3 className="text-center mt-12 lg:mt-24 text-lg lg:text-2xl font-semibold">
            Check Your Inbox, Please !
          </h3>
          <p className="text-center mt-3 text-sm lg:text-xl font-light px-3 lg:px-0 lg:w-[840px] mx-auto">
            Hey {customer?.name}, to start using iDIGITIZE4U we need to verify
            your email. We’ve already sent out the verification link.Please
            check it and confirm it’s verify you.
          </p>
          {!isLoading ? (
            <div className="flex flex-col lg:flex-row items-center justify-center gap-1 text-base lg:text-2xl  mt-[40px]">
              <p className="font-light ">Didn’t get e-mail? </p>
              <span>
                <button
                  className={`font-semibold   ${
                    isLoading ? "text-blue-300" : "text-primary"
                  }`}
                  onClick={handleResendEmail}
                  disabled={isLoading}
                >
                  Send it again
                </button>
              </span>
            </div>
          ) : (
            <Loader className="mt-10" />
          )}
        </div>
      </div>
    </section>
  );
};

export default EmailVerification;
