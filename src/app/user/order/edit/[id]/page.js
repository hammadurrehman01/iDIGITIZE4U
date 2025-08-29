import React from "react";
import { Suspense } from "react";
import Loader from "@/components/core/Loader";
import EditWrapper from "./editWrapper";

export const metadata = {
  title: "Order Edit",
};

async function page({ params }) {
  const resolvedparams = await params;
  return (
    <Suspense
      fallback={
        <div className="my-40">
          <Loader />
        </div>
      }
    >
      <EditWrapper params={resolvedparams} />
    </Suspense>
  );
}

export default page;
