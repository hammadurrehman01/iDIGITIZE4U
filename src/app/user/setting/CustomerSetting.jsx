"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import PhoneInput, { isValidPhoneNumber } from "react-phone-number-input";
import "react-phone-number-input/style.css";
import { useDispatch, useSelector } from "react-redux";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { z } from "zod";
import { changePassword, updateProfile } from "@/services/(dashboard)/settings";
import toast from "react-hot-toast";
import { setCustomer } from "@/slices/authSlice";
import Link from "next/link";
import { Info } from "lucide-react";

const schema = z.object({
  name: z.string().min(1, { message: "Name is required" }),
  email: z
    .string()
    .min(1, { message: "Email is required" })
    .email({ message: "Invalid email address" }),
  mobile_no: z
    .string()
    .min(8, { message: "Phone Number must be minimum of 8 digits" })
    .max(17, { message: "Phone Number is too long" }),
  company_name: z.string().optional(),
});

export const passwordSchema = z
  .object({
    currentPassword: z
      .string()
      .min(8, { message: "The password field must be at least 8 characters." }),
    newPassword: z.string().min(8, {
      message: "The confirm password field must be at least 8 characters.",
    }),
    confirmNewPassword: z.string().min(8, "Please confirm your password"),
  })
  .refine((data) => data.newPassword === data.confirmNewPassword, {
    message: "Passwords do not match",
    path: ["confirmNewPassword"],
  });

const ChangePassword = ({ customer }) => {
  const [loading, setLoading] = useState(false);
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm({ resolver: zodResolver(passwordSchema) });

  const onSubmit = async (data) => {
    setLoading(true);

    const dataToSubmit = {
      current_password: data?.currentPassword,
      new_password: data?.newPassword,
      new_password_confirmation: data?.confirmNewPassword,
    };

    try {
      const response = await changePassword(
        dataToSubmit,
        customer?.access_token
      );
      if (response.status) {
        toast.success(response.message, { removeDelay: 1500 });
        reset();
      } else {
        toast.error("There was an issue submitting your data.");
      }
    } catch (error) {
      console.error("error", error);
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };
  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="mt-6 lg:mt-8 bg-white py-[25px] rounded-[20px] shadow-xl px-8 pb-14"
    >
      <div>
        <p className="text-2xl font-semibold text-gray-900 text-left ">
          Change Password
        </p>
      </div>
      <div className="space-y-6 mt-5">
        <div className="flex items-center gap-8">
          <div className="space-y-2 w-1/2 text-left">
            <Label
              htmlFor="currentPassword"
              className="text-sm font-medium text-gray-600 uppercase tracking-wide"
            >
              CURRENT PASSWORD
            </Label>
            <Input
              id="currentPassword"
              {...register("currentPassword")}
              type="password"
              className=""
              placeholder="Current Password"
            />
            {errors.currentPassword && (
              <p className="text-red-500">{errors.currentPassword.message}</p>
            )}
          </div>

          <div className="space-y-2 w-1/2 text-left">
            <Label
              htmlFor="newPassword"
              className="text-sm font-medium text-gray-600 uppercase tracking-wide"
            >
              NEW PASSWORD
            </Label>
            <Input
              {...register("newPassword")}
              id="newPassword"
              type="password"
              className=""
              placeholder="Enter New Password"
            />
            {errors.newPassword && (
              <p className="text-red-500">{errors.newPassword.message}</p>
            )}
          </div>
        </div>
        <div className="flex flex-col lg:flex-row items-center justify-between">
          <div className="space-y-2 text-left w-full lg:w-1/2">
            <Label
              htmlFor="repeatPassword"
              className="text-sm font-medium text-gray-600 uppercase tracking-wide"
            >
              CONFIRM NEW PASSWORD
            </Label>
            <Input
              {...register("confirmNewPassword")}
              id="repeatPassword"
              type="password"
              className=""
              placeholder="Confirm New Password"
            />
            {errors.confirmNewPassword && (
              <p className="text-red-500">
                {errors.confirmNewPassword.message}
              </p>
            )}
          </div>

          <div className="flex justify-between items-center gap-4 pt-4">
            <Button
              disabled={loading}
              type="submit"
              className={`bg-primary hover:bg-primary text-white px-8 !py-7 rounded-xl ${
                loading ? "opacity-50" : "opacity-100"
              }`}
            >
              Change Password
            </Button>
          </div>
        </div>
      </div>
    </form>
  );
};

export default function CustomerSetting() {
  const customer = useSelector((state) => state?.auth?.customer);
  const dispatch = useDispatch();
  const [isLoading, setIsLoading] = useState(false);
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm({ resolver: zodResolver(schema) });

  useEffect(() => {
    if (customer) {
      reset({
        name: customer?.name,
        email: customer?.email,
        mobile_no: customer?.mobile_no,
        company_name: customer?.company_name,
      });
    }
  }, [customer]);

  const onSubmit = async (data) => {
    setIsLoading(true);

    const dataToSubmit = {
      name: data?.name,
      company_name: data?.company_name,
      email: data?.email,
      mobile_no: data?.mobile_no,
    };

    try {
      const response = await updateProfile(
        dataToSubmit,
        customer?.access_token
      );
      if (response.status) {
        toast.success(response.message, { removeDelay: 1500 });
        dispatch(
          setCustomer({
            ...response.response,
            access_token: customer?.access_token,
          })
        );
      } else {
        toast.error("There was an issue submitting your data.");
      }
    } catch (error) {
      console.error("error", error);
      toast.error(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="lg:p-8 w-full pl-4 pr-4 lg:pr-12 lg:pl-[50px]">
      <div className="mx-auto">
        {/* Desktop Layout */}
        <div className="flex flex-col lg:flex-row gap-6">
          {/* My Profile Section */}
          <div className="bg-white px-2 py-[25px] rounded-[20px] shadow-xl w-full lg:w-[40%]">
            <div className="px-6">
              <p className="text-2xl font-semibold text-gray-900 text-left">
                My Profile
              </p>
            </div>
            <div className="bg-[#D9D9D9] px-2 w-full h-[2px] mt-7" />
            <div className="space-y-6">
              <div className="px-[29px] space-y-5 pt-8">
                <div className="flex justify-between items-center py-2 border-b border-gray-100 pb-5">
                  <span className="text-sm font-medium text-gray-600 uppercase tracking-wide">
                    FULL NAME:
                  </span>
                  <span className="text-sm text-gray-900 font-medium">
                    {customer?.name}
                  </span>
                </div>

                <div className="flex justify-between items-center py-2 border-b border-gray-100 pb-5">
                  <span className="text-sm font-medium text-gray-600 uppercase tracking-wide">
                    MOBILE:
                  </span>
                  <span className="text-sm text-gray-900 font-medium">
                    {customer?.mobile_no}
                  </span>
                </div>

                <div className="flex justify-between items-center py-2 border-b border-gray-100 pb-5">
                  <span className="text-sm font-medium text-gray-600 uppercase tracking-wide">
                    E-MAIL:
                  </span>
                  <span className="text-sm text-gray-900 font-medium">
                    {customer?.email}
                  </span>
                </div>

                <div className="flex justify-between items-center py-2 border-b border-gray-100 pb-5">
                  <span className="text-sm font-medium text-gray-600 uppercase tracking-wide">
                    COMPANY NAME:
                  </span>
                  <span className="text-sm text-gray-900 font-medium">
                    {customer?.company_name}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Edit Profile Section */}
          <div className="bg-white px-2 py-[25px] rounded-[20px] shadow-xl w-full lg:w-[60%]">
            <div className="px-6">
              <p className="text-2xl font-semibold text-gray-900 text-left">
                Edit Profile
              </p>
            </div>
            <div className="bg-[#D9D9D9] px-2 w-full h-[2px] mt-7" />
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="space-y-6 px-[27px] pt-[23px]"
            >
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2 text-left">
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
                <div className="space-y-2 text-left">
                  <Label htmlFor="email">Email</Label>
                  <div className="relative">
                    <Input
                      readOnly
                      {...register("email")}
                      type="email"
                      id="email"
                      disabled
                      className="mt-[10px]"
                    />
                    <div className="flex gap-1 items-center mt-[3px] ml-3">
                      <Info height={16} width={16} className="text-black/50" />
                      <span className="text-gray-400 text-xs">
                        Please contact{" "}
                        <Link
                          rel="noopener noreferrer"
                          href="mailto:order@idigitize4u.com"
                          className="underline"
                        >
                          order@idigitize4u.com
                        </Link>{" "}
                        to update your email
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="text-left">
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
                <div className="space-y-2 text-left">
                  <Label htmlFor="company_name">Company Name</Label>
                  <Input
                    {...register("company_name")}
                    type="text"
                    id="company_name"
                    className="mt-[10px]"
                  />
                </div>
              </div>
              <div className="flex justify-end pt-4">
                <Button
                  disabled={isLoading}
                  type="submit"
                  className={`bg-primary hover:bg-primary text-white px-8 !py-6 rounded-xl ${
                    isLoading && "opacity-50"
                  }`}
                >
                  Update Profile
                </Button>
              </div>
            </form>
          </div>
        </div>

        {/* Change Password Section - Both Desktop and Mobile */}
        {!customer?.is_social && <ChangePassword customer={customer} />}
      </div>
    </div>
  );
}
