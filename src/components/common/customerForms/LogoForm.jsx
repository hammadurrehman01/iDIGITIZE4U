"use client";

import CustomDropdown from "@/components/ui/customDropdown";
import { convertToOption } from "@/helpers";
import { QuotationReturnTime } from "@/services/(dashboard)/quotations/embroidery-digitizing";
import {
  createLogoDesigning,
  QuotationBranding,
  QuotationSocialMediaChannel,
} from "@/services/(dashboard)/quotations/logo-designing";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery } from "@tanstack/react-query";
import { NotebookPen, ShoppingCart, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { z } from "zod";
import InputFile from "../InputFile";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { setTotalCart } from "@/slices/cartSlice";
import { FilePreview } from "./FilePreview";

const formSchema = z.object({
  designName: z.string().nonempty("Design name is required"),
  returnHours: z.number().min(1, "Return hours are required"),
  branding: z.array(z.number()).optional(),
  socialMedia: z.array(z.number()).optional(),
  instructions: z.string().optional(),
  files: z.any().optional(),
  uploaded_files: z.any().optional(),
});
const LogoForm = ({ pageName, formName, editData, tabInd }) => {
  const [files, setFiles] = useState([]);
  const [submitType, setSubmitType] = useState("");

  const [uploadedFiles, setUploadedFiles] = useState(editData?.uploaded_files);
  const [fileIds, setFileIds] = useState([]);
  const [showCartMsg, setShowCartMsg] = useState(false);
  const router = useRouter();
  const dispatch = useDispatch();
  const customer = useSelector((state) => state.auth.customer);
  const totalCartItems = useSelector((state) => state.cart.totalCart);

  const searhParams = useSearchParams();
  const params = useParams();
  const [isLoading, setIsLoading] = useState();
  const {
    setValue,
    register,
    control,
    handleSubmit,
    getValues,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(formSchema),
  });

  console.log("errors ->", errors);

  const { data: reTime } = useQuery({
    queryKey: ["QuotationReturnTime"],
    queryFn: () => QuotationReturnTime(customer?.access_token),
    // suspense: true,
    select: (e) => {
      return e.response ? convertToOption(e.response) : [];
    },
  });

  const { data: brandingOpt } = useQuery({
    queryKey: ["QuotationBranding"],
    queryFn: () => QuotationBranding(customer?.access_token),
    // suspense: true,
    select: (e) => {
      return e.response ? convertToOption(e.response) : [];
    },
  });

  const { data: socialOpt } = useQuery({
    queryKey: ["QuotationSocialMediaChannel"],
    queryFn: () => QuotationSocialMediaChannel(customer?.access_token),
    // suspense: true,
    select: (e) => {
      return e.response ? convertToOption(e.response) : [];
    },
  });

  const handleFileChange = (file) => {
    setFiles((prevFiles) => [...prevFiles, file]);
  };

  const handleRemove = (index) => {
    const updated = files.filter((_, i) => i !== index);
    setFiles(updated);
    setValue("files", updated);
  };

  useEffect(() => {
    if (editData && tabInd == searhParams.get("tab")) {
      reset({
        designName: editData.design_name,
        returnHours: editData.return_time_id?.value,
        branding: editData.brandings?.map((b) => b?.value),
        instructions: editData.instructions,
        socialMedia: editData.social_media_channels.map((s) => s?.value),
        files: [],
      });
    }
  }, [editData]);

  const onSubmit = async (data) => {
    const formData = new FormData();
    formData.append("website_id", 3);
    formData.append("customer_id", customer?.id);
    formData.append("design_name", data.designName);
    formData.append("return_time_id", data.returnHours);
    formData.append("additional_instructions", data.instructions || "");
    data.socialMedia?.forEach((soc) =>
      formData.append("social_media_channels[]", soc)
    );
    data.branding?.forEach((b) => formData.append("brandings[]", b));
    data.files?.forEach((file) => {
      formData.append("files[]", file);
    });
    if (params?.id) {
      data?.uploaded_files?.forEach((file) => {
        formData.append("deleted_files[]", file);
      });
    }

    try {
      setShowCartMsg(false);
      setIsLoading(true);
      if (params?.id) {
        const response = await createLogoDesigning(
          formName,
          formData,
          customer?.access_token,
          params?.id
        );
        if (response.data.status) {
          reset({
            designName: "",
            returnHours: "",
            branding: "",
            instructions: "",
            socialMedia: "",
            uploaded_files: [],
            files: [],
          });
          router.push("/user/cart");
        } else {
          toast.error("There was an issue submitting your message.");
        }
      } else {
        const response = await createLogoDesigning(
          formName,
          formData,
          customer?.access_token
        );
        if (response.data.status) {
          if (formName === "order" && submitType === "cart") {
            setShowCartMsg(true);
            dispatch(setTotalCart(response?.data?.response?.total_cart_items));
          } else if (formName === "order" && submitType === "checkout") {
            dispatch(setTotalCart(response?.data?.response?.total_cart_items));
            router.push("/user/checkout");
          } else {
            toast.success(response.data.message, { removeDelay: 1500 });
            router.push("/user/quote");
          }
        } else {
          toast.error("There was an issue submitting your message.");
        }
      }
    } catch (error) {
      console.error("error", error);
      toast.error(error.message);
    } finally {
      setSubmitType("");
      setIsLoading(false);
      reset();
      setFiles([]);
    }
  };

  function removeUploadedFile(id) {
    let result = uploadedFiles.filter((item, i) => item.id != id);
    setUploadedFiles(result);
    setFileIds([...fileIds, id]);
    reset({ ...getValues(), uploaded_files: [...fileIds, id] });
  }

  return (
    <div className="p-4">
      <form onSubmit={handleSubmit(onSubmit)}>
        {showCartMsg && formName === "order" && (
          <p
            id="cart-message"
            className="my-3 scroll-m-8 p-3 bg-primary/20 text-primary font-medium text-left rounded flex items-center justify-between"
          >
            <span>
              Your order has been added to cart,{" "}
              <Link className="underline" href="/user/cart">
                view cart
              </Link>
            </span>
            <button type="button" onClick={() => setShowCartMsg(false)}>
              <X />
            </button>
          </p>
        )}
        <div className="rounded-xl border p-6 space-y-6 bg-white">
          <div className="grid grid-cols-2 gap-6 w-full">
            <div className="w-full">
              <label className="text-left flex text-xs font-medium text-[#6B6B6B] mb-1">
                DESIGN NAME
              </label>
              <input
                {...register("designName")}
                type="text"
                className="w-full border border-[#6B6B6B] rounded-2xl h-[50px] px-3 text-sm outline-none"
              />
              {errors.designName && (
                <p className="text-red-500 text-xs mt-1 text-left">
                  {errors.designName.message}
                </p>
              )}
            </div>
            <div className="w-full">
              <label className="text-left flex text-xs font-medium text-[#6B6B6B] mb-1">
                RETURN HOURS
              </label>
              <Controller
                name="returnHours"
                control={control}
                render={({ field }) => (
                  <CustomDropdown
                    {...field}
                    selected={field.value}
                    onSelect={field.onChange}
                    options={reTime}
                  />
                )}
              />
              {errors.returnHours && (
                <p className="text-red-500 text-xs mt-1 text-left">
                  {errors.returnHours.message}
                </p>
              )}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-6">
            <div className="w-full">
              <label className="text-left flex text-xs font-medium text-[#6B6B6B] mb-1">
                SOCIAL MEDIA CHANNEL
              </label>
              <Controller
                name="socialMedia"
                control={control}
                render={({ field }) => (
                  <CustomDropdown
                    {...field}
                    multiSelect
                    selected={field.value}
                    onSelect={field.onChange}
                    options={socialOpt}
                  />
                )}
              />
            </div>
            <div className="w-full">
              <label className="text-left flex text-xs font-medium text-[#6B6B6B] mb-1">
                BRANDING
              </label>
              <Controller
                name="branding"
                control={control}
                render={({ field }) => (
                  <CustomDropdown
                    {...field}
                    multiSelect
                    selected={field.value}
                    onSelect={field.onChange}
                    options={brandingOpt}
                  />
                )}
              />
            </div>
          </div>
          {/* ADDITIONAL INSTRUCTION */}
          <div>
            <label className="flex items-center text-xs font-medium text-[#6B6B6B] mb-1">
              ADDITIONAL INSTRUCTION
            </label>
            <textarea
              {...register("instructions")}
              className="w-full border border-[#6B6B6B] rounded-2xl h-[150px] px-3 py-2 text-sm outline-none resize-none"
            />
          </div>
          <FilePreview
            handleRemove={handleRemove}
            removeUploadedFile={removeUploadedFile}
            files={files}
            uploadedFiles={uploadedFiles}
            key={"filePreview"}
          />
          <div className="flex items-center justify-between mt-6 gap-6">
            <InputFile files={files} setFiles={setFiles} setValue={setValue} />
            {/* Action Buttons */}
            <div className="flex flex-col justify-end lg:flex-row gap-2 lg:w-full w-1/2">
              {pageName !== "quote" ? (
                <>
                  {params?.id && editData ? (
                    <div>
                      <button
                        disabled={isLoading || (files && files?.length > 20)}
                        type="submit"
                        className={`lg:max-w-[391px] ml-auto w-full flex-1 py-3 lg:flex-none bg-black text-white text-sm font-medium px-6 h-[50px] rounded-[10px] flex items-center justify-center gap-2 ${
                          isLoading && "opacity-50"
                        }`}
                      >
                        {isLoading ? "Updating" : "Update"}
                      </button>
                    </div>
                  ) : (
                    <>
                      <div>
                        {totalCartItems > 0 ? (
                          <Link
                            type="button"
                            href={"/user/cart"}
                            className={`lg:max-w-[391px] ml-auto w-full flex-1 py-3 lg:flex-none bg-black text-white text-sm font-medium px-6 h-[50px] rounded-[10px] flex items-center justify-center gap-2`}
                          >
                            View Cart
                          </Link>
                        ) : (
                          <button
                            disabled={
                              isLoading || (files && files?.length > 20)
                            }
                            type="submit"
                            onClick={() => setSubmitType("checkout")}
                            className={`lg:max-w-[391px] ml-auto w-full flex-1 py-3 lg:flex-none bg-black text-white text-sm font-medium px-6 h-[50px] rounded-[10px] flex items-center justify-center gap-2 ${
                              isLoading && "opacity-50"
                            }`}
                          >
                            {isLoading ? "Submitting" : "Place Order"}
                          </button>
                        )}
                      </div>
                      <div>
                        <button
                          onClick={() => setSubmitType("cart")}
                          disabled={isLoading || (files && files?.length > 20)}
                          type="submit"
                          className={`lg:max-w-[391px] ml-auto w-full flex-1 py-3 lg:flex-none bg-black text-white text-sm font-medium px-6 h-[50px] rounded-[10px] flex items-center justify-center gap-2 ${
                            isLoading && "opacity-50"
                          }`}
                        >
                          <ShoppingCart size={20} />
                          {isLoading ? "Submitting" : "Add to Cart"}
                        </button>
                      </div>
                    </>
                  )}
                </>
              ) : (
                <button
                  disabled={isLoading || (files && files?.length > 20)}
                  type="submit"
                  className={`lg:max-w-[391px] ml-auto w-full flex-1 py-3 lg:flex-none bg-primary text-white text-sm font-medium px-6 h-[50px] rounded-[10px] flex items-center justify-center gap-2 ${
                    isLoading && "opacity-50"
                  }`}
                >
                  <NotebookPen size={20} />
                  {isLoading ? "Submitting" : "Quote"}
                </button>
              )}
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default LogoForm;
