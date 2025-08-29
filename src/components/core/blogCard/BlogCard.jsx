import { convertToSlug } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import { GoArrowUpRight } from "react-icons/go";

function BlogCard({ blog, isRecentBlogs }) {
  return (
    <div
      data-aos="fade-left"
      data-aos-easing="ease-out-cubic"
      data-aos-duration="1000"
      className="max-w-[500px]"
    >
      <Link href={`/blog/${blog?.slug}`}>
        <div className="bg-[#F3F3F3] p-[20px] rounded-[30px] overflow-hidden group">
          <div className="relative min-w-[8rem] overflow-hidden bg-g-100 mb-4 min-h-[12.5rem] h-72 rounded-[20px]">
            <Image
              src={blog?.image_url}
              alt={blog?.image_alt_text}
              layout="fill"
              objectFit="cover"
              sizes="(max-width:640px) 90vw, (max-width: 1024px) 50vw, 25vw"
              className="object-cover scale-105 group-hover:scale-100 transition transform duration-500 ease-out"
            />
            <span className="text-white text-[10px] font-semibold uppercase bg-black px-[10px] py-[8px] rounded-full absolute top-[18px] right-[15px]">
              {blog?.date}
            </span>
          </div>
          <p className="text-[16px] max-md:text-[14px] font-normal text-[#00000099] mt-[15ppx]">
            {blog?.blog_category.name}
          </p>
          <div className="flex justify-between items-center gap-[20px] mt-[16px] pb-[10px] max-md:mt-[10px]">
            {isRecentBlogs ? (
              <h3 className="text-[25px] text-black font-semibold leading-tight max-md:text-[16px]">
                {blog?.title}
              </h3>
            ) : (
              <h2 className="text-[25px] text-black font-semibold leading-tight max-md:text-[16px]">
                {blog?.title}
              </h2>
            )}
            <div>
              <div className="inline-flex justify-center items-center w-[65px] h-[65px] bg-primary rounded-full hover:shadow-xl hover:scale-[1.1] transition duration-200 ease-out max-md:w-[45px] max-md:h-[45px]">
                <GoArrowUpRight
                  color="#fff"
                  className="text-[40px] max-md:text-[30px]"
                />
              </div>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
}

export default BlogCard;
