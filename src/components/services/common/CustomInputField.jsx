import React from "react";

const CustomInputField = ({ label, name, type, className }) => {
  return (
    <div className="flex flex-col w-full">
      <label
        className={`${className} text-[15px] font-medium text-white mt-[11px]`}
        htmlFor={name}
      >
        {label}
      </label>
      <input
        type={type}
        id={name}
        className="border border-1 px-4 border-black rounded-[15px]  mt-[11px] py-3"
      />
    </div>
  );
};

export default CustomInputField;
