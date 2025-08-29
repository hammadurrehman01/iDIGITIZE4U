"use client";

import FBIcon from "@/assets/svg/facebook-icon.svg";
import GoogleIcon from "@/assets/svg/google-icon.svg";
import RegisterImg from "@/assets/webp/register-img.webp";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Image from "next/image";
import Link from "next/link";
import { GoEyeClosed } from "react-icons/go";
import { MdOutlineRemoveRedEye } from "react-icons/md";

import CustomLoader from "@/components/core/loader/CustomLoader";
import { schema } from "@/validations/signup";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import PhoneInput, { isValidPhoneNumber } from "react-phone-number-input";
import "react-phone-number-input/style.css";
import { useDispatch } from "react-redux";
import toast from "react-hot-toast";
import { signup } from "@/services/(auth)/signup";
import { setCustomer } from "@/slices/authSlice";
import { useCookies } from "next-client-cookies";
import { getDeviceType } from "@/lib/detectDevice";
import { browserName, osName } from "react-device-detect";
import { shareEarnClick } from "@/services/(dashboard)/share-earn";

function Register() {
  const router = useRouter();
  const dispatch = useDispatch();
  const cookies = useCookies();
  const shParams = useSearchParams();
  const [showPassword, setShowPassword] = useState(false);
  const [showCPassword, setShowCPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [agree, setAgree] = useState(false);
  const [showAgreeError, setShowAgreeError] = useState("");
  const [componentLoadTime] = useState(Date.now());

  const handleAgreeChange = (e) => {
    setAgree(e.target.checked);
    if (e.target.checked) {
      setShowAgreeError("");
    }
  };

  useEffect(() => {
    if (shParams.get("refer")) {
      shareEarnClick(shParams.get("refer"))
        .then((e) => {})
        .catch((err) => {
          console.log("err", err);
        });
    }
  }, []);

  const togglePasswordVisibility = () => setShowPassword((prev) => !prev);

  const toggleConfirmPasswordVisibility = () =>
    setShowCPassword((prev) => !prev);

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm({ resolver: zodResolver(schema) });

  const onSubmit = async (data) => {
    if (!agree) {
      setShowAgreeError(
        "You must agree to the Terms and Privacy Policy to continue."
      );
      return;
    }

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
      device_type: device,
      referral_code: shParams.get("refer") ? shParams?.get("refer") : null,
      ip_address: geoData.ip,
      city: geoData.city,
      state: geoData.region,
      country: geoData.country_name,
      timezone: geoData.timezone,
      screen_resolution: screenResolution,
      is_spam: Date.now() - componentLoadTime < 5000,
    };

    try {
      const response = await signup(dataToSubmit);
      if (response.data.status) {
        toast.success(response.data.message, { removeDelay: 1500 });
        const customerData = {
          ...response.data.response.customer,
          access_token: response.data.response.access_token,
        };
        dispatch(setCustomer(customerData));
        cookies.set("customer_loggedin", true);
        cookies.set("email_verification_status", false);

        router.push("/email/verify");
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
    <section className="py-[80px] px-[30px] max-lg:py-[30px] max-lg:px-[10px]">
      <div className="max-w-[1400px] mx-auto border-[3px] border-accent rounded-[30px]">
        <div className="grid grid-cols-12 gap-[20px] items-center">
          <div className="col-span-6 max-lg:col-span-12 max-lg:hidden">
            <div className="p-[30px]">
              <Image
                alt="RegisterImg"
                src={RegisterImg}
                width={667}
                height={622}
              />
            </div>
          </div>
          <div className="col-span-6 max-lg:col-span-12">
            <div className="pt-[30px] pb-[40px] max-lg:py-[24px] px-[10px]">
              <div className="max-w-[580px] max-lg:mx-auto">
                <h1 className="text-[52px] text-black font-bold max-lg:text-[30px]">
                  Register
                </h1>
                <p className="text-[24px] font-normal text-black max-lg:text-[16px]">
                  If already have account please{" "}
                  <Link
                    href="/login"
                    className="underline font-medium text-primary hover:text-accent"
                  >
                    Login
                  </Link>
                </p>

                <div className="grid grid-cols-12 gap-x-[20px] gap-y-[10px] mt-[30px] ">
                  <div className="col-span-6 lg:col-span-12">
                    <a
                      href={`${process.env.NEXT_PUBLIC_API_BASE_URL}/idigitize4u/customer/google/redirect`}
                      className="inline-flex w-full border border-[#AFAFAF] justify-center rounded-[20px] py-[16px] gap-x-[10px] text-[14px] font-medium uppercase hover:shadow-xl transition duration-300"
                    >
                      <Image
                        alt="GoogleIcon"
                        src={GoogleIcon}
                        width={20}
                        height={20}
                      />
                      Sign up with Google
                    </a>
                  </div>
                  {/* <div className="col-span-6 max-md:col-span-12">
                    <a
                      href={`${process.env.NEXT_PUBLIC_API_BASE_URL}/idigitize4u/customer/linkedin/redirect`}
                      className="inline-flex w-full border border-[#AFAFAF] justify-center rounded-[20px] py-[16px] gap-x-[10px] text-[14px] font-medium uppercase hover:shadow-xl transition duration-300"
                    >
                      <Image alt="FBIcon" src={FBIcon} width={20} height={20} />
                      Sign up with Facebook
                    </a>
                  </div> */}
                  <div className="col-span-12">
                    <p className="text-center pb-[10px] text-[14px] font-medium">
                      OR
                    </p>
                    <hr />
                  </div>
                  <div className="col-span-6 max-md:col-span-12">
                    <Label htmlFor="name">Name</Label>
                    <Input
                      {...register("name")}
                      type="text"
                      id="name"
                      className="mt-[10px]"
                    />
                    {errors.name && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.name.message}
                      </p>
                    )}
                  </div>
                  <div className="col-span-6 max-md:col-span-12">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      {...register("email")}
                      type="email"
                      id="email"
                      className="mt-[10px]"
                    />
                    {errors.email && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.email.message}
                      </p>
                    )}
                  </div>
                  <div className="col-span-6 max-md:col-span-12">
                    <Label htmlFor="company_name">Company Name</Label>
                    <Input
                      {...register("company_name")}
                      type="text"
                      id="company_name"
                      className="mt-[10px]"
                    />
                  </div>
                  <div className="col-span-6 max-md:col-span-12">
                    <Label htmlFor="mobile_no">Number</Label>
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
                          className="custom-phone-input !mt-2.5"
                        />
                      )}
                    />
                    {errors.mobile_no && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.mobile_no.message}
                      </p>
                    )}
                  </div>
                  <div className="col-span-6 max-md:col-span-12">
                    <Label htmlFor="password">Password</Label>
                    <div className="relative mt-[10px]">
                      <Input
                        {...register("password")}
                        type={showPassword ? "text" : "password"}
                        id="password"
                        className="pr-[55px]"
                      />
                      {errors.password && (
                        <p className="text-red-500 text-sm mt-1">
                          {errors.password.message}
                        </p>
                      )}
                      <button
                        onClick={togglePasswordVisibility}
                        className="absolute right-[20px] top-[12px]"
                      >
                        {showPassword ? (
                          <MdOutlineRemoveRedEye size={24} />
                        ) : (
                          <GoEyeClosed size={24} />
                        )}
                      </button>
                    </div>
                  </div>
                  <div className="col-span-6 max-md:col-span-12">
                    <Label htmlFor="password_confirmation">
                      Confirm Password
                    </Label>
                    <div className="relative mt-[10px]">
                      <Input
                        {...register("password_confirmation")}
                        type={showCPassword ? "text" : "password"}
                        id="password_confirmation"
                        className="pr-[55px]"
                      />
                      {errors.password_confirmation && (
                        <p className="text-red-500 text-sm mt-1">
                          {errors.password_confirmation.message}
                        </p>
                      )}

                      <button
                        onClick={toggleConfirmPasswordVisibility}
                        className="absolute right-[20px] top-[12px]"
                      >
                        {showCPassword ? (
                          <MdOutlineRemoveRedEye size={24} />
                        ) : (
                          <GoEyeClosed size={24} />
                        )}
                      </button>
                    </div>
                  </div>
                  {errors.passwords_match && (
                    <p className="text-red-500 text-sm mt-1 col-span-12 text-center">
                      {errors.passwords_match.message}
                    </p>
                  )}
                  <div className="col-span-12">
                    <input
                      onChange={handleAgreeChange}
                      type="checkbox"
                      checked={agree}
                      name="policy"
                      id="policy"
                    />
                    <Label
                      htmlFor="policy"
                      className="text-[14px] text-black ml-[10px]"
                    >
                      By click "Register" button, you agree to the
                      <Link
                        href="/terms-and-conditions"
                        className="text-primary"
                      >
                        &nbsp;Terms & Conditions&nbsp;
                      </Link>
                      &nbsp;and&nbsp;&nbsp;
                      <Link href="/privacy-policy" className="text-primary">
                        Privacy Policy
                      </Link>
                    </Label>
                    <span className="text-red-500 text-sm w-full">
                      <br />
                      {showAgreeError}
                    </span>
                  </div>

                  <div className="col-span-12">
                    <button
                      disabled={isLoading}
                      onClick={handleSubmit(onSubmit)}
                      className={`text-white text-[16px] font-medium uppercase ${
                        isLoading
                          ? "bg-blue-300"
                          : "bg-primary hover:shadow-xl hover:bg-accent transition duration-300"
                      } w-full py-[16px] rounded-[20px]`}
                    >
                      {isLoading ? (
                        <CustomLoader text="Registering" />
                      ) : (
                        "Register"
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Register;
