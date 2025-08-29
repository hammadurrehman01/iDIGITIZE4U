import VideoSlider from "@/components/core/videoSlider/VideoSlider";
import Link from "next/link";

function Testimonials({ data }) {
  return (
    <section className="py-[65px] max-md:px-[10px]">
      <div className="">
        <p
          data-aos="fade-left"
          data-aos-easing="ease-out-cubic"
          data-aos-duration="1000"
          className="text-primary text-[16px] font-bold text-center uppercase"
        >
          testimonials
        </p>
        <h2
          data-aos="fade-left"
          data-aos-easing="ease-out-cubic"
          data-aos-duration="1000"
          className="text-primary text-[45px] font-extrabold max-lg:text-[25px] text-center"
        >
          People Say About Us
        </h2>
        <div className="mt-[40px] max-w-[1066px] mx-auto">
          <VideoSlider data={data} />
        </div>
        <div className="text-center mt-[32px]">
          <Link
            href="/reviews"
            className="inline-block text-primary text-[16px] font-bold uppercase px-[50px] py-[15px] border-[1px] border-primary rounded-full hover:shadow-xl hover:scale-[1.1] transition duration-200 ease-out"
          >
            See more
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
