import StepLineSvg from "@/assets/svg/step-line.svg";
import StepCard1 from "./stepCards/StepCard1";
import StepCard2 from "./stepCards/StepCard2";
import StepCard3 from "./stepCards/StepCard3";
import StepCard4 from "./stepCards/StepCard4";
import StepCard5 from "./stepCards/StepCard5";
import Image from "next/image";

function ProcessSteps() {
  return (
    <section
      style={{
        background: "linear-gradient(214deg, #004188 14.96%, #0E6ACE 82.66%)",
      }}
    >
      <div className="max-w-[1425px] mx-auto pt-[80px] pb-[60px] max-md:py-[50px] overflow-hidden">
        <p
          data-aos="fade-right"
          data-aos-easing="ease-out-cubic"
          data-aos-duration="1000"
          className="text-white text-[30px] max-lg:text-[16px] font-bold text-center mb-[10px]"
        >
          How To Order On iDIGITIZE4U
        </p>
        <h2 className="max-w-[978px] mx-auto text-[50px] max-lg:text-[30px] max-md:text-[20px] font-extrabold capitalize text-white text-center leading-tight max-md:px-[10px]">
          Top-notch digitizing, made simple Follow these 5 steps
        </h2>
        <div className="relative max-w-[1424px] mx-auto max-xl:mt-[50px] mt-[100px]">
          {/* Step Cards Grid */}
          <div className="grid grid-cols-10 gap-x-[65px] max-2xl:gap-x-[10px] pl-[40px] pr-[60px] max-2xl:px-0 max-md:max-w-[360px] max-md:mx-auto">
            {[
              {
                Component: StepCard1,
                delay: 0,
                animation: "fade-up",
                offset: 100,
              },
              {
                Component: StepCard2,
                delay: 0,
                animation: "fade-down",
                offset: 200,
              },
              {
                Component: StepCard3,
                delay: 0,
                animation: "fade-up",
                offset: 300,
              },
              {
                Component: StepCard4,
                delay: 0,
                animation: "fade-down",
                offset: 400,
              },
              {
                Component: StepCard5,
                delay: 0,
                animation: "fade-up",
                offset: 500,
              },
            ].map(({ Component, delay, animation, offset }, i) => (
              <div
                key={i}
                data-aos={animation}
                data-aos-easing="ease-out-cubic"
                data-aos-duration="1000"
                data-aos-delay={delay}
                data-aos-offset={offset}
                className="col-span-2 max-md:col-span-10 z-[50]"
              >
                <Component />
              </div>
            ))}
          </div>

          {/* Step Line Image - trigger separately */}
          <Image
            alt="StepLineSvg"
            src={StepLineSvg}
            width={1424}
            height={44}
            className="absolute top-[46%] max-2xl:hidden"
            data-aos="fade-right"
            data-aos-easing="ease-out-cubic"
            data-aos-duration="1500"
            data-aos-delay="500" // 👈 thoda baad me line dikhe
          />
        </div>
      </div>
    </section>
  );
}

export default ProcessSteps;
