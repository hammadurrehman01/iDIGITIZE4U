"use client";

import { Mail, Paperclip, X } from "lucide-react";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { usePathname } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";
import { useSelector } from "react-redux";
import { postQuotationMsg } from "@/services/(dashboard)/quotations";

const messageSchema = z.object({
  message: z.string().min(1, "Message is required"),
  attachments: z.any().optional(),
});

const MessageInput = ({ id, setReloadData, formName = "quotation" }) => {
  const pathname = usePathname();
  const customer = useSelector((state) => state?.auth?.customer);
  const pageName = pathname.split("/")[2];
  const [isLoading, setIsLoading] = useState();
  const [files, setFiles] = useState([]);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(messageSchema),
    defaultValues: {
      message: "",
      attachments: [],
    },
  });

  const handleFileChange = (e) => {
    const selectedFiles = Array.from(e.target.files);
    const totalFiles = [...files, ...selectedFiles].slice(0, 20); // limit 20 files
    setFiles(totalFiles);
    setValue("attachments", totalFiles);
  };

  const onSubmit = async (data) => {
    const formData = new FormData();
    formData.append("message", data?.message);
    files?.forEach((file) => {
      formData.append("files[]", file);
    });
    setIsLoading(true);
    try {
      const response = await postQuotationMsg(
        formName,
        id,
        formData,
        customer?.access_token
      );
      if (response.status) {
        reset();
        setFiles([]);
        setReloadData(true);
      } else {
        toast.error("There was an issue submitting your message.");
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsLoading(false);
    }
  };
  const handleRemove = (index) => {
    const updated = files.filter((_, i) => i !== index);
    setFiles(updated);
    setValue("attachments", updated);
  };

  return (
    <form className="mt-6 mb-6" onSubmit={handleSubmit(onSubmit)}>
      <div className="border rounded-lg shadow-sm bg-gray-50 mt-6 px-4 mx-4">
        <label className="block text-lg text-primary my-2 font-semibold">
          Enter your message
        </label>

        <div className="border rounded-xl bg-white">
          <textarea
            {...register("message")}
            rows="5"
            className="w-full resize-none p-4 border-b rounded-t-xl focus:outline-none focus:ring-2 focus:ring-blue-500 active::outline-none focus:border-none"
            placeholder="Enter here..."
          />
          {errors.message && (
            <p className="text-red-500 text-sm px-4 mt-1">
              {errors.message.message}
            </p>
          )}

          <div className="mt-4 pl-4 pb-4">
            <p className="text-sm text-gray-500 mb-2">
              Attachments{" "}
              <span className="text-gray-400 text-xs ml-1">{`${files.length}/20`}</span>
            </p>

            {files && files?.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-7 gap-3 mt-3 border-b border-[#E7E7E7] pb-4">
                {files?.map((file, i) => (
                  <div
                    key={file?.name + i}
                    className="max-w-40 border border-[#EBF0ED] rounded-[10px] p-2 relative"
                  >
                    <span
                      onClick={() => handleRemove(i)}
                      className="bg-black rounded-full w-5 h-5 flex items-center justify-center absolute top-2 right-2 z-10 cursor-pointer"
                    >
                      <X height={15} width={15} color="white" className="" />
                    </span>
                    {
                      <Image
                        // src={file?.url}
                        src={
                          file?.type.startsWith("image/")
                            ? URL.createObjectURL(file)
                            : "/images/file.svg"
                        }
                        height={62}
                        width={62}
                        className="w-full rounded-lg aspect-[25/20] object-contain"
                        alt="image"
                      />
                    }
                    <span className="text-sm text-[#6B6B6B] break-words text-center block">
                      {file?.name}
                    </span>
                  </div>
                ))}
              </div>
            )}
            {files && files?.length > 20 && (
              <p className="text-[#FC8181] text-[0.9rem] mt-1 text-left w-full">
                Maximum file limit is 20
              </p>
            )}
          </div>
        </div>

        <div className="flex justify-end py-4 items-center gap-3">
          <label className="whitespace-nowrap px-4 py-2 text-sm border rounded-md hover:bg-gray-100 flex items-center gap-1 text-[#AFAFAF] cursor-pointer">
            <Paperclip className="w-4 h-4" />
            Attach Files
            <input
              type="file"
              multiple
              className="hidden"
              onChange={handleFileChange}
            />
          </label>

          <button
            disabled={isLoading}
            type="submit"
            className="px-6 lg:px-14 py-2 bg-primary text-white font-medium rounded-md lg:mt-0 w-full lg:w-fit flex items-center justify-center gap-2"
          >
            <Mail />
            {isLoading ? "Sending" : "Send"}
          </button>
        </div>
      </div>
    </form>
  );
};

export default MessageInput;
