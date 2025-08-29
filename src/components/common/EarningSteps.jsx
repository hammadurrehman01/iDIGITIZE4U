import StepLineSvg from "@/assets/svg/step-line.svg";
import Image from "next/image";

const EarningSteps = ({ data }) => {
  return (
    <div className="relative shadow-[0px_4px_20px_0px_rgba(0,0,0,0.10)] max-w-[1424px] mx-auto px-4 bg-white rounded-2xl pt-24 pb-12">
      {/* Step connecting ribbon - hidden on mobile */}
      <Image
        alt="StepLineSvg"
        src={StepLineSvg} // replace with your black ribbon SVG path
        width={1424}
        height={44}
        className="hidden lg:block absolute top-1/2 left-0 right-0 mx-auto z-0 px-4"
      />

      {/* Steps */}
      <div className="grid grid-cols-2 lg:flex justify-between items-center relative z-10 gap-16 lg:gap-0">
        <div className="top-[-10px] relative w-[138px] h-[108px] mx-auto">
          <Image
            alt="Step Background"
            src="/user-dashboard/steps-bg.png"
            width={138}
            height={108}
            className="absolute top-0 left-0"
          />
          <span className="text-primary absolute top-[28%] left-[47%] transform -translate-x-1/2 text-[30px] font-semibold">
            {data?.overview?.total_clicks?.toString()}
          </span>
          <span className="text-primary font-semibold absolute top-[120px] left-1/2 transform -translate-x-1/2 text-sm">
            Click
          </span>
        </div>
        <div className="top-[-10px] relative w-[138px] h-[108px] mx-auto">
          <Image
            alt="Step Background"
            src="/user-dashboard/steps-bg.png"
            width={138}
            height={108}
            className="absolute top-0 left-0"
          />
          <span className="text-primary absolute top-[28%] left-[47%] transform -translate-x-1/2 text-[30px] font-semibold">
            {data?.overview?.total_registrations?.toString()}
          </span>
          <span className="text-primary font-semibold absolute top-[120px] left-1/2 transform -translate-x-1/2 text-sm">
            Registered
          </span>
        </div>
        <div className="top-[-10px] relative w-[138px] h-[108px] mx-auto">
          <Image
            alt="Step Background"
            src="/user-dashboard/steps-bg.png"
            width={138}
            height={108}
            className="absolute top-0 left-0"
          />
          <span className="text-primary absolute top-[28%] left-[47%] transform -translate-x-1/2 text-[30px] font-semibold">
            {data?.overview?.total_purchases?.toString()}
          </span>
          <span className="text-primary font-semibold absolute top-[120px] left-1/2 transform -translate-x-1/2 text-sm">
            Purchase
          </span>
        </div>
        <div className="top-[-10px] relative w-[138px] h-[108px] mx-auto">
          <Image
            alt="Step Background"
            src="/user-dashboard/steps-bg.png"
            width={138}
            height={108}
            className="absolute top-0 left-0"
          />
          <span className="text-primary absolute top-[28%] left-[47%] transform -translate-x-1/2 text-[30px] font-semibold">
            {data?.overview?.conversion_rate?.toString()}
          </span>
          <span className="text-primary font-semibold absolute top-[120px] left-1/2 transform -translate-x-1/2 text-sm">
            Conversion
          </span>
        </div>
      </div>
    </div>
  );
};

export default EarningSteps;
