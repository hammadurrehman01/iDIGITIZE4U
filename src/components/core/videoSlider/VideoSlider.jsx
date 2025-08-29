"use client";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import TSlider from "react-slick";
import Testimonial from "@/app/reviews/Testimonial";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function Slider({ data }) {
  function SampleNextArrow(props) {
    const { className, style, onClick } = props;
    return (
      <button
        className="group w-10 h-10 absolute top-1/2 sm:right-0 -right-7 !bg-white hover:!bg-primary rounded-full border border-primary flex justify-center items-center"
        onClick={onClick}
      >
        <ArrowRight className="text-primary group-hover:text-white" />
      </button>
    );
  }

  function SamplePrevArrow(props) {
    const { className, style, onClick } = props;
    return (
      <button
        className="group w-10 h-10 absolute top-1/2 sm:-left-5 -left-7 !bg-white hover:!bg-primary rounded-full border border-primary flex justify-center items-center z-10"
        onClick={onClick}
      >
        <ArrowLeft className="text-primary group-hover:text-white" />
      </button>
    );
  }

  const settings = {
    nextArrow: <SampleNextArrow />,
    prevArrow: <SamplePrevArrow />,
    dots: false,
    arrows: true,
    infinite: true,
    speed: 1000,
    slidesToShow: 1,
    // autoplay: true,
    // autoplaySpeed: 3000,
    slidesToScroll: 1,
  };

  return (
    <div className="sm:px-0 px-5">
      <TSlider {...settings} className="relative">
        {data?.length > 0 &&
          data.map((item, i) => (
            <div key={i} className="sm:pr-4">
              <Testimonial {...item} />
            </div>
          ))}
      </TSlider>
    </div>
  );
}
