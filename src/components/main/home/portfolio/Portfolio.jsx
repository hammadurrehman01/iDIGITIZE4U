import PortfolioTab from "@/components/core/portfolioTab/PortfolioTab";
import Link from "next/link";

function Portfolio({ data }) {
  return (
    <section className="py-[40px]">
      <div className="max-w-[1420px] px-[10px] mx-auto">
        <h2
          data-aos="fade-up"
          data-aos-easing="ease-out-cubic"
          data-aos-duration="1000"
          className="text-primary text-[45px] font-extrabold max-lg:text-[25px] text-center"
        >
          Our Stunning Portfolio
        </h2>
        <div className="mt-[40px]">
          <PortfolioTab data={data} />
        </div>
        <div className="text-center mt-[32px]">
          <Link
            href="/gallery"
            className="inline-block text-primary text-[16px] font-bold uppercase px-[50px] py-[15px] border-[1px] border-primary rounded-full hover:shadow-xl hover:scale-[1.1] transition duration-200 ease-out"
          >
            See more
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Portfolio;
