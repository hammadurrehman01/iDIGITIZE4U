"use client";

import Image from "next/image";
import LoginImg from "@/assets/webp/login-img.webp";
import GoogleIcon from "@/assets/svg/google-icon.svg";
import FBIcon from "@/assets/svg/facebook-icon.svg";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { MdOutlineRemoveRedEye } from "react-icons/md";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { schema } from "@/validations/login";
import { login, socialLogin } from "@/services/(auth)/login";
import { GoEyeClosed } from "react-icons/go";
import toast from "react-hot-toast";
import { useRouter, useSearchParams } from "next/navigation";
import CustomLoader from "@/components/core/loader/CustomLoader";
import { useDispatch, useSelector } from "react-redux";
import { setCustomer } from "@/slices/authSlice";
import { useCookies } from "next-client-cookies";
import { getDeviceType } from "@/lib/detectDevice";
import { browserName, osName } from "react-device-detect";
import { setTotalCart } from "@/slices/cartSlice";

function Login() {
  const router = useRouter();
  const dispatch = useDispatch();
  const cookies = useCookies();
  const customer = useSelector((state) => state.auth.customer);
  const searchParams = useSearchParams();

  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [componentLoadTime] = useState(Date.now());
  const togglePasswordVisibility = () => setShowPassword((prev) => !prev);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { email: customer?.email },
  });

  const handleSocialLogin = async () => {
    const email = searchParams.get("email");
    const token = searchParams.get("token");

    if (!email || !token) return;

    try {
      const response = await socialLogin({ email, token });
      if (response.data.status) {
        cookies.set("customer_loggedin", true);
        cookies.set("email_verification_status", true);
        const customerData = {
          ...response.data.response.customer,
          access_token: response.data.response.access_token,
        };
        dispatch(setCustomer(customerData));
        dispatch(
          setTotalCart(response.data.response?.customer?.total_cart_items)
        );
        router.push("/user/dashboard");
      }
    } catch (error) {
      console.error("Login failed:", error.message);
    }
  };
  useEffect(() => {
    if (
      searchParams &&
      searchParams.get("email") &&
      searchParams.get("token")
    ) {
      handleSocialLogin();
    }
  }, []);

  const onSubmit = async (data) => {
    setIsLoading(true);

    const userAgent = navigator.userAgent;
    const device = getDeviceType(userAgent);

    const screenResolution = `${window.screen.width}x${window.screen.height}`;

    const response = await fetch("/api/ip", { method: "GET" });
    const ipData = await response.json();

    const geoLocation = await fetch(`https://ipapi.co/${ipData.ip}/json/`);
    // const geoLocation = await fetch(`https://ipapi.co/175.107.224.244/json/`);
    const geoData = await geoLocation.json();

    const dataToSubmit = {
      ...data,
      browser: browserName,
      operating_system: osName,
      device_type: device,
      ip_address: geoData.ip,
      city: geoData.city,
      state: geoData.region,
      country: geoData.country_name,
      timezone: geoData.timezone,
      screen_resolution: screenResolution,
      is_spam: Date.now() - componentLoadTime < 5000,
    };

    try {
      const response = await login(dataToSubmit);
      if (response.data.status) {
        toast.success(response.data.message, { removeDelay: 1500 });
        const customerData = {
          ...response.data.response.customer,
          access_token: response.data.response.access_token,
        };
        dispatch(setCustomer(customerData));
        dispatch(
          setTotalCart(response.data.response?.customer?.total_cart_items)
        );
        cookies.set("customer_loggedin", true);
        cookies.set("email_verification_status", true);
        router.push("/user/dashboard");
      } else {
        toast.error("There was an issue submitting your message.");
      }
    } catch (error) {
      console.error("error", error);
      toast.error(error.message);
    } finally {
      setIsLoading(false);
      reset();
    }
  };

  return (
    <section className="py-[80px] px-[30px] max-lg:py-[30px] max-lg:px-[10px]">
      <div className="max-w-[1400px] mx-auto border-[3px] border-accent rounded-[30px]">
        <div className="grid grid-cols-12 gap-[20px] items-center">
          <div className="col-span-6 max-lg:col-span-12 max-lg:hidden">
            <div className="">
              <Image alt="LoginImg" src={LoginImg} width={674} height={674} />
            </div>
          </div>
          <div className="col-span-6 max-lg:col-span-12">
            <div className="pt-[30px] pb-[40px] max-lg:py-[24px] px-[10px]">
              <div className="max-w-[580px] max-lg:mx-auto">
                <h1 className="text-[52px] text-black font-bold max-lg:text-[30px]">
                  Login
                </h1>
                <p className="text-[24px] font-normal text-black max-lg:text-[16px]">
                  Don’t have any account?{" "}
                  <Link
                    href="/register"
                    className="underline font-medium text-primary hover:text-accent"
                  >
                    Register
                  </Link>
                </p>
                <div className="grid grid-cols-12 gap-x-[20px] gap-y-[10px] mt-[30px]">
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
                      Sign in with Google
                    </a>
                  </div>
                  {/* <div className="col-span-6 max-md:col-span-12">
                    <a
                      href="#"
                      className="inline-flex w-full border border-[#AFAFAF] justify-center rounded-[20px] py-[16px] gap-x-[10px] text-[14px] font-medium uppercase hover:shadow-xl transition duration-300"
                    >
                      <Image alt="FBIcon" src={FBIcon} width={20} height={20} />
                      Sign in with Facebook
                    </a>
                  </div> */}
                  <div className="col-span-12">
                    <p className="text-center pb-[10px] text-[14px] font-medium">
                      OR
                    </p>
                    <hr />
                  </div>
                  <div className="col-span-12">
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
                  <div className="col-span-12">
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
                  <div className="col-span-12 pt-[20px]">
                    <button
                      onClick={handleSubmit(onSubmit)}
                      disabled={isLoading}
                      type="submit"
                      className={`text-white text-[16px] font-medium uppercase ${
                        isLoading
                          ? "bg-blue-300"
                          : "bg-primary hover:shadow-xl hover:bg-accent transition duration-300"
                      } w-full py-[16px] rounded-[20px]`}
                    >
                      {isLoading ? <CustomLoader text="Logging" /> : "Login"}
                    </button>
                  </div>
                  <div className="col-span-12 text-center pt-[20px]">
                    <Link
                      href="/forgot-password"
                      className="text-black text-[16px] font-medium hover:text-accent hover:underline"
                    >
                      Forgot Password?
                    </Link>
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

export default Login;
