"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation } from "swiper/modules";
import { Star } from "lucide-react";

import "swiper/css";
import "swiper/css/pagination";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import Image from "next/image";
import Link from "next/link";

export default function TestimonialSection({
  testimonial_one_name,
  testimonial_one_content,
  testimonial_two_name,
  testimonial_two_content,
  testimonial_three_name,
  testimonial_three_content,
}) {
  const testimonials = [
    {
      id: 1,
      name: testimonial_one_name,
      avatar: "/images/sam-almeida.png",
      rating: 5,
      content: testimonial_one_content,
      date: "15 Feb, 2023",
    },
    {
      id: 2,
      name: testimonial_two_name,
      avatar: "/images/jane-smith.png",
      rating: 5,
      content: testimonial_two_content,
      date: "10 Feb, 2023",
    },
    {
      id: 3,
      name: testimonial_three_name,
      avatar: "/images/john-doe.png",
      rating: 5,
      content: testimonial_three_content,
      date: "5 Feb, 2023",
    },
  ];
  const isDesktop = useMediaQuery("(min-width: 768px)");

  return (
    <section className="w-full bg-white py-10 md:py-16 ">
      <div className="container mx-auto px-4 md:px-[118px]">
        <h2
          className={`text-[#0066CC] lg:hidden text-2xl md:text-3xl font-bold text-center`}
        >
          People Say About Us
        </h2>
        <div className="flex lg:px-4 justify-between items-center mb-8 md:mb-10">
          <h2
            className={`text-[#0F5FB6] hidden lg:block text-[55px] font-bold text-center`}
          >
            Our Client Testimonials
          </h2>
          {isDesktop && (
            <Link href="/reviews" className="bg-[#0066CC] text-white px-6 lg:px-16 py-2 lg:py-4 rounded-full text-sm font-medium">
              View All Testimonials
            </Link>
          )}
        </div>

        <Swiper
          modules={[Pagination, Navigation]}
          spaceBetween={20}
          slidesPerView={1}
          pagination={{
            clickable: true,
            el: ".swiper-pagination",
            bulletClass: "swiper-pagination-bullet",
            bulletActiveClass: "swiper-pagination-bullet-active",
          }}
          className="testimonial-swiper"
        >
          {testimonials.map((testimonial) => (
            <SwiperSlide key={testimonial.id}>
              <div className="border border-gray-200 rounded-lg p-6 md:p-8">
                <Image
                  alt="quote-mark"
                  src="/images/services/quot-mark.svg"
                  width={60}
                  height={42}
                />
                <div className="flex mb-2">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Image
                      alt="star"
                      src="/images/services/star.svg"
                      width={20}
                      height={20}
                      key={i}
                    />
                  ))}
                </div>
                <p className="text-[#0066CC] text-sm md:text-base italic mb-4">
                  {testimonial.content}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Image
                      alt="dp"
                      src="/images/services/dp.svg"
                      width={36}
                      height={36}
                    />
                    <span className="text-[#0066CC] font-semibold">
                      {testimonial.name}
                    </span>
                  </div>
                  {isDesktop && (
                    <span className="text-[#0066CC] text-sm">
                      {testimonial.date}
                    </span>
                  )}
                </div>
              </div>
            </SwiperSlide>
          ))}
          <div className="swiper-pagination mt-6"></div>
        </Swiper>
      </div>
    </section>
  );
}
