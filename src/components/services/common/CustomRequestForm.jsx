"use client";

import CustomLoader from "@/components/core/loader/CustomLoader";
import { useMediaQueryForm } from "@/hooks/useMediaQueryForm";
import { requestForm } from "@/services/request-form";
import { schema } from "@/validations/request-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import PhoneInput, { isValidPhoneNumber } from "react-phone-number-input";
import "react-phone-number-input/style.css";

export const CustomRequestForm = ({ service_name }) => {
  const imageExtensions = [".jpg", ".jpeg", ".png", ".gif"];
  const [componentLoadTime] = useState(Date.now());

  const [isLoading, setIsLoading] = useState(false);
  const [files, setFiles] = useState([]);
  const {
    register,
    handleSubmit,
    control,
    setValue,
    reset,
    formState: { errors },
  } = useForm({ resolver: zodResolver(schema) });

  const handleFileChange = (e) => {
    if (!e.target.files) return;
    const selected = Array.from(e.target.files);

    const combined = [...files, ...selected].slice(0, 3);
    setFiles(combined);
    setValue("images", combined);
  };

  const handleRemove = (index) => {
    const updated = files.filter((_, i) => i !== index);
    setFiles(updated);
    setValue("images", updated);
  };

  const onSubmit = async (data) => {
    const formData = new FormData();
    formData.append("name", data.name);
    formData.append("email", data.email);
    formData.append("message", data.message);
    formData.append("number", data.number || "");
    formData.append("is_spam", Date.now() - componentLoadTime < 5000)
    data.images?.forEach((file, index) => {
      formData.append("images", file); // or `images[]` depending on backend
    });

    formData.append("serviceName", service_name);

    // const phoneNumber = data.number
    //   ? parsePhoneNumberWithError(data.number)
    //   : null;
    // const countryCode = phoneNumber ? `+${phoneNumber.countryCallingCode}` : "";

    setIsLoading(true);

    try {
      const response = await requestForm(formData);
      if (response.data.status) {
        toast.success(response.data.message, { removeDelay: 1500 });

        reset();
        setFiles([]);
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

  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const sliderRef = useRef(null);
  const isDesktop = useMediaQueryForm("(min-width: 768px)");

  const handleMouseDown = () => {
    setIsDragging(true);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseMove = (e) => {
    if (!isDragging || !sliderRef.current) return;

    const slider = sliderRef.current;
    const rect = slider.getBoundingClientRect();

    const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;

    const position = ((clientX - rect.left) / rect.width) * 100;

    setSliderPosition(Math.max(0, Math.min(100, position)));
  };

  const handleTouchStart = () => {
    setIsDragging(true);
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    const handleMouseUpGlobal = () => {
      setIsDragging(false);
    };

    window.addEventListener("mouseup", handleMouseUpGlobal);
    window.addEventListener("touchend", handleMouseUpGlobal);

    return () => {
      window.removeEventListener("mouseup", handleMouseUpGlobal);
      window.removeEventListener("touchend", handleMouseUpGlobal);
    };
  }, []);

  return (
    <section className="w-full">
      <div className="flex flex-col-reverse lg:flex-row items-center">
        {/* Mobile: Image on top, Form below */}
        {/* Desktop: Form on left, Image on right */}

        {/* Form Section */}
        <div
          className={`relative w-full md:w-1/2 bg-[#0066CC] ${
            isDesktop ? "order-2" : "order-1"
          } p-6 md:p-8 lg:pl-[160px] z-0 lg:pr-[94px] lg:pt-[40px]`}
        >
          <Image
            src="/images/services/fade-one.svg"
            alt="cross"
            width={471.015}
            height={408.497}
            className="absolute bottom-[5px] left-0 z-[-1] hidden lg:block"
          />
          <Image
            src="/images/services/fade-two.svg"
            alt="cross"
            width={471.015}
            height={408.497}
            className="absolute bottom-[5px] right-0 z-[-1] hidden lg:block"
          />
          <Image
            src="/images/services/fade-two.svg"
            alt="cross"
            width={471.015}
            height={408.497}
            className="absolute bottom-[5px] right-0 z-[-1] hidden lg:block"
          />
          <Image
            src="/images/services/fade-bg.svg"
            alt="cross"
            width={256.682}
            height={110.985}
            className="absolute bottom-[200px] left-[-150px] z-[-1] hidden lg:block"
          />
          <h2 className="text-white text-xl md:text-2xl font-bold text-center mb-6 hidden lg:block">
            Need Help Or Have A Custom Request?
          </h2>

          <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
            <div>
              <label htmlFor="name" className="block text-white text-sm mb-1">
                Name
              </label>
              <input
                id="name"
                {...register("name", {
                  required: "Name is required",
                })}
                className="w-full p-3 rounded-[20px] border border-black"
              />
              {errors.name && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.name.message}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="email" className="block text-white text-sm mb-1">
                Email
              </label>
              <input
                id="email"
                type="email"
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^\S+@\S+$/i,
                    message: "Invalid email address",
                  },
                })}
                className="w-full p-3 rounded-[20px] border border-black"
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div>
              <label className="text-white" htmlFor="number">
                Number
              </label>
              <Controller
                control={control}
                name="number"
                rules={{
                  validate: (value) => isValidPhoneNumber(value),
                }}
                render={({ field }) => (
                  <PhoneInput
                    {...field}
                    id="number"
                    placeholder="Mobile no"
                    international
                    countryCallingCodeEditable={false}
                    addInternationalOption={false}
                    defaultCountry="US"
                    limitMaxLength={true}
                    className="custom-phone-input  bg-white !w-full"
                  />
                )}
              />
              {errors.number && (
                <p className="text-red-500 text-sm mt-1">Invalid Phone</p>
              )}
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-white text-sm mb-1"
              >
                Message
              </label>
              <textarea
                id="message"
                rows={4}
                {...register("message")}
                className="w-full p-3 rounded-md border border-black"
              />
              {errors.message && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.message.message}
                </p>
              )}
            </div>

            <div className="flex flex-row items-center justify-between gap-4">
              <label className="bg-black  text-white pr-5 pl-6 py-3 rounded-xl hover:bg-gray-800 transition cursor-pointer">
                Choose File
                <input
                  type="file"
                  accept=".jpg,.jpeg,.png,.pdf,.ai,.emb,.dst,.webp,.svg,.bmp,.eps,.cdr,.pes,.xxx"
                  multiple
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>{" "}
              <div className="flex gap-2">
                {files.map((file, i) => (
                  <div
                    key={i}
                    className={`w-[57px] h-[56px] border border-white rounded relative`}
                  >
                    <button
                      type="button"
                      onClick={() => handleRemove(i)}
                      className="cursor-pointer absolute top-[-5px] right-[-5px]"
                    >
                      <Image
                        src="/images/services/cross.svg"
                        alt="cross"
                        width={10}
                        height={10}
                      />
                    </button>
                    {file.type.startsWith("image/") ? (
                      <Image
                        src={URL.createObjectURL(file)}
                        alt="preview"
                        className="w-full h-full object-cover rounded"
                        width={100}
                        height={100}
                      />
                    ) : (
                      <Image
                        src="/images/file.svg"
                        alt="preview"
                        className="w-full h-full object-cover rounded"
                        width={100}
                        height={100}
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>
            {errors.images && (
              <p className="text-red-500 text-sm">{errors.images.message}</p>
            )}

            <button
              disabled={isLoading}
              type="submit"
              className={`w-full text-white py-3 mt-[17px] rounded-[20px] font-bold  ${
                isLoading
                  ? "bg-[#a7c7e9]"
                  : "bg-[#004188] hover:bg-[#003366] transition"
              }`}
            >
              {isLoading ? <CustomLoader text="Submitting..." /> : "Submit Now"}
            </button>
          </form>
        </div>

        {/* Image Section with Slider */}
        <div
          className={`w-full md:w-1/2 ${
            isDesktop ? "order-2" : "order-1"
          }  flex items-center justify-center p-6`}
        >
          <div
            ref={sliderRef}
            className="relative w-full max-w-md aspect-square cursor-pointer"
            onMouseDown={handleMouseDown}
            onMouseUp={handleMouseUp}
            onMouseMove={handleMouseMove}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            onTouchMove={handleMouseMove}
          >
            {/* Before image */}
            <div className="absolute inset-0 overflow-hidden">
              <Image
                src="/images/services/after-image.png"
                alt="After digitization"
                className="w-full h-full object-cover"
                width={1000}
                height={1000}
              />
            </div>

            {/* After image (clipped) */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
            >
              <Image
                src="/images/services/before-image.png"
                alt="Before digitization"
                className="w-full h-full object-cover"
                width={1000}
                height={1000}
              />
            </div>

            {/* Slider line */}
            <div
              className="absolute top-0 bottom-0 w-1.5 bg-[#EDEDED]"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md">
                {/* <div className="flex"> */}
                <Image
                  src="/images/services/arrow.svg"
                  alt="After digitization"
                  className="w-full h-full object-cover"
                  width={1000}
                  height={1000}
                />
                {/* </div> */}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CustomRequestForm;
