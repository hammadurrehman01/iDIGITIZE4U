"use client";

import Image from "next/image";
import ForgotPwdImg from "@/assets/webp/forget-pwd.webp";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { schema } from "@/validations/forgot-password";
import { useState } from "react";
import { forgotPassword } from "@/services/(auth)/forgot-password";
import toast from "react-hot-toast";
import CustomLoader from "@/components/core/loader/CustomLoader";

function ForgotPassword() {
  const router = useRouter();
  const dispatch = useDispatch();

  const [isLoading, setIsLoading] = useState(false);

  const customer = useSelector((state) => state.auth.customer);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ resolver: zodResolver(schema) });

  const onSubmit = async (data) => {
    setIsLoading(true);

    try {
      const response = await forgotPassword(data, customer?.access_token);
      if (response.data.status) {
        toast.success(response.data.message, { removeDelay: 1500 });
        setIsLoading(false);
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
                  Forgot Password
                </h1>
                <div className="grid grid-cols-12 gap-x-[20px] gap-y-[10px] mt-[30px]">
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

export default ForgotPassword;
