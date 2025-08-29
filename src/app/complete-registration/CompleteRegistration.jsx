"use client";

import "react-phone-number-input/style.css";
import PhoneInput, { isValidPhoneNumber } from "react-phone-number-input";
import { useState } from "react";
import Image from "next/image";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { schema } from "@/validations/complete-registration";
import { completeRegistration } from "@/services/(auth)/complete-registration";
import toast from "react-hot-toast";
import { useRouter, useSearchParams } from "next/navigation";
import { getDeviceType } from "@/lib/detectDevice";
import CustomLoader from "@/components/core/loader/CustomLoader";
import { browserName, osName } from "react-device-detect";
import { useDispatch } from "react-redux";
import { useCookies } from "next-client-cookies";
import { setCustomer } from "@/slices/authSlice";

const CompleteRegistration = () => {
  const dispatch = useDispatch();
  const cookies = useCookies();

  const [isLoading, setIsLoading] = useState(false);

  const searchParams = useSearchParams();

  const router = useRouter();

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm({ resolver: zodResolver(schema) });

  const onSubmit = async (data) => {
    const userAgent = navigator.userAgent;
    const device = getDeviceType(userAgent);

    const screenResolution = `${window.screen.width}x${window.screen.height}`;

    const response = await fetch("/api/ip", { method: "GET" });
    const ipData = await response.json();

    const geoLocation = await fetch(`https://ipapi.co/${ipData.ip}/json/`);
    // const geoLocation = await fetch(`https://ipapi.co/175.107.224.244/json/`);
    const geoData = await geoLocation.json();

    setIsLoading(true);

    const dataToSubmit = {
      ...data,
      browser: browserName,
      operating_system: osName,
      ip_address: geoData.ip,
      device_type: device,
      city: geoData.city,
      state: geoData.region,
      country: geoData.country_name,
      timezone: geoData.timezone,
      screen_resolution: screenResolution,
    };

    try {
      const response = await completeRegistration(dataToSubmit);
      if (response.data.status) {
        toast.success(response.data.message, { removeDelay: 1500 });
        const customerData = {
          ...response.data.response.customer,
          access_token: response.data.response.access_token,
        };
        dispatch(setCustomer(customerData));
        cookies.set("customer_loggedin", true);
        cookies.set("email_verification_status", true);

        router.push("/user/dashboard");
        reset();
      } else {
        toast.error("There was an issue submitting your message.");
      }
    } catch (error) {
      console.error("error", error);
      toast.error(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="bg-[#F2F2F2] pl-11 pr-[41px] pt-[14px] pb-[208px]">
      <div className="bg-white  rounded-[10px] shadow-[0px_4px_20px_0px_rgba(0,0,0,0.10)] py-[27px] lg:pl-[32px] px-4 lg:pr-11">
        <div className="border-b-1 borer-[#F2F2F2] text-lg lg:text-2xl font-semibold">
          Complete Registration
        </div>
        <div className="pl-[5px] border-4 border-solid rounded-[10px] border-[var(--line-gradient,_#0E6ACE)] pr-1 mt-[39px] pb-5 lg:pb-0">
          <p className="text-center mt-12 lg:mt-24 text-lg lg:text-[35px] font-semibold">
            {" "}
            Your Profile
          </p>
          <div className="px-2 lg:pl-[252px] lg:pr-[243px]">
            <form className="mt-5">
              <div className="flex flex-col lg:flex-row items-center justify-center gap-[18px]">
                <div className="w-full lg:w-1/2 flex flex-col gap-1">
                  <label
                    htmlFor="name"
                    className="text-[#808080] font-light text-sm lg:text-base"
                  >
                    Name
                  </label>
                  <input
                    {...register("name")}
                    type="text"
                    id="name"
                    className="border border-1 border-black rounded-[20px] px-3 py-3"
                  />
                  {errors.name && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.name.message}
                    </p>
                  )}
                </div>{" "}
                <div className="w-full lg:w-1/2 flex flex-col gap-1">
                  <label
                    htmlFor="number"
                    className="text-[#808080] font-light text-sm lg:text-base"
                  >
                    Number
                  </label>
                  <Controller
                    control={control}
                    name="mobile_no"
                    rules={{
                      validate: (value) => isValidPhoneNumber(value),
                    }}
                    render={({ field }) => (
                      <PhoneInput
                        {...field}
                        id="mobile_no"
                        placeholder="Mobile no"
                        international
                        countryCallingCodeEditable={false}
                        addInternationalOption={false}
                        defaultCountry="US"
                        limitMaxLength={true}
                        className="custom-phone-input"
                      />
                    )}
                  />
                  {errors.mobile_no && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.mobile_no.message}
                    </p>
                  )}
                </div>
              </div>
              <div className=" flex flex-col gap-1 mt-3 cursor-not-allowed">
                <label
                  htmlFor="email"
                  className="text-[#808080] font-light text-sm lg:text-base"
                >
                  Email*
                </label>
                <input
                  {...register("email")}
                  disabled
                  value={searchParams.get("email")}
                  type="email"
                  id="email"
                  className="text-gray-600 border border-1 border-black rounded-[20px] px-3 py-3"
                />
                {errors.email && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.email.message}
                  </p>
                )}
              </div>{" "}
              <div className=" flex flex-col gap-1 mt-3">
                <label
                  htmlFor="companyname"
                  className="text-[#808080] font-light text-sm lg:text-base"
                >
                  Company Name
                </label>
                <input
                  {...register("company_name")}
                  type="text"
                  id="companyname"
                  className="border border-1 border-black rounded-[20px] px-3 py-3"
                />
                {errors.company_name && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.company_name.message}
                  </p>
                )}
              </div>
              <div className="mt-[34px] ">
                <button
                  disabled={isLoading}
                  onClick={handleSubmit(onSubmit)}
                  className={`w-full py-[22px] text-white font-semibold ${
                    isLoading
                      ? "bg-blue-300"
                      : "bg-primary hover:shadow-xl hover:bg-accent transition duration-300"
                  } w-full py-[16px] rounded-[20px]`}
                >
                  {isLoading ? <CustomLoader text="Registering" /> : "Register"}
                </button>
              </div>
            </form>
          </div>
          <Image
            src="/images/services/complete-registration.png"
            alt="complete-registration"
            height={268}
            width={290}
            className="hidden lg:block"
          />
        </div>
      </div>
    </section>
  );
};

export default CompleteRegistration;
