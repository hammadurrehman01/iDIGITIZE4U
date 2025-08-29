import Image from "next/image";

const TopHeading = ({ text, setIsSidebarOpen }) => {
  return (
    <div className="flex items-center gap-[18px]">
      <div
        onClick={() => setIsSidebarOpen(true)}
        className="lg:hidden bg-gradient-to-r from-[#0E6ACE] to-[#004188] py-[14px] w-[48px] rounded-full flex items-center justify-center h-[48px]"
      >
        <Image
          src="/user-dashboard/dashboard-icon.svg"
          alt="icon"
          height={20}
          width={20}
        />
      </div>
      <p className="text-left text-[25px] lg:text-black text-primary font-bold">
        {text}
      </p>
    </div>
  );
};

export default TopHeading;
