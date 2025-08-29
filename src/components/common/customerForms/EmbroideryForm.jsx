"use client";

import CustomDropdown from "@/components/ui/customDropdown";
import { convertToOption, valuesToArray } from "@/helpers";
import {
  createEmroideryDigitizing,
  QuotationLocation,
  QuotationReturnTime,
  QuotationUnit,
} from "@/services/(dashboard)/quotations/embroidery-digitizing";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery } from "@tanstack/react-query";
import { NotebookPen, ShoppingCart, Upload, X } from "lucide-react";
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

const EmbroideryForm = ({ pageName, formName, editData, tabInd }) => {
  const [files, setFiles] = useState([]);
  const [submitType, setSubmitType] = useState("");
  const [uploadedFiles, setUploadedFiles] = useState(editData?.uploaded_files);
  const formSchema = z.object({
    designName: z.string().nonempty("Design name is required"),
    returnHours: z.number().min(1, "Return hours are required"),
    width: z.string().optional(),
    height: z.string().optional(),
    unit: z.number().optional(),
    location: z.array(z.number()).nonempty("Location is required"),
    format: z.array(z.string()).nonempty("Format is required"),
    otherFormats: z.array(z.string()).optional(),
    instructions: z.string().optional(),
    files:
      uploadedFiles && uploadedFiles?.length > 0
        ? z.any().optional()
        : z
            .array(z.instanceof(File))
            .nonempty("Please select at least one file"),
    uploaded_files: z.any().optional(),
  });
  const [fileIds, setFileIds] = useState([]);
  const params = useParams();
  const searhParams = useSearchParams();
  const router = useRouter();
  const [showCartMsg, setShowCartMsg] = useState(false);
  const [input, setInput] = useState("");
  const [tags, setTags] = useState([]);
  const dispatch = useDispatch();

  const handleKeyDown = (e) => {
    if ((e.key === " " || e.key === "Enter") && input.trim() !== "") {
      e.preventDefault();

      if (!tags.includes(input.trim())) {
        const newTags = [...tags, input.trim()];
        setTags(newTags);
        setValue("otherFormats", newTags); // update form field
      }

      setInput(""); // clear input
    }
  };

  const removeTag = (index) => {
    const newTags = tags.filter((_, i) => i !== index);
    setTags(newTags);
    setValue("otherFormats", newTags); // update form field
  };

  const customer = useSelector((state) => state.auth.customer);
  const totalCartItems = useSelector((state) => state.cart.totalCart);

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
  console.log("errors -->", errors);

  const { data: reTime } = useQuery({
    queryKey: ["QuotationReturnTime"],
    queryFn: () => QuotationReturnTime(customer?.access_token),
    // suspense: true,
    select: (e) => {
      return e.response ? convertToOption(e.response) : [];
    },
  });

  const { data: unitsOpt } = useQuery({
    queryKey: ["QuotationUnit"],
    queryFn: () => QuotationUnit(customer?.access_token),
    // suspense: true,
    select: (e) => {
      return e.response ? convertToOption(e.response) : [];
    },
  });

  const { data: locationOpt } = useQuery({
    queryKey: ["QuotationLocation"],
    queryFn: () => QuotationLocation(customer?.access_token),
    // suspense: true,
    select: (e) => {
      return e.response ? convertToOption(e.response) : [];
    },
  });

  useEffect(() => {
    if (editData && tabInd == searhParams.get("tab")) {
      setTags(editData?.other_formats?.map((o) => o?.value));
      setValue("otherFormats", tags);
      reset({
        designName: editData?.design_name,
        ord_em_color: editData?.no_of_colors,
        returnHours: editData?.return_time_id?.value,
        width: editData?.width ?? "",
        height: editData?.height ?? "",
        unit: editData?.unit_id?.value,
        location: editData?.embroidery_locations?.map((emb) => emb?.value),
        format: editData?.file_formats?.map((fmt) => fmt?.value),
        instructions: editData?.instructions ?? "",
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
    formData.append("width", data.width);
    formData.append("height", data.height);
    if (data?.unit) {
      formData.append("unit_id", data.unit);
    }
    formData.append("additional_instructions", data.instructions || "");

    data.location?.forEach((loc) =>
      formData.append("embroidery_locations[]", loc)
    );
    tags.forEach((tag) => {
      formData.append("other_formats[]", tag);
    });
    data.format?.forEach((fmt) => formData.append("formats[]", fmt));

    data.files?.forEach((file) => {
      formData.append("files[]", file);
    });

    if (params?.id && editData) {
      data?.uploaded_files?.forEach((file) => {
        formData.append("deleted_files[]", file);
      });
    }

    try {
      if (params?.id && editData) {
        setIsLoading(true);
        const response = await createEmroideryDigitizing(
          formName,
          formData,
          customer?.access_token,
          params?.id
        );
        if (response?.data?.status) {
          reset({
            designName: "",
            ord_em_color: "",
            returnHours: "",
            width: "",
            height: "",
            unit: "",
            location: "",
            format: "",
            otherFormats: "",
            instructions: "",
            files: [],
          });
          setTags([]);
          setInput("");
          setFiles([]);
          setUploadedFiles([]);
          router?.push("/user/cart");
        }
      } else {
        setShowCartMsg(false);
        setIsLoading(true);
        const response = await createEmroideryDigitizing(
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
      reset();
      setIsLoading(false);
      setTags([]);
      setInput("");
      setFiles([]);
    }
  };

  const handleRemove = (index) => {
    const updated = files.filter((_, i) => i !== index);
    setFiles(updated);
    setValue("files", updated);
  };

  const format_options = [
    {
      label: "DST",
      value: "dst",
    },
    {
      label: "EMB",
      value: "emb",
    },
    {
      label: "EXP",
      value: "exp",
    },
    {
      label: "PES",
      value: "pes",
    },
    {
      label: "VP3",
      value: "vp3",
    },
  ];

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
                placeholder="Design Name"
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
          <div className="grid grid-cols-3 gap-6">
            <div className="flex-1">
              <label className="text-left flex text-xs font-medium text-[#6B6B6B] mb-1">
                WIDTH
              </label>
              <input
                {...register("width")}
                type="text"
                className="w-full border border-[#6B6B6B] rounded-2xl h-[50px] px-3 text-sm outline-none"
              />
            </div>
            <div className="flex-1">
              <label className="text-left flex text-xs font-medium text-[#6B6B6B] mb-1">
                HEIGHT
              </label>
              <input
                {...register("height")}
                type="text"
                className="w-full border border-[#6B6B6B] rounded-2xl h-[50px] px-3 text-sm outline-none"
              />
            </div>
            <div className="w-full lg:w-auto lg:flex-0">
              <label className="text-left flex text-xs font-medium text-[#6B6B6B] mb-1 uppercase">
                SELECT UNITS
              </label>
              <Controller
                name="unit"
                control={control}
                render={({ field }) => (
                  <CustomDropdown
                    {...field}
                    selected={field.value}
                    onSelect={field.onChange}
                    options={unitsOpt}
                  />
                )}
              />
            </div>
          </div>
          <div>
            <label className="text-left flex text-xs font-medium text-[#6B6B6B] mb-1">
              SELECT LOCATION
            </label>
            <Controller
              name="location"
              control={control}
              render={({ field }) => (
                <CustomDropdown
                  {...field}
                  multiSelect
                  selected={field.value}
                  onSelect={field.onChange}
                  options={locationOpt}
                />
              )}
            />
            {errors.location && (
              <p className="text-red-500 text-xs mt-1 text-left">
                {errors.location.message}
              </p>
            )}
          </div>
          <div className="grid grid-cols-2 gap-6">
            <div className="w-full lg:w-auto lg:flex-0">
              <label className="text-left flex text-xs font-medium text-[#6B6B6B] mb-1">
                SELECT FORMATS
              </label>
              <Controller
                name="format"
                control={control}
                render={({ field }) => (
                  <CustomDropdown
                    {...field}
                    multiSelect
                    selected={field.value}
                    onSelect={field.onChange}
                    options={format_options}
                  />
                )}
              />
              {errors.format && (
                <p className="text-red-500 text-xs mt-1 text-left">
                  {errors.format.message}
                </p>
              )}
            </div>
            {/* <div className="">
              <label className="flex items-center gap-2 text-sm text-[#6B6B6B] mb-1">
                OTHER FORMATS
              </label>
              <input
                {...register("otherFormats")}
                type="text"
                className="border border-[#6B6B6B] rounded-2xl h-[50px] px-3 text-sm w-full"
              />
            </div> */}
            <div className="">
              <label className="flex items-center gap-2 text-sm text-[#6B6B6B] mb-1">
                OTHER FORMATS
              </label>

              <div className="border border-[#6B6B6B] rounded-2xl p-2 flex flex-wrap gap-2 min-h-[50px]">
                {tags.map((tag, index) => (
                  <div
                    key={index}
                    className="bg-gray-200 text-sm px-3 py-1 rounded-full flex items-center gap-1"
                  >
                    {tag}
                    <button
                      type="button"
                      className="text-primary hover:primary"
                      onClick={() => removeTag(index)}
                    >
                      &times;
                    </button>
                  </div>
                ))}
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  // placeholder="Type and press Enter"
                  className="flex-grow outline-none text-sm min-w-[100px]"
                />
              </div>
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
            errors={errors}
            handleRemove={handleRemove}
            removeUploadedFile={removeUploadedFile}
            files={files}
            uploadedFiles={uploadedFiles}
            key={"filePreview"}
          />
          <div className="flex items-center justify-between mt-6 gap-6 w-full">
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

export default EmbroideryForm;
