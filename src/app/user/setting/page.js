import CustomerSideBar from "../CustomerSideBar";
import CustomerSetting from "./CustomerSetting";

const page = () => {
  return (
    <div className="text-center py-10 bg-[#F2F2F2] lg:flex items-start w-full">
      <CustomerSideBar defaultValue="8" />
      <CustomerSetting />
    </div>
  );
};

export default page;
