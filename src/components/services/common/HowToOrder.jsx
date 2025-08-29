import Image from "next/image";
import React from "react";
import Steps from "./Steps";

const HowToOrder = ({ heading, subHeading }) => {
  return (
    // For Mobile
    <section
      className="pl-[30px] pr-[48px] pt-[42px] "
      style={{
        background:
          "linear-gradient(90deg, rgba(14, 106, 206, 1) 0%, rgba(0, 65, 136, 1) 100%)",
      }}
    >
      <div className="text-white">
        <h4 className="text-center text-[14px] font-semibold">{heading}</h4>
        <h2 className=" text-center font-bold text-base">{subHeading}</h2>
      </div>
      <div className="mt-4 block lg:hidden relative z-0">
        <Steps
          image="/images/services/step_one.svg"
          heading="Register"
          text="Sign in or create an account fast."
          className="lg:hidden"
        />
        <Steps
          image="/images/services/step_two.svg"
          heading="Place Order"
          text="Upload your file & details easily."
          className="lg:hidden flex-row-reverse"
        />
        <Steps
          image="/images/services/step_three.svg"
          heading="Make Payment"
          text="Payment confirms your order instantly"
          miniText="(Pre-pay via PayPal, Visa, or Mastercard)"
          className="lg:hidden"
        />
        <Steps
          image="/images/services/step_four.svg"
          desktopImage="/images/services/step_fourdesktop.svg"
          heading="Wait for Completion"
          text="Our experts digitize & send a proof."
          className="lg:hidden flex-row-reverse"
        />
        <Steps
          image="/images/services/step_five.svg"
          heading="Download Files"
          text="Quality-checked & delivered quick."
          className="lg:hidden"
        />
      </div>
      <div className="hidden lg:block">
        <div className="flex items-center">
          {/* <Image
            src="/images/services/bg-ribbon.svg"
            alt="bg-ribbon"
            width={1424.181884765625}
            height={43.412132263183594}
            v
          /> */}
          <Image
            src="/images/services/step_one_desktop.svg"
            alt="steps_image"
            width={259}
            height={345}
            // className="absolute top-0"
          />
          <Image
            src="/images/services/step_two_desktop.svg"
            alt="steps_image"
            width={259}
            height={345}
            // className="absolute top-0"
          />
          <Image
            src="/images/services/step_three_desktop.svg"
            alt="steps_image"
            width={259}
            height={345}
            // className="absolute top-0"
          />
          <Image
            src="/images/services/step_four_desktop.svg"
            alt="steps_image"
            width={259}
            height={345}
            // className="absolute top-0"
          />
          <Image
            src="/images/services/step_five_desktop.svg"
            alt="steps_image"
            width={259}
            height={345}
            // className="absolute top-0"
          />
        </div>
      </div>
    </section>
  );
};

export default HowToOrder;
