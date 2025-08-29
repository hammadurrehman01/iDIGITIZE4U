import Image from "next/image";
import React from "react";

const DesignNameSearch = ({ className, setShQuery }) => {
  return (
    <div
      className={`flex items-center gap-2 bg-[#F7F7F7] rounded-lg px-[23px] py-[17px] mt-3 xl:mt-0 w-full flex-0 ${className}`}
    >
      <Image
        src="/user-dashboard/search.svg"
        alt="icon"
        height={20}
        width={20}
      />
      <input
        onChange={(e) => setShQuery(e?.target?.value)}
        type="text"
        placeholder="Search Design Name"
        className="bg-transparent active:outline-none focus:outline-none w-full"
      />
    </div>
  );
};

export default DesignNameSearch;
