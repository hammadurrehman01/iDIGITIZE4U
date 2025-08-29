import ProcessSteps from "@/components/main/home/processSteps/ProcessSteps";
import ContactUsSection from "@/components/services/common/CustomContactUs";
import CustomPlaceOrder from "@/components/services/common/CustomPlaceOrder";
import CustomPlaceOrderBlack from "@/components/services/common/CustomPlaceOrderBlack";
import CustomPlaceOrderBlue from "@/components/services/common/CustomPlaceOrderBlue";
import CustomPricing from "@/components/services/common/CustomPricing";
import CustomRequestForm from "@/components/services/common/CustomRequestForm";
import CustomTestimonials from "@/components/services/common/CustomTestimonials";
import Looking from "@/components/services/common/Looking";
import Sample from "@/components/services/common/Sample";
import WhyChooseUs from "@/components/services/common/WhyChooseUs";
import Service from "@/components/services/Service";
import WhatOurServiceGiveYou from "./WhatOurServiceGiveYou";

export const metadata = {
  title: "Vector Tracing",
  description: "Vector Tracing Service",
};

const page = () => {
  return (
    <div className="min-h-screen overflow-x-hidden ">
      <CustomPlaceOrderBlack
        text="Vector Tracing Services"
        buttonText="Place your order Now"
        className="text-[55px] not-italic !font-bold !uppercase w-[800px]"
      />
      <Looking
        heading="iDIGITIZE4U: YOUR ONE-STOP SOLUTION FOR VECTOR TRACING SERVICES"
        subHeading="Experience the Fast, Efficient, and Trustworthy Vector Art Services with iDIGITIZE4U Our professionals possess a keen understanding of vector art and have successfully delivered quality artwork to our clients."
        className="lg:text-[35px]"
      />
      <CustomRequestForm service_name="Vector Tracing" />
      <CustomPlaceOrderBlue
        text="Get Premium Vector Tracing Services!"
        textInMobile="Get Premium Vector Tracing Services!"
        buttonText="Place your order Now"
        className=""
      />
      <Service
        brandsLogo="/images/services/orange-wolf.png"
        image_one="/images/services/white-wolf.png"
        image_two="/images/services/dragon-illustration.png"
        service_name="vector"
      />
      <Sample
        className=""
        sampleImage="/images/services/sample-vector-service.svg"
        service_name="vector"
        left_sample_className="top-[13rem] left-[38%] xl:left-[40%] xxl:left-[42%]"
        right_sample_className="!top-[10rem] left-[72%] xl:left-[70%] xxl:left-[67%]"
      />
      <WhatOurServiceGiveYou
        service_name="embroidery"
        heading="What our Digitized Logo Will Give You"
        subHeading="With our logo digitizing services, you will remain successful in impressively presenting your presence."
      />
      <WhyChooseUs
        heading="Why Choose Us"
        icon_one="/images/services/search.svg"
        title_one="Quality Embroidery Digitizing Services"
        content_one="Our vision of delivering quality digitized work drives us. Our embroidery patches services have a proven track record of satisfied clients, and all this has become possible due to our efficient digitizers squad. "
        icon_two="/images/services/result.svg"
        title_two="Affordable and Efficient"
        content_two="We offer top-notch, <strong>cheap digitizing</strong> services that are easy on your pocket. Next, our professionals put all their effort into delivering the artwork as quickly as possible. "
        icon_three="/images/services/data.svg"
        title_three="Unlimited Revisions "
        content_three="At iDIGITIZE4U, we are available to assist you 24/7. Our professionals can make adjustments without demanding additional charges."
      />
      <ProcessSteps />
      <CustomPlaceOrder
        text="Let us bring your design to life with a touch of unique color that will attract your audience."
        buttonText="Place your order Now"
        textInMobile="Get Premium Embroidery Digitizing Services!"
        desktopImageUrl="/images/order-bg2.svg"
      />
      {/* <CustomPricing /> */}
      <CustomTestimonials
        testimonial_one_name="Karen S"
        testimonial_one_content="Their vector digitizing service was outstanding! My design translated beautifully onto fabric."
        testimonial_two_name="Robert H"
        testimonial_two_content="I’ve used many services before, but this one is hands down the best. The precision in the vectors is unmatched!"
        testimonial_three_name="Emily B"
        testimonial_three_content="Thanks to their amazing work, my vector designs were brought to life exactly as I imagined!"
      />
      <ContactUsSection />
    </div>
  );
};

export default page;
