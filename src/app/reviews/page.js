import ReviewsPageWrapper from "./reviewsPageWrapper";
import { Suspense } from "react";
import Loader from "@/components/core/Loader";

export const metadata = {
  title: "Reviews",
  description: "Reviews Page",
};

const page = () => {
  const ratingCounts = {
    5: 236,
    4: 85,
    3: 40,
    2: 26,
    1: 13,
  };
  return (
    <Suspense
      fallback={
        <div className="my-40">
          <Loader />
        </div>
      }
    >
      <ReviewsPageWrapper />
    </Suspense>
  );
};

export default page;
