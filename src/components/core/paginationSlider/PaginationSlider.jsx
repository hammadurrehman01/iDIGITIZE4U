"use client";
import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

function PaginationSlider({
  children,
  cursor,
  perView,
  space,
  repeat,
  auto,
  freemode,
  breakpoints,
}) {
  return (
    <div className="mx-auto relative">
      <Swiper
        grabCursor={cursor}
        slidesPerView={perView}
        spaceBetween={space}
        loop={repeat}
        autoplay={auto}
        freeMode={freemode}
        breakpoints={breakpoints}
        pagination={true}
        modules={[Pagination, Autoplay]}
        className="px-[16px] pt-[20px] pb-[20px]"
      >
        {children &&
          children?.map((item, i) => <SwiperSlide key={i}>{item}</SwiperSlide>)}
      </Swiper>
    </div>
  );
}

export default PaginationSlider;
