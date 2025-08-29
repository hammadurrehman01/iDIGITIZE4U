"use client";

import ReviewIcon from "@/assets/svg/review-icon.svg";
import CustomPagination from "@/components/core/customPagination/CustomPagination";
import FreeDesignCard from "@/components/core/freeDesignCard/FreeDesignCard";
import FreeDesignSlider from "@/components/core/freeDesignSlider/FreeDesignSlider";
import Loader from "@/components/core/Loader";
import CustomLoader from "@/components/core/loader/CustomLoader";
import StarRating from "@/components/core/StarRating/StarRating";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import useFreeDesignDetails from "@/hooks/freeDesign/useFreeDesignDetails";
import useFreeDesignDownload from "@/hooks/freeDesign/useFreeDesignDownload";
import useFreeDesignReviews from "@/hooks/freeDesign/useFreeDesignReviews";
import { BASE_URL } from "@/lib/environments";
import { getRelativeTime } from "@/lib/utils";
import { shareFreeDesign } from "@/services/(freedesign)/shareFreeDesign";
import { writeReview } from "@/services/(freedesign)/writeReview";
import { schema } from "@/validations/review";
import { zodResolver } from "@hookform/resolvers/zod";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { FaFacebook, FaPinterest, FaStar } from "react-icons/fa";
import { FaArrowRight, FaXTwitter } from "react-icons/fa6";
import { FiDownload } from "react-icons/fi";
import { RxCrossCircled } from "react-icons/rx";
import { useSelector } from "react-redux";

function Detail({ slug }) {
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [rating, setRating] = useState(1);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [customerTempReview, setCustomerTempReview] = useState({
    rating,
    text: "",
  });
  const [customerReviewDetailsInLS, setCustomerReviewDetailsInLS] =
    useState(null);

  const customer = useSelector((state) => state.auth.customer);

  const { freeDesign } = useFreeDesignDetails(slug);

  const { reviews } = useFreeDesignReviews(slug, 1);

  const { data } = useFreeDesignDownload(slug, customer?.access_token);

  const handleDownload = async () => {
    if (!data?.file?.url) return;

    try {
      const response = await fetch(data.file.url);
      const blob = await response.blob();
      const blobUrl = window.URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = blobUrl;
      link.setAttribute("download", data.file.name);
      document.body.appendChild(link);
      link.click();
      link.remove();

      // Clean up memory
      window.URL.revokeObjectURL(blobUrl);
    } catch (error) {
      console.error("Download failed:", error);
    }
  };
  const handleShareFreeDesign = async () => await shareFreeDesign(slug);

  useEffect(() => {
    const customerReviewDetails = localStorage.getItem(
      "customer_review_details"
    );
    if (customerReviewDetails) {
      const parsedDetails = JSON.parse(customerReviewDetails);
      setCustomerReviewDetailsInLS(parsedDetails);
    }
  }, []);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { name: customer?.name, email: customer?.email, rating: 1 },
  });

  const handleRatingChange = (newRating) => {
    setRating(newRating);
    setValue("rating", newRating);
  };

  const onSubmit = async (data) => {
    const sendReviewData = {
      free_design: {
        id: freeDesign.detail.id,
      },
      rating: data.rating ? data.rating : 1,
      text: data.text,
    };
    setIsLoading(true);
    try {
      const response = await writeReview(sendReviewData, customer.access_token);
      if (response.data.status) {
        setCustomerTempReview({
          rating: data.rating,
          text: data.text,
        });
        toast.success(response.data.message, { removeDelay: 1500 });
        setShowReviewForm(false);
        const customerReviewDetails = {
          id: freeDesign.detail.id,
          customer_id: customer.id,
        };
        localStorage.setItem(
          "customer_review_details",
          JSON.stringify(customerReviewDetails)
        );
        setCustomerReviewDetailsInLS(customerReviewDetails);
      } else {
        toast.error("There was an issue submitting your message.");
      }
    } catch (error) {
      console.error("error", error);
      toast.error(error.message);
    } finally {
      setIsLoading(false);
      reset();
    }
  };

  return (
    <>
      {!freeDesign ? (
        <Loader className="py-24" />
      ) : (
        <div className="px-[10px]">
          <div className="max-w-[1430px] mx-auto pt-[80px]">
            <section className="overflow-hidden">
              <div className="grid grid-cols-12 gap-[28px]">
                <div className="col-span-6 max-md:col-span-12">
                  <div className="relative">
                    <FreeDesignSlider data={freeDesign.detail} />
                    <div className="hidden lg:block absolute top-[20px] right-[30px] z-10">
                      <a
                        onClick={handleShareFreeDesign}
                        target="_blank"
                        href={`https://www.facebook.com/sharer/sharer.php?u=${BASE_URL}/${slug}`}
                        className="w-[30px] h-[30px] flex justify-center items-center bg-primary rounded-full text-white hover:bg-accent transition-all mb-[10px]"
                      >
                        <FaFacebook className="text-[16px]" />
                      </a>
                      <a
                        onClick={handleShareFreeDesign}
                        target="_blank"
                        href={`https://twitter.com/intent/tweet?text=${freeDesign.detail.title}&url=${BASE_URL}/${slug}`}
                        className="w-[30px] h-[30px] flex justify-center items-center bg-primary rounded-full text-white hover:bg-accent transition-all mb-[10px]"
                      >
                        <FaXTwitter className="text-[14px]" />
                      </a>
                      <a
                        onClick={handleShareFreeDesign}
                        target="_blank"
                        href={`https://pinterest.com/pin/create/button/?url=${BASE_URL}/${slug}`}
                        className="w-[30px] h-[30px] flex justify-center items-center bg-primary rounded-full text-white hover:bg-accent transition-all mb-[10px]"
                      >
                        <FaPinterest className="text-[16px]" />
                      </a>
                    </div>
                  </div>
                </div>

                <div className="col-span-6 max-md:col-span-12">
                  <div>
                    <h1 className="text-[32px] text-black font-semibold leading-tight tracking-[0.16px] py-[16px] max-xl:text-[20px] max-xl:py-[10px]">
                      {freeDesign.detail.title}
                    </h1>
                    <p className="text-[35px] text-black font-normal leading-tight max-xl:text-[20px]">
                      $0.00
                    </p>
                    <span className="line-through">
                      ${freeDesign.detail.amount}
                    </span>
                    <div className="flex justify-start items-center flex-wrap gap-[15px] text-nowrap mt-[24px]">
                      {freeDesign.detail.formats
                        .split(",")
                        .map((format, index) => (
                          <span
                            key={index}
                            className="text-black text-[14px] font-normal border border-black rounded-[5px] py-[8px] px-[10px]"
                          >
                            {format}
                          </span>
                        ))}
                    </div>
                    <div className="flex justify-between items-center gap-[16px] mt-[30px] max-md:flex-col">
                      <button
                        type="button"
                        onClick={handleDownload}
                        disabled={!customer?.access_token}
                        className={`${
                          !customer?.access_token
                            ? "bg-blue-400"
                            : "bg-primary hover:shadow-xl transition duration-200 ease-out"
                        } inline-flex items-center justify-center gap-[5px] text-white text-[18px] font-semibold py-[12px] px-[12px] w-full rounded-full `}
                      >
                        <FiDownload /> Download Now
                      </button>

                      <button
                        onClick={() =>
                          window.open(freeDesign.detail.pdf, "_blank")
                        }
                        className="border border-black text-black text-[18px] font-semibold py-[12px] px-[12px] w-full rounded-full hover:shadow-xl transition duration-200 ease-out"
                      >
                        See Info (PDF)
                      </button>
                    </div>
                    {!customer?.access_token && (
                      <p className="ml-6 text-sm text-red-600">
                        Please <Link href="/login">login</Link> to download this
                        Free Design
                      </p>
                    )}
                    <div className="mt-[20px]">
                      <Accordion type="single" collapsible className="w-full">
                        <AccordionItem value="item-1">
                          <AccordionTrigger>Item Details</AccordionTrigger>
                          <AccordionContent>
                            <div className="px-[20px]">
                              <div className="text-[13px] font-normal leading-[23px] tracking-[2px] uppercase flex">
                                {freeDesign.detail.attributes.map((item) => (
                                  <div key={item.id}>
                                    <strong className="min-w-[124px] text-[#333] font-bold">
                                      {item.key}
                                    </strong>{" "}
                                    <span className="w-[100%] text-[#666]">
                                      {item.value}
                                    </span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="item-2">
                          <AccordionTrigger>Item Description</AccordionTrigger>
                          <AccordionContent>
                            {freeDesign.detail.description}
                          </AccordionContent>
                        </AccordionItem>
                      </Accordion>
                    </div>
                  </div>
                </div>
              </div>
            </section>
            <section className="overflow-hidden">
              <div className="max-w-[700px] max-lg:max-w-full">
                <div>
                  {!showReviewForm ? (
                    <div>
                      <div className="flex items-center justify-between mt-[40px]">
                        <h3 className="text-black text-[20px] font-semibold p-[20px] self-start">
                          Reviews
                        </h3>
                        <div className="flex flex-col items-center gap-1">
                          {customer &&
                            (!customerReviewDetailsInLS ||
                              customerReviewDetailsInLS.id !==
                                freeDesign.detail.id ||
                              customerReviewDetailsInLS.customer_id !==
                                customer.id) && (
                              <button
                                disabled={!customer}
                                className={`${
                                  !customer ? "bg-gray-700" : "bg-black"
                                } text-white px-6 py-3 rounded-full`}
                                onClick={() => setShowReviewForm(true)}
                              >
                                Write Review
                              </button>
                            )}
                          {!customer && (
                            <p className="ml-6 text-sm text-red-600">
                              Please <Link href="/login">login</Link> to write a
                              review
                            </p>
                          )}
                          <span>Sort by: Suggested</span>
                        </div>
                      </div>
                      <div className="mt-8">
                        {customerTempReview && customerTempReview.text && (
                          <>
                            <hr className="my-[20px]" />
                            <div className="px-[20px]">
                              <div className="text-black flex justify-start items-center mb-[10px]">
                                {[1, 2, 3, 4, 5].map((star, index) => (
                                  <FaStar
                                    key={index}
                                    className={`text-[30px] ${
                                      index !== 0 && "ml-1"
                                    } ${
                                      star <= customerTempReview.rating
                                        ? "text-[#EACB61]"
                                        : "text-[#D9D9D9]"
                                    }`}
                                  />
                                ))}
                              </div>
                              <p className="text-[#222222] text-[16px] font-normal tracking-[0.16px]">
                                {customerTempReview.text}
                              </p>
                              <div className="inline-flex justify-start items-center gap-[6px] mt-[12px]">
                                <Image
                                  alt="review"
                                  src={ReviewIcon}
                                  width={18}
                                  height={18}
                                />
                                <span className="text-[#595959] text-[13px] font-normal">
                                  {customer.name} | Just now
                                </span>
                              </div>
                            </div>
                            <hr className="my-[20px]" />
                          </>
                        )}
                        {reviews && reviews.length > 0
                          ? reviews.data
                              .filter(
                                (review) =>
                                  review.status === true ||
                                  review.customer.id === customer.id
                              )
                              .map((review) => (
                                <div key={review.id}>
                                  <hr className="my-[20px]" />
                                  <div className="px-[20px]">
                                    <div className="text-black flex justify-start items-center mb-[10px]">
                                      {[1, 2, 3, 4, 5].map((star, index) => (
                                        <FaStar
                                          key={index}
                                          className={`text-[30px] ${
                                            index !== 0 && "ml-1"
                                          } ${
                                            star <= review.rating
                                              ? "text-[#EACB61]"
                                              : "text-[#D9D9D9]"
                                          }`}
                                        />
                                      ))}
                                    </div>
                                    <p className="text-[#222222] text-[16px] font-normal tracking-[0.16px]">
                                      {review.text}
                                    </p>
                                    <div className="inline-flex justify-start items-center gap-[6px] mt-[12px]">
                                      <Image
                                        alt="review"
                                        src="/dummy-user.svg"
                                        width={18}
                                        height={18}
                                      />
                                      <span className="text-[#595959] text-[13px] font-normal">
                                        {review.customer.name} &nbsp;|&nbsp;{" "}
                                        {getRelativeTime(review.published_at)}
                                      </span>
                                    </div>
                                  </div>
                                </div>
                              ))
                          : "No Reviews Yet"}

                        {reviews && reviews.length > 0 && (
                          <CustomPagination
                            page={page}
                            setPage={setPage}
                            className="!justify-start"
                          />
                        )}
                      </div>
                    </div>
                  ) : (
                    <div className="border border-[#D9D9D9] rounded-[20px] overflow-hidden pt-[20px] pb-[30px] px-[30px] mt-4">
                      <RxCrossCircled
                        className="ml-auto text-lg cursor-pointer"
                        onClick={() => setShowReviewForm(false)}
                      />
                      <div className="mt-5">
                        <div className="flex items-center gap-2">
                          <p className="text-black text-[16px] font-normal">
                            Rate this product? *
                          </p>
                          <div className="flex gap-1">
                            <StarRating
                              totalStars={5}
                              rating={1}
                              onRatingChange={handleRatingChange}
                            />
                          </div>
                        </div>
                        <div className="mt-3">
                          <Label htmlFor="name">Name*</Label>
                          <Input
                            {...register("name")}
                            disabled
                            defaultValue={customer.name}
                            type="text"
                            id="name"
                            className="mt-[10px]"
                          />
                        </div>
                        <div className="mt-3">
                          <Label htmlFor="email">Email*</Label>
                          <Input
                            {...register("email")}
                            disabled
                            defaultValue={customer.email}
                            type="text"
                            id="email"
                            className="mt-[10px]"
                          />
                        </div>
                        <div className="mt-3">
                          <Label htmlFor="message">Your Message</Label>
                          <Textarea
                            {...register("text")}
                            id="message"
                            className="mt-[10px]"
                          />
                        </div>
                        {errors.text && (
                          <p className="text-red-500 text-sm mt-1">
                            {errors.text.message}
                          </p>
                        )}
                        <div className="mt-3">
                          <button
                            onClick={handleSubmit(onSubmit)}
                            className={`text-white text-[16px] font-medium uppercase  w-full py-[16px] rounded-[20px] ${
                              isLoading
                                ? "bg-blue-500"
                                : "bg-primary hover:bg-accent transition duration-300 hover:shadow-xl"
                            } `}
                          >
                            {isLoading ? (
                              <CustomLoader text="Submitting" />
                            ) : (
                              "Submit a Review"
                            )}
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </section>
            <section className="py-[20px]">
              <div className="flex justify-between items-center mt-10">
                <h2 className="text-primary text-[30px] font-extrabold capitalize">
                  You may also like
                </h2>
                <Link
                  href="/free-design"
                  className="inline-flex items-center gap-[10px] hover:text-primary"
                >
                  See more <FaArrowRight />
                </Link>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 xxl:grid-cols-6 px-2 gap-1 mt-[20px]">
                {freeDesign.related.map((item) => (
                  <Link href={`/free-design/${item.slug}`}>
                    <FreeDesignCard
                      isDetailPage={true}
                      key={item.id}
                      item={item}
                    />
                  </Link>
                ))}
              </div>
            </section>
          </div>
          <section className="bg-[#CCEBFF] py-[50px] px-[10px]">
            <p className="text-[#222] text-[16px] text-center font-normal">
              Yes! Send me exclusive offers, unique gift ideas, and personalised
              tips for shopping and selling on iditize4u
            </p>
            <div className="max-w-[480px] mx-auto mt-[24px]">
              <div className="relative mt-[10px]">
                <Input
                  type="email"
                  id="email"
                  className="pr-[110px] border-[#949494] bg-white rounded-full"
                />
                <button className="absolute right-0 top-0 z-10 text-[16px] font-medium text-black px-[20px] py-[11px] rounded-full hover:shadow-xl transition-all">
                  Subscribe
                </button>
              </div>
            </div>
          </section>
        </div>
      )}
    </>
  );
}

export default Detail;
