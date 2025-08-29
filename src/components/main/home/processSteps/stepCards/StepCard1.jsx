import Image from "next/image";
import ArrowSvg from "@/assets/svg/step-side.svg";
import Step1Svg from "@/assets/svg/step1.svg";

function StepCard1() {
  return (
    <div>
      <div className="w-[212px] max-lg:w-[130px] max-lg:mx-auto max-md:w-[100%] max-md:flex max-md:justify-between max-md:items-center max-md:gap-x-[20px]">
        <div className="">
          <div className="text-center h-[160px] max-md:h-[85px]">
            <span className="text-white text-[50px] font-bold leading-tight mb-[20px] max-md:text-[30px]">
              01
            </span>
            <hr className="border-dashed border-[#AFAFAF] border-[3px] w-[90px] rotate-90 mx-auto mt-[50px] max-md:w-[45px] max-md:mt-[20px]" />
          </div>
          <div className="relative max-md:w-[163px]">
            <Image
              alt="StepSvg"
              src={Step1Svg}
              width={212}
              height={183}
              className="relative z-[1] max-md:w-[132px] max-md:h-[115px]"
            />
            <Image
              alt="ArrowSvg"
              src={ArrowSvg}
              width={102}
              height={183}
              className="absolute top-0 right-[-38px] max-lg:hidden max-md:right-[4px] max-md:block max-md:w-[63px] max-md:h-[115px]"
            />
          </div>
        </div>
        <div className="text-center mt-[40px] max-md:text-left">
          <h3 className="text-white text-[20px] font-bold">Register</h3>
          <p className="text-[#fff] text-[14px] font-normal">
            Sign in or create an account fast.
          </p>
        </div>
      </div>
    </div>
  );
}

export default StepCard1;
