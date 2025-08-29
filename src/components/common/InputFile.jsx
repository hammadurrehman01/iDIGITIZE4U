import { Upload } from "lucide-react";
import React from "react";

const InputFile = ({ files, setFiles, setValue }) => {
  const handleFileChange = (e) => {
    if (!e.target.files) return;
    const selected = Array.from(e.target.files);

    const combined = [...files, ...selected];
    setFiles(combined);
    setValue("files", combined);
  };
  return (
    // <div>
    <label
      className={`${
        files?.length >= 20 ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
      }   lg:max-w-[285px] w-1/2 flex items-center justify-center gap-2 h-[50px] px-4 rounded-md bg-[#CAE3FF] text-sm font-medium text-black border border-[#C2E0FF]`}
    >
      <Upload size={20} />
      <span className="flex items-center gap-2">Choose Files</span>
      <input
        name="files"
        disabled={files?.length >= 20}
        type="file"
        multiple
        className="hidden"
        onChange={handleFileChange}
      />
    </label>
    // {/* </div> */}
  );
};

export default InputFile;
