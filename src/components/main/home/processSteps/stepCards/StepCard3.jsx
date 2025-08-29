import Image from "next/image";
import ArrowSvg from "@/assets/svg/step-side.svg";
import Step3Svg from "@/assets/svg/step3.svg";

function StepCard3() {
  return (
    <div>
      <div className="w-[212px] max-lg:w-[130px] max-lg:mx-auto max-md:w-[100%] max-md:flex max-md:justify-between max-md:items-center max-md:gap-x-[20px]">
        <div className="text-center h-[160px] max-md:h-auto max-md:text-left">
          <h3 className="text-white text-[20px] font-bold pt-[20px] max-md:pt-0">
            Make Payment
          </h3>
          <p className="text-[#fff] text-[14px] font-normal">
            Payment confirms your order instantly ? (Pre-pay via PayPal, Visa,
            or Mastercard).
          </p>
        </div>
        <div className="max-md:flex max-md:flex-col-reverse">
          <div className="relative max-md:w-[163px] max-md:flex max-md:justify-end">
            <Image
              alt="StepSvg"
              src={Step3Svg}
              width={212}
              height={183}
              className="relative z-[1] max-md:w-[132px] max-md:h-[115px]"
            />
            <Image
              alt="ArrowSvg"
              src={ArrowSvg}
              width={102}
              height={183}
              className="absolute top-0 right-[-38px] max-lg:hidden max-md:left-[3px] max-md:block max-md:w-[63px] max-md:h-[115px] max-md:rotate-180"
            />
          </div>
          <div className="text-center h-[160px] flex flex-col justify-end items-center max-md:flex-col-reverse max-md:h-[85px]">
            <hr className="border-dashed border-[#AFAFAF] border-[3px] w-[90px] rotate-90 mx-auto mb-[50px] max-md:w-[45px] max-md:mb-[0px] max-md:mt-[20px]" />
            <span className="text-white text-[50px] font-bold leading-tight max-md:text-[30px]">
              03
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StepCard3;
