import Image from "next/image";

const CTASection = ({ className, detailPage, setIsModalOpen }) => {
  return (
    <>
      <div
        className={`flex flex-col lg:flex-row items-center gap-4 mt-4 lg:pl-7 pt-4 ${className}`}
      >
        <div className="flex items-center gap-3 lg:w-[80%]">
          <Image
            src="/user-dashboard/undraw_add-notes.svg"
            alt="Start Order"
            width={124}
            height={122}
            className="object-contain w-[71px] h-[70px] lg:h-[122px] lg:w-[124px]"
          />
          <div className="pl-2">
            <p className="font-bold text-primary text-[10px] lg:text-[26px]">
              Start Your Order Now
            </p>
            <p className="text-[10px] lg:text-xs text-black lg:mt-2">
              Don't Waste your Time reading this message ...
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-end gap-3 lg:border-l  lg:pl-[66px]">
          <button
            onClick={() => {
              setIsModalOpen(true);
            }}
            className={`flex items-center text-white whitespace-nowrap justify-center gap-[9px] bg-primary py-[14px] rounded-[10px] px-6 w-full`}
          >
            {detailPage === "quote" ? "Convert to order" : "Deliver Now"}
          </button>
        </div>
      </div>
    </>
  );
};

export default CTASection;
