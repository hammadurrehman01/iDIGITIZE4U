import { stringEndsWithAny } from "@/helpers";
import { imageExtensions } from "@/lib/utils";
import { X } from "lucide-react";
import Image from "next/image";
import React from "react";

export const FilePreview = ({
  handleRemove,
  removeUploadedFile,
  files = [],
  uploadedFiles = [],
  errors = {},
}) => {
  return (
    <>
      <span className="text-[#6B6B6B] text-sm font-medium text-right w-fit block ml-auto mb-3">
        {`${files?.length}/20`}
      </span>
      {files && files?.length > 20 && (
        <p className="text-[#FC8181] text-[0.9rem] mt-1 text-left w-full">
          Maximum file limit is 20
        </p>
      )}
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
              <Image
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
              <span className="text-sm text-[#6B6B6B] break-words">
                {file?.name}
              </span>
            </div>
          ))}
        </div>
      )}
      {uploadedFiles && uploadedFiles?.length > 0 && (
        <>
          <p className="mb-4 font-medium text-base text-left">Uploaded Files</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-7 gap-3 mt-3 border-b border-[#E7E7E7] pb-4">
            {uploadedFiles?.map((file, i) => (
              <div
                key={file?.file_name + i}
                className="max-w-40 border border-[#EBF0ED] rounded-[10px] p-2 relative"
              >
                <span
                  onClick={() => removeUploadedFile(file?.id)}
                  className="bg-black rounded-full w-5 h-5 flex items-center justify-center absolute top-2 right-2 z-10 cursor-pointer"
                >
                  <X height={15} width={15} color="white" className="" />
                </span>
                <Image
                  src={
                    stringEndsWithAny(file?.file_name, imageExtensions)
                      ? file?.file_url
                      : "/images/file.svg"
                  }
                  height={120}
                  width={120}
                  className="w-full rounded-lg aspect-[25/20] object-contain"
                  alt="image"
                />
                <span className="text-sm text-[#6B6B6B] break-words">
                  {file?.file_name}
                </span>
              </div>
            ))}
          </div>
        </>
      )}{" "}
      {errors.files?.message && (
        <p className="text-red-500 text-xs mt-1 text-left">
          {errors.files.message === "Required"
            ? "Please select at least one file"
            : errors?.files?.message}
        </p>
      )}
    </>
  );
};
