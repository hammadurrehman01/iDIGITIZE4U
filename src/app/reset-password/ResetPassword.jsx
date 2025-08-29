"use client";

import ForgotPwdImg from "@/assets/webp/forget-pwd.webp";
import CustomLoader from "@/components/core/loader/CustomLoader";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { emailVerify } from "@/services/(auth)/email-verify";
import { resetPassword } from "@/services/(auth)/reset-password";
import { schema } from "@/validations/reset-password";
import { zodResolver } from "@hookform/resolvers/zod";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { GoEyeClosed } from "react-icons/go";
import { MdOutlineRemoveRedEye } from "react-icons/md";
import { useDispatch, useSelector } from "react-redux";

function ResetPassword() {
  const router = useRouter();
  const dispatch = useDispatch();

  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showCPassword, setShowCPassword] = useState(false);

  const customer = useSelector((state) => state.auth.customer);
  const searchParams = useSearchParams();
  const email = searchParams.get("email");
  const token = searchParams.get("token");

  const togglePasswordVisibility = () => setShowPassword((prev) => !prev);
  const toggleConfirmPasswordVisibility = () =>
    setShowCPassword((prev) => !prev);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { email },
  });

  const onSubmit = async (data) => {
    setIsLoading(true);

    try {
      const response = await resetPassword(data, token, customer?.access_token);
      if (response.data.status) {
        toast.success(response.data.message, { removeDelay: 1500 });
        setIsLoading(false);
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
              <Image
                alt="ForgotPwdImg"
                src={ForgotPwdImg}
                width={500}
                height={500}
                className="mx-auto"
              />
            </div>
          </div>
          <div className="col-span-6 max-lg:col-span-12">
            <div className="pt-[30px] pb-[40px] max-lg:py-[24px] px-[10px]">
              <div className="max-w-[580px] max-lg:mx-auto">
                <h1 className="text-[52px] text-black font-bold max-lg:text-[30px]">
                  Reset Password
                </h1>
                <div className="grid grid-cols-12 gap-x-[20px] gap-y-[10px] mt-[30px]">
                  <div className="col-span-12">
                    <Label htmlFor="email">Email</Label>

                    <Input
                      {...register("email")}
                      type="email"
                      id="email"
                      className="mt-[10px]"
                      disabled
                    />
                    {errors.email && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.email.message}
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
                      />{" "}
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
                  <div className="col-span-12 pt-[20px]">
                    <button
                      disabled={isLoading}
                      onClick={handleSubmit(onSubmit)}
                      className={`text-white text-[16px] font-medium uppercase w-full py-[16px] rounded-[20px]  ${
                        isLoading
                          ? "bg-blue-300"
                          : " bg-primary hover:shadow-xl hover:bg-accent transition duration-300"
                      }`}
                    >
                      {isLoading ? (
                        <CustomLoader text="Sending..." />
                      ) : (
                        "Send reset password"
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

export default ResetPassword;
