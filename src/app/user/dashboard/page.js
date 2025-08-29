import { Suspense } from "react";
import DashboardWrapper from "./DashboardWrapper";
import Loader from "@/components/core/Loader";

export const metadata = {
  title: "Dashboard",
};
const page = async () => {
  return (
    <Suspense
      fallback={
        <div className="my-40">
          <Loader />
        </div>
      }
    >
      <DashboardWrapper />
    </Suspense>
  );
};

export default page;
