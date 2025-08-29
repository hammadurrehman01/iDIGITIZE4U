"use client";

import BannerImg from "@/assets/webp/blog-detail.webp";
import BlogCard from "@/components/core/blogCard/BlogCard";
import BlogSidebar from "@/components/core/blogCategories/blogSidebar";
import BlogTableContent from "@/components/core/BlogTableContent/BlogTableContent";
import BlogsTags from "@/components/core/blogTags/BlogTags";
import Loader from "@/components/core/Loader";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/primaryAccordion";
import useBlogsDetails from "@/hooks/blogs/useBlogDetails";
import useBlogsCategories from "@/hooks/blogs/useBlogsCategories";
import useBlogsTags from "@/hooks/blogs/useBlogsTags";
import { BASE_URL } from "@/lib/environments";
import { convertToSlug, removeInlineStyles } from "@/lib/utils";
import { shareBlog } from "@/services/(blogs)/shareBlog";
import Image from "next/image";
import Link from "next/link";
import { FaFacebook, FaLinkedinIn, FaPinterest } from "react-icons/fa";
import { FaRegUser, FaXTwitter } from "react-icons/fa6";
import { FiCalendar } from "react-icons/fi";
import { GoArrowRight } from "react-icons/go";
import { Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

function Detail({ slug }) {
  const { blog } = useBlogsDetails(slug);
  const { categories } = useBlogsCategories();
  const { tags } = useBlogsTags();

  const handleShareBlog = async () => await shareBlog(slug);

  return (
    <>
      {!blog ? (
        <Loader className="py-24" />
      ) : (
        <div>
          <section className="bg-[#CFE1F5] overflow-hidden">
            <div className="flex justify-start pt-[30px] max-lg:justify-center max-lg:py-[40px]">
              <Image
                alt="Blog & Resources"
                src={BannerImg}
                width={566}
                height={366}
                className="max-xl:w-[400px] max-lg:hidden"
              />
              <div className="max-w-[800px] ml-[80px] mt-[80px] max-2xl:ml-[60px] max-xl:mt-[30px] max-lg:mt-0 max-lg:ml-0 max-lg:text-center max-lg:px-[20px]">
                <h1 className="text-[40px] text-black font-semibold capitalize leading-tight mb-[5px] max-xl:text-[25px]">
                  {blog?.title}
                </h1>
                <div className="flex justify-start items-center gap-2 max-lg:justify-center mt-[20px]">
                  <span className="inline-flex items-center text-[18px] text-black font-medium gap-[10px] max-lg:text-[14px]">
                    <FaRegUser className="text-[#0E6ACE]" />{" "}
                    <Link
                      href={`/author/${convertToSlug(blog?.blog_author?.name)}`}
                    >
                      {blog?.blog_author?.name}
                    </Link>
                  </span>
                  <span className="inline-flex items-center text-[18px] text-black font-medium gap-[10px] max-lg:text-[14px]">
                    /
                  </span>
                  <span className="inline-flex items-center text-[18px] text-black font-medium gap-[10px] max-lg:text-[14px]">
                    <Link
                      href={`/category/${convertToSlug(
                        blog?.blog_category?.name
                      )}`}
                    >
                      {blog?.blog_category?.name}
                    </Link>
                  </span>
                  <span className="inline-flex items-center text-[18px] text-black font-medium gap-[10px] max-lg:text-[14px]">
                    /
                  </span>
                  <span className="inline-flex items-center text-[18px] text-black font-medium gap-[10px] max-lg:text-[14px]">
                    <FiCalendar className="text-[#0E6ACE]" /> {blog?.date}
                  </span>
                </div>
              </div>
            </div>
          </section>
          <div className="max-w-[1400px] mx-auto px-[10px] pt-[20px] pb-[50px] max-lg:py-[30px]">
            <div className="mt-[32px] max-lg:mt-0">
              <div>
                <div className="grid grid-cols-12 gap-[20px]">
                  <div className="col-span-3 max-lg:col-span-12">
                    <div className="border-[1px] border-black px-[24px] py-[30px] rounded-[20px] max-lg:py-[12px]">
                      <BlogSidebar categories={categories} />
                    </div>
                    <BlogsTags tags={tags} />
                    <div className="mt-[20px] bg-primary px-[20px] py-[40px] rounded-[10px] max-lg:hidden">
                      <p className="text-[20px] text-white font-semibold text-center">
                        Subscribe Now!
                      </p>
                      <p className="text-[14px] text-white font-normal text-center mt-[10px]">
                        Receive daily updates and much more
                      </p>
                      <div className="mt-[10px]">
                        <Label
                          htmlFor="email"
                          className="text-[15px] text-white font-bold leading-normal"
                        >
                          Email*
                        </Label>
                        <div className="relative mt-[10px]">
                          <Input
                            type="email"
                            id="email"
                            className="pr-[55px] w-full border-white bg-[#FFFFFF17]"
                          />
                          <button className="absolute right-0 top-0 w-[50px] h-[50px] bg-black rounded-[20px] z-10 hover:shadow-xl transition-all">
                            <GoArrowRight
                              color="#fff"
                              size={30}
                              className="mx-auto z-0"
                            />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-span-9 max-lg:col-span-12 relative z-30">
                    <div>
                      <div className=" flex flex-col lg:flex-row items-center gap-7">
                        <div className=" flex justify-start items-center flex-wrap text-nowrap gap-[10px] max-md:overflow-x-auto max-md:flex-nowrap">
                          {blog?.tags &&
                            tags?.length > 0 &&
                            tags?.map((tag) => (
                              <Link
                                key={tag?.id}
                                href={`/tag/${convertToSlug(tag?.name)}`}
                                className="bg-[#CFE1F5] text-[16px] text-primary font-normal px-[20px] py-[10px] rounded-full hover:shadow-xl transition-all"
                              >
                                {tag?.name}
                              </Link>
                            ))}
                        </div>
                      </div>
                      <div className="overflow-hidden relative mt-6">
                        <Image
                          src={blog?.image_url}
                          alt={blog?.image_alt_text}
                          width={1060}
                          height={635}
                        />
                        <div className="absolute top-[30px] right-[30px] max-lg:right-[10px] max-lg:top-[10px]">
                          <a
                            onClick={handleShareBlog}
                            target="_blank"
                            href={`https://www.facebook.com/sharer/sharer.php?u=${BASE_URL}/blog/${slug}`}
                            className="w-[30px] h-[30px] flex justify-center items-center bg-primary rounded-full text-white hover:bg-accent transition-all mb-[10px]"
                          >
                            <FaFacebook className="text-[16px]" />
                          </a>
                          <a
                            onClick={handleShareBlog}
                            target="_blank"
                            href={`https://twitter.com/intent/tweet?text=${blog.title}&url=${BASE_URL}/${slug}`}
                            className="w-[30px] h-[30px] flex justify-center items-center bg-primary rounded-full text-white hover:bg-accent transition-all mb-[10px]"
                          >
                            <FaXTwitter className="text-[14px]" />
                          </a>
                          <a
                            onClick={handleShareBlog}
                            target="_blank"
                            href={`https://pinterest.com/pin/create/button/?url=${BASE_URL}/${slug}`}
                            className="w-[30px] h-[30px] flex justify-center items-center bg-primary rounded-full text-white hover:bg-accent transition-all mb-[10px]"
                          >
                            <FaPinterest className="text-[16px]" />
                          </a>
                        </div>
                      </div>
                      <p
                        className="text-[22px] text-black font-normal leading-[45px] text-center py-[15px] max-lg:text-[18px] max-lg:leading-normal !font-plusJakartaSans"
                        id="blog_detail_description"
                        dangerouslySetInnerHTML={{
                          __html: removeInlineStyles(blog?.description),
                        }}
                      />
                      <BlogTableContent content={blog?.table_of_contents} />
                      <p
                        className="text-[22px] text-black font-normal leading-[45px] text-center py-[15px] max-lg:text-[18px] max-lg:leading-normal"
                        id="blog_detail_content"
                        dangerouslySetInnerHTML={{
                          __html: removeInlineStyles(blog?.content),
                        }}
                      />

                      <div
                        className="border border-1 border-primary pl-[35px] pt-10 pb-6 pr-12"
                        id="blog-faq"
                      >
                        {blog && blog?.faqs && blog?.faqs?.length > 0 && (
                          <>
                            <h2 className="text-center lg:text-left text-[20px] lg:text-[35px] text-black font-bold leading-tight mb-[20px]">
                              Frequently Asked Questions
                            </h2>
                            <Accordion
                              type="single"
                              collapsible
                              className="w-full"
                            >
                              {blog?.faqs?.map((item, faqIndex) => (
                                <AccordionItem
                                  key={faqIndex}
                                  value={`item-${faqIndex}`}
                                >
                                  <AccordionTrigger>
                                    <h3>{item.question}</h3>
                                  </AccordionTrigger>
                                  <AccordionContent>
                                    <p className="text-[14px] text-[#777] leading-[26px]">
                                      {item.answer}
                                    </p>
                                  </AccordionContent>
                                </AccordionItem>
                              ))}
                            </Accordion>
                          </>
                        )}
                      </div>
                      <div className="py-[40px] px-[10px] border-[1px] border-black mt-[40px]">
                        <div className="max-w-[950px] mx-auto">
                          <h2 className="text-black text-[20px] font-bold italic mb-[10px]">
                            Author
                          </h2>
                          <h3 className="text-[#0E6ACE] text-[36px] font-semibold max-lg:text-[24px]">
                            <Link
                              href={`/author/${convertToSlug(
                                blog?.blog_author?.name
                              )}`}
                            >
                              {blog?.blog_author?.name}
                            </Link>
                          </h3>
                          <p className="text-[#061E38] text-[22px] font-semibold max-lg:text-[24px]">
                            {blog?.blog_author?.designation}
                          </p>
                          <p className="text-[#000000CC] text-base font-normal mt-[8px]">
                            {blog?.blog_author?.short_description}
                          </p>
                          <div className="flex justify-end items-center gap-[20px] mt-[20px]">
                            <a
                              target="_blank"
                              href={blog?.blog_author?.facebook_url}
                              className="w-[30px] h-[30px] flex justify-center items-center border border-black rounded-full text-black"
                            >
                              <FaFacebook className="text-[16px]" />
                            </a>
                            <a
                              target="_blank"
                              href={blog?.blog_author?.twitter_url}
                              className="w-[30px] h-[30px] flex justify-center items-center border border-black rounded-full text-black"
                            >
                              <FaXTwitter className="text-[16px]" />
                            </a>
                            <a
                              target="_blank"
                              href={blog?.blog_author?.linkedin_url}
                              className="w-[30px] h-[30px] flex justify-center items-center border border-black rounded-full text-black"
                            >
                              <FaLinkedinIn className="text-[16px]" />
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>

                    <section className="relative z-10 mt-7 r_blog_section">
                      <h2 className="text-black text-[60px] font-semibold leading-tight mb-[10px] max-lg:text-[25px]">
                        Recent Blogs
                      </h2>
                      <Swiper
                        modules={[Navigation]}
                        spaceBetween={20}
                        slidesPerView={2.2}
                        wrapperClass="!inline-flex items-center"
                        breakpoints={{
                          0: {
                            slidesPerView: 1,
                          },
                          768: {
                            slidesPerView: 2,
                          },
                        }}
                      >
                        {blog?.recent_blogs?.map((r_blog) => (
                          <SwiperSlide key={r_blog.id}>
                            <BlogCard isRecentBlogs={true} blog={r_blog} />
                          </SwiperSlide>
                        ))}
                        {/* <div className="swiper-pagination mt-6"></div> */}
                      </Swiper>
                    </section>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Detail;
