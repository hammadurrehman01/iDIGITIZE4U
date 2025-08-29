import { Loader2 } from "lucide-react";
import React from "react";

const CustomLoader = ({ text }) => {
  return (
    <div className="flex items-center justify-center gap-2">
      <Loader2 className="animate-spin" />
      {text}
    </div>
  );
};

export default CustomLoader;
