"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";
import Image from "next/image";
import styles from "./Slider.module.css";
import StarsSvg from "@/assets/svg/stars-icon.svg";
import ArrowSvg from "@/assets/svg/arrow-btn-icon.svg";
import EllipseSvg from "@/assets/svg/b-ellipse.svg";
import CArrowSvg from "@/assets/svg/curved-arrow-icon.svg";
import { FaCheck } from "react-icons/fa";
import Link from "next/link";

const Slider = () => {
  return (
    <div className={styles.sliderWrapper}>
      <div className="absolute top-[150px] left-[50px] max-lg:top-[20px] max-lg:left-[10px] text-[#fff] z-[2]">
        <div data-aos="fade-right" className="relative pt-[40px] pl-[40px] max-lg:pl-[14px] max-lg:pt-[20px]">
          <Image
            alt="EllipseSvg"
            src={EllipseSvg}
            width={239}
            height={232}
            className="absolute top-0 left-0 z-[-1] max-lg:w-[99px] max-lg:h-[96px]"
          />
          <h1
            
            className="max-lg:max-w-[224px] text-[35px] max-lg:text-[15px] leading-tight font-plusJakartaSans max-w-[569px] mt-[20px] mb-[30px] max-lg:mt-[5px] max-lg:mb-[5px] font-extrabold capitalize"
          >
            Experience professional,
            <br />
            fast custom embroidery <br />
            digitizing services!
          </h1>
          <div className="flex justify-start items-center gap-x-[12px] max-md:hidden">
            <Image
              alt="star"
              src={StarsSvg}
              width={100}
              height={15}
              className="max-lg:w-[62px] max-lg:h-[10px]"
              style={{ width: "auto", height: "auto" }}
            />
            <span className="text-[16px] max-lg:text-[10px] font-medium">
              iDIGITIZE4U ONE YOUR STOP SOLUTION
            </span>
          </div>
          <div className="mt-[16px] flex flex-wrap gap-x-[16px] mb-[46px] max-lg:mb-[10px] max-lg:gap-[10px] max-lg:max-w-[280px] max-md:hidden">
            <span className="inline-flex items-center text-[16px] max-lg:text-[10px] font-bold uppercase font-plusJakartaSans gap-x-[3px] border border-white py-[6px] px-[20px] max-lg:px-[10px] rounded-full">
              <FaCheck color="#5AF33C" /> Shirt
            </span>
            <span className="inline-flex items-center text-[16px] max-lg:text-[10px] font-bold uppercase font-plusJakartaSans gap-x-[3px] border border-white py-[6px] px-[20px] max-lg:px-[10px] rounded-full">
              <FaCheck color="#5AF33C" /> Jackets
            </span>
            <span className="inline-flex items-center text-[16px] max-lg:text-[10px] font-bold uppercase font-plusJakartaSans gap-x-[3px] border border-white py-[6px] px-[20px] max-lg:px-[10px] rounded-full">
              <FaCheck color="#5AF33C" /> Left chest
            </span>
            <span className="inline-flex items-center text-[16px] max-lg:text-[10px] font-bold uppercase font-plusJakartaSans gap-x-[3px] border border-white py-[6px] px-[20px] max-lg:px-[10px] rounded-full">
              <FaCheck color="#5AF33C" /> Cap
            </span>
          </div>
          <div className="relative inline-block pr-[82px] max-md:mt-[10px]">
            <Link
              href="/user/order/create"
              className="inline-flex gap-x-[6px] items-center hover:scale-[1.1] transition duration-200 ease-out"
            >
              <span className="text-primary font-plusJakartaSans text-[16px] max-lg:text-[10px] font-bold bg-white py-[10px] px-[25px] rounded-full max-md:px-[16px] max-md:py-[8px]">
                ORDER NOW
              </span>
              <span>
                <Image
                  alt="ArrowSvg"
                  src={ArrowSvg}
                  width={52}
                  height={52}
                  className="max-lg:w-[40px] max-lg:h-[40px] max-md:hidden"
                />
              </span>
            </Link>
            <Image
              alt="CArrowSvg"
              src={CArrowSvg}
              width={82}
              height={82}
              className="absolute top-[-32px] right-[-3px] max-md:hidden"
            />
          </div>
        </div>
      </div>
      <Swiper
        className={`${styles.swiperContainer} banner-slider`}
        modules={[Pagination, Autoplay, EffectFade]}
        slidesPerView={1}
        effect="fade"
        pagination={{
          el: `.${styles.swiperPagination}`,
          clickable: true,
        }}
        loop={true}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        speed={2000}
      >
        <SwiperSlide className={styles.swiperSlide}>
          <div
            className={styles.img}
            style={{
              backgroundImage: "url(./images/banner1.jpg)",
            }}
          />
        </SwiperSlide>
        <SwiperSlide className={styles.swiperSlide}>
          <div
            className={styles.img}
            style={{
              backgroundImage: "url(./images/banner2.jpg)",
            }}
          />
        </SwiperSlide>
        <SwiperSlide className={styles.swiperSlide}>
          <div
            className={styles.img}
            style={{
              backgroundImage: "url(./images/banner3.jpg)",
            }}
          />
        </SwiperSlide>
        <div className={styles.swiperPagination}>12</div>
      </Swiper>
    </div>
  );
};

export default Slider;
