"use client";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";
import React, { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css/thumbs";
import { FreeMode, Navigation, Thumbs } from "swiper/modules";
import Image from "next/image";
import FreeDesignImg from "@/assets/png/freedesign-img2.png";
import FreeDesignImgRest from "@/assets/svg/image-slider-rest.svg";

function FreeDesignSlider({ data }) {
  const [thumbsSwiper, setThumbsSwiper] = useState(null);

  return (
    <div className="frdg-slider-container">
      <Swiper
        style={{
          "--swiper-navigation-color": "#000",
          "--swiper-pagination-color": "#000",
        }}
        loop={true}
        spaceBetween={10}
        navigation={true}
        thumbs={{ swiper: thumbsSwiper }}
        modules={[FreeMode, Navigation, Thumbs]}
        className="frdg-slider1 max-w-[700px]  lg:h-auto  rounded-[4px] mx-auto"
      >
        {data.files.map((item, index) => (
          <SwiperSlide key={index}>
            <div className="">
              <Image src={item.url} width={700} height={482} alt={"img"} />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
      <Swiper
        onSwiper={setThumbsSwiper}
        loop={true}
        spaceBetween={15}
        slidesPerView={data.files.length}
        freeMode={true}
        watchSlidesProgress={true}
        modules={[FreeMode, Navigation, Thumbs]}
        className="frdg-slider2 py-[12px] mt-[20px]"
      >
        {data.files.map((item, index) => (
          <SwiperSlide key={index} className="!w-[100px]">
            <div className="w-[100px] h-[81px]">
              <Image
                src={item.url}
                width={700}
                height={482}
                alt={"img"}
                className="object-cover cursor-pointer w-full h-full rounded-[10px]"
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}

export default FreeDesignSlider;
