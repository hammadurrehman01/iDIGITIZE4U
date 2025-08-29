import React from "react";
import { Suspense } from "react";
import OrderWrapper from "./orderWrapper";
import Loader from "@/components/core/Loader";

export const metadata = {
  title: "Order Detail",
};

async function page({ params }) {
  const resolvedParams = await params;
  return (
    <Suspense fallback={<Loader className="my-40" />}>
      <OrderWrapper params={resolvedParams} />
    </Suspense>
  );
}

export default page;
