"use client";

import Image from "next/image";
import BannerImg from "@/assets/webp/contact-banner.webp";
import ContactImg from "@/assets/webp/contact-img.webp";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  FaWhatsapp,
  FaFacebook,
  FaYoutube,
  FaLinkedin,
  FaInstagram,
  FaPinterest,
} from "react-icons/fa";
import { FiPhoneCall, FiMail } from "react-icons/fi";
import "react-phone-number-input/style.css";
import PhoneInput, { isValidPhoneNumber } from "react-phone-number-input";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { createContactUs } from "@/services/contact-us";
import toast from "react-hot-toast";
import { schema } from "@/validations/contact-us";
import { normalizeShortNumber } from "@/lib/utils";

function ContactUs() {
  const [isLoading, setIsLoading] = useState(false);
  const [componentLoadTime] = useState(Date.now());

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm({ resolver: zodResolver(schema) });

  const onSubmit = async (data) => {
    setIsLoading(true);

    data.number = normalizeShortNumber(data.number);
    data.is_spam = Date.now() - componentLoadTime < 5000;

    try {
      const response = await createContactUs(data);
      if (response.data.status) {
        toast.success(response.data.message, { removeDelay: 1500 });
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
    <div>
      <section className="bg-[#CFE1F5] ozodverflow-hidden">
        <div className="flex justify-start pt-[30px] max-lg:justify-center max-lg:py-[40px]">
          <Image
            alt="Contact Us"
            src={BannerImg}
            width={566}
            height={366}
            className="max-xl:w-[400px] max-lg:hidden"
          />
          <div className="max-w-[750px] ml-[150px] mt-[60px] max-2xl:ml-[60px] max-xl:mt-[30px] max-lg:mt-0 max-lg:ml-0 max-lg:text-center max-lg:px-[20px]">
            <h1 className="text-[50px] text-primary font-extrabold capitalize leading-normal mb-[5px] max-xl:text-[32px]">
              Contact Us
            </h1>
            <p className="text-[16px] text-[#676767] leading-[26px] font-normal tracking-[0.32px]">
              Ready to bring your designs to life with our custom embroidery
              digitizing or vector tracing services? We’re here to help! Reach
              out to iDIGITIZE4U for expert support and personalized solutions.
              Call us anytime at 855-344-4872 or send us a message below
            </p>
          </div>
        </div>
      </section>
      <section className="py-[80px] px-[30px] max-lg:py-[30px] max-lg:px-[10px]">
        <div className="max-w-[1400px] mx-auto border-[3px] border-accent rounded-[30px]">
          <div className="grid grid-cols-12 gap-[20px] items-center">
            <div className="col-span-6 max-lg:col-span-12 max-lg:hidden">
              <div className="">
                <Image
                  alt="ContactImg"
                  src={ContactImg}
                  width={664}
                  height={664}
                />
              </div>
            </div>
            <div className="col-span-6 max-lg:col-span-12">
              <div className="pt-[30px] pb-[40px] max-lg:py-[24px] px-[10px]">
                <div className="max-w-[580px] max-lg:mx-auto">
                  <h1 className="text-[52px] text-black font-bold max-lg:text-[30px]">
                    Get in touch
                  </h1>
                  <div>
                    <div className="flex justify-start items-center gap-x-[20px] mt-[16px]">
                      <div>
                        <div className="w-[64px] h-[64px] bg-[#CFE1F5] rounded-full inline-flex items-center justify-center">
                          <FaWhatsapp size={30} className="text-primary" />
                        </div>
                      </div>
                      <div>
                        <h3 className="text-black text-[16px] font-bold">
                          WhatsApp
                        </h3>
                        <p className="text-black text-[14px] font-normal mt-[3px]">
                          Chat with us instantly{" "}
                          <a href="#" className="underline">
                            +1 (630) 847-1914
                          </a>
                          .
                        </p>
                      </div>
                    </div>
                    <div className="flex justify-start items-center gap-x-[20px] mt-[16px]">
                      <div>
                        <div className="w-[64px] h-[64px] bg-[#CFE1F5] rounded-full inline-flex items-center justify-center">
                          <FiPhoneCall size={30} className="text-primary" />
                        </div>
                      </div>
                      <div>
                        <h3 className="text-black text-[16px] font-bold">
                          Schedule a Call
                        </h3>
                        <p className="text-black text-[14px] font-normal mt-[3px]">
                          Give us a ring at{" "}
                          <a href="#" className="underline">
                            855-344-4872
                          </a>{" "}
                          to discuss your project directly
                        </p>
                      </div>
                    </div>
                    <div className="flex justify-start items-center gap-x-[20px] mt-[16px]">
                      <div>
                        <div className="w-[64px] h-[64px] bg-[#CFE1F5] rounded-full inline-flex items-center justify-center">
                          <FiMail size={30} className="text-primary" />
                        </div>
                      </div>
                      <div>
                        <h3 className="text-black text-[16px] font-bold">
                          Drop a message
                        </h3>
                        <p className="text-black text-[14px] font-normal mt-[3px]">
                          Email us at{" "}
                          <a href="mailto:order@idigitize4u.com">
                            order@idigitize4u.com
                          </a>
                           . We’ll get back to you within 24 hours.
                        </p>
                      </div>
                    </div>
                   
                  </div>
                  <form onSubmit={handleSubmit(onSubmit)}>
                    <div className="grid grid-cols-12 gap-x-[20px] gap-y-[10px] mt-[30px]">
                      <div className="col-span-12 flex flex-col lg:flex-row items-center gap-3">
                        <div className="w-full lg:w-1/2 ">
                          <Label htmlFor="name">Name</Label>
                          <Input
                            type="text"
                            id="name"
                            className="mt-[10px]"
                            {...register("name")}
                          />
                          {errors.name && (
                            <p className="text-red-500 text-sm mt-1">
                              {errors.name.message}
                            </p>
                          )}
                        </div>
                        <div className="w-full lg:w-1/2">
                          <Label htmlFor="number">Number</Label>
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
                                className="custom-phone-input !mt-2.5"
                              />
                            )}
                          />
                          {errors["number"] && (
                            <p className="text-red-500 text-sm mt-1">
                              Invalid Phone
                            </p>
                          )}
                        </div>
                      </div>
                      <div className="col-span-12">
                        <Label htmlFor="email">Email</Label>
                        <Input
                          type="email"
                          id="email"
                          className="mt-[10px]"
                          {...register("email")}
                        />
                        {errors.email && (
                          <p className="text-red-500 text-sm mt-1">
                            {errors.email.message}
                          </p>
                        )}
                      </div>
                      <div className="col-span-12">
                        <Label htmlFor="message">Your Message</Label>
                        <Textarea
                          id="message"
                          className="mt-[10px] custom-scrollbar"
                          {...register("message")}
                        />
                        {errors.message && (
                          <p className="text-red-500 text-sm mt-1">
                            {errors.message.message}
                          </p>
                        )}
                      </div>
                      <div className="col-span-12 pt-[20px]">
                        <button
                          disabled={isLoading}
                          className={`text-white text-[16px] font-medium uppercase ${
                            isLoading
                              ? "bg-blue-400"
                              : "bg-primary hover:shadow-xl hover:bg-accent transition duration-300"
                          } w-full py-[16px] rounded-[20px] `}
                        >
                          {isLoading ? "Sending..." : "Send Message"}
                        </button>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-primary py-[60px] px-[20px] text-center max-lg:py-[40px]">
        <h2 className="text-white text-[65px] font-semibold leading-tight max-lg:text-[25px]">
          Want to digitize ? Here's how we work.
        </h2>
        <p className="text-white text-[22px] font-normal leading-tight mt-[10px] max-lg:text-[16px]">
          If you have questions, feel free to contact our expert for assistance.
        </p>
        <Link
          href="/user/order/create"
          className="inline-block text-[16px] font-bold uppercase text-primary bg-white py-[16px] px-[80px] rounded-full mt-[40px] shadow-[2px_5px_4.8px_0px_#0B55A6] hover:shadow-xl hover:scale-[1.1] transition duration-200 ease-out max-lg:px-[40px]"
        >
          Place your order Now
        </Link>
      </section>
    </div>
  );
}

export default ContactUs;
