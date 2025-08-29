import React from "react";
import { Suspense } from "react";
import Loader from "@/components/core/Loader";
import QuotationWrapper from "./quotationWrapper";

export const metadata = {
  title: "Quotation Detail",
};

async function QuoteDetail({ params }) {
  const resolvedParams = await params;
  return (
    <Suspense
      fallback={
        <div className="h-screen relative">
          <Loader className="my-auto h-20 absolute top-[40%] -translate-x-1/2 -translate-y-1/2 left-1/2" />
        </div>
      }
    >
      {resolvedParams && <QuotationWrapper params={resolvedParams} />}
    </Suspense>
  );
}

export default QuoteDetail;
