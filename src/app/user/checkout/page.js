import CustomerSideBar from "../CustomerSideBar";
import CustomerCart from "./CustomerCheckout";

const page = () => {
  return (
    <div className="text-center py-3 lg:py-10 bg-[#F2F2F2] lg:flex items-start w-full">
      <CustomerSideBar  />
      <CustomerCart />
    </div>
  );
};

export default page;
