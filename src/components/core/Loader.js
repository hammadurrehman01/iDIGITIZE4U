import React from "react";

const Loader = ({ className }) => {
  return (
    <span className={`${className} flex justify-center items-center`}>
      <div className="loader" />
    </span>
  );
};

export default Loader;
