import React from "react";

const ShowSampleBoxButton = ({ handleHover, handleLeave, className }) => {
  return (
    <div
      onMouseOver={handleHover}
      onMouseLeave={handleLeave}
      className={`${className} hidden lg:flex items-center justify-center absolute cursor-pointer `}
    >
      <div className="border border-1 border-primary w-[35px] h-[35px] rounded-full"></div>
      <div className="bg-primary absolute  w-[18px] h-[18px] rounded-full"></div>
    </div>
  );
};

export default ShowSampleBoxButton;
