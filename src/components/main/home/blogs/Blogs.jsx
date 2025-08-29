import Link from "next/link";
import BlogCard from "@/components/core/blogCard/BlogCard";

function Blogs({ blogs = [] }) {
  return (
    <section className="py-[60px] overflow-hidden">
      <div className="max-w-[1430px] px-[10px] mx-auto">
        <h2
          data-aos="fade-up"
          data-aos-easing="ease-out-cubic"
          data-aos-duration="1000"
          className="text-primary text-[45px] font-extrabold max-lg:text-[25px] text-center"
        >
          Our Latest Blog and Resources
        </h2>
        <div className="mt-[60px]">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-[24px]">
            {blogs?.map((blog, index) => (
              <BlogCard key={blog?.id} blog={blog} />
            ))}
          </div>
        </div>
        <div className="text-center mt-[32px]">
          <Link
            href="/blog"
            className="inline-block text-primary text-[16px] font-bold uppercase px-[50px] py-[15px] border-[1px] border-primary rounded-full hover:shadow-xl hover:scale-[1.1] transition duration-200 ease-out"
          >
            See more
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Blogs;
