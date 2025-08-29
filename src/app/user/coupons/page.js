import { Suspense } from "react";
import CustomerSideBar from "../CustomerSideBar";
import Loader from "@/components/core/Loader";
import CouponWrapper from "@/app/user/coupons/couponWrapper";

const page = () => {
  return (
    <Suspense
      fallback={
        <div className="my-40">
          <Loader />
        </div>
      }
    >
      <CouponWrapper />
    </Suspense>
  );
};

export default page;
