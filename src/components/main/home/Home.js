"use client";

import React from "react";
import Banner from "./banner/Banner";
import HowWork from "./howWork/HowWork";
import ChooseUs from "./chooseUs/ChooseUs";
import PlaceOrder from "./placeOrder/PlaceOrder";
import Portfolio from "./portfolio/Portfolio";
import Services from "./services/Services";
import ProcessSteps from "./processSteps/ProcessSteps";
import Testimonials from "./testimonials/Testimonials";
import Blogs from "./blogs/Blogs";
import CustomPricing from "@/components/services/common/CustomPricing";
import { useQuery } from "@tanstack/react-query";
import { getHome } from "@/services";

function Home() {
  const { data, isFetching } = useQuery({
    queryKey: ["getHome"],
    queryFn: () => getHome(),
  });

  return (
    <div>
      <Banner />
      <HowWork />
      <PlaceOrder />
      <Services />
      <ChooseUs />
      {!isFetching && <Portfolio data={data?.response?.galleries} />}
      <PlaceOrder />
      {!isFetching && <CustomPricing data={data?.response?.pricings} />}
      <ProcessSteps />
      <Testimonials data={data?.response?.reviews} />
      <PlaceOrder />
      {!isFetching && <Blogs blogs={data?.response?.blogs} />}
    </div>
  );
}

export default Home;
