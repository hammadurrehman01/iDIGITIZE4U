import Image from "next/image";

const CustomBanner = ({
  BannerImg,
  heading,
  description,
  blogCategoryPage,
  blogTagPage,
}) => {
  return (
    <section className="bg-[#CFE1F5] overflow-hidden">
      <div className="flex justify-start pt-[30px] max-lg:justify-center max-lg:py-[40px]">
        <Image
          alt="Free Design"
          src={BannerImg}
          width={566}
          height={366}
          className="max-xl:w-[400px] max-lg:hidden"
        />
        <div className="max-w-full ml-[70px] max-xl:ml-[60px] max-xl:mt-[30px] max-lg:mt-0 max-lg:ml-0 max-lg:text-center max-lg:px-[20px] ">
          <div className="lg:flex lg:items-center w-full lg:h-full gap-3">
            {blogCategoryPage && (
              <span className="text-[50px] font-extrabold capitalize leading-normal mb-[5px] max-xl:text-[32px]">
                Category:
              </span>
            )}{" "}
            {blogTagPage && (
              <span className="text-[50px] bg-primary px-16 py-3 rounded-full font-extrabold capitalize leading-normal mb-[5px] max-xl:text-[32px] text-white">
                Tag
              </span>
            )}
            <h1 className="text-[50px] text-primary font-extrabold capitalize leading-normal mb-[5px] max-xl:text-[32px]">
              {heading}
            </h1>
          </div>
          <p className="text-[16px] text-[#474747] font-normal leading-normal">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
};

export default CustomBanner;
