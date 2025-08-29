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
import WhatOurServiceGiveYou from "@/components/services/common/WhatOurServiceGiveYou";
import WhyChooseUs from "@/components/services/common/WhyChooseUs";
import Service from "@/components/services/Service";

export const metadata = {
  title: "Cap Digitilizing",
  description: "Cap Digitilizing Service",
};

const page = () => {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <CustomPlaceOrderBlack
        text="Cap Digitizing Service"
        buttonText="Place your order Now"
        className="text-[55px] not-italic !font-bold !uppercase w-[700px]"
      />
      <Looking
        heading="ARE YOU LOOKING FOR PROFESSIONAL CAP DIGITIZERS?"
        subHeading="Let our digitizers squad facilitate you with quality cap digitizing services. When our professionals are onboard, you do not need to worry about the quality and design of the artwork."
      />

      <CustomRequestForm service_name="Cap Digitizing" />
      <CustomPlaceOrderBlue
        text="Get Premium Cap Digitizing Services!"
        textInMobile="Get Premium Embroidery Digitizing Services!"
        buttonText="Place your order Now"
        className=""
      />
      <Service
        brandsLogo="/images/services/cap-service-brands-logos.svg"
        image_one="/images/services/white-cap.svg"
        image_two="/images/services/red-cap.svg"
        service_name="cap"
      />
      <Sample
        left_sample_className="top-[25rem] left-[31%] xl:left-[36%] xxl:left-[38%]"
        right_sample_className="!top-[20rem] left-[68%] xl:left-[64%] xxl:left-[63%]"
        sampleImage="/images/services/sample-caps.svg"
        service_name="cap"
      />
      <WhatOurServiceGiveYou
        heading="What our Digitized Cap Will Give You"
        subHeading="With our cap digitizing services, you will remain successful in impressively presenting your presence."
        tab_title_one="Custom Trucker Hat Embroidery"
        tab_text_one="Custom trucker hats have been gaining popularity in recent times. These hats are most often used for marketing purposes. Our professionals also use trucker caps for both casual and professional looks. Our experts leave no stone unturned in making top-notch custom trucker hats. Experience our expertise to take your business to the heights."
        tab_image_one="/images/services/custom-trucker-hats.png"
        tab_title_two="3D Hat Embroidery Digitizing"
        tab_text_two="3D hat embroidery digitizing gives your design depth by creating a fast, three-dimensional effect. The process enhances the hat's design, making it more attractive. It is perfect for eye-catching logos or elaborate designs. "
        tab_image_two="/images/services/3D-hat-embroidery-digitizing.png"
        tab_title_three="Structured and Unstructured Cap Digitizing"
        tab_text_three="Structured and unstructured are the two most common categories in hat digitizing. They are different from each other in aspects of their digitizing process. Structured caps are challenging to digitize as they need to be digitized at the center, while unstructured caps don't need structure. You don't need to worry when our digitizers are here to help you."
        tab_image_three="/images/services/structured-and-unstructured-cap-digitizing.png"
      />
      <WhyChooseUs
        heading="Why Choose Us"
        icon_one="/images/services/search.svg"
        title_one="Top Digitizers"
        content_one="Our vision of delivering quality digitized work drives us. Our embroidery patches services have a proven track record of satisfied clients, and all this has become possible due to our efficient digitizers squad."
        icon_two="/images/services/result.svg"
        title_two="Affordable and Efficient"
        content_two="We offer top-notch, <strong>cheap digitizing services</strong> that are easy on your pocket. Next, our professionals work hard to deliver the artwork as quickly as possible."
        icon_three="/images/services/data.svg"
        title_three="Unlimited Revisions"
        content_three="At iDIGITIZE4U, we are available 24/7 to assist you. Our professionals can make adjustments without demanding the change of the entire design."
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
        testimonial_one_name="Jessica T"
        testimonial_one_content="The digitized designs for my hats were flawless! The stitch quality was impeccable, and the turnaround time was faster than expected. Highly recommend it!"
        testimonial_two_name="Mike R"
        testimonial_two_content="I was amazed at how detailed the digitized embroidery looked on our hats. The team understood my requirements perfectly!"
        testimonial_three_name="Angela W"
        testimonial_three_content="They nailed the design! My hats look professional and unique, exactly how I envisioned them. Great service!"
      />
      <ContactUsSection />
    </div>
  );
};

export default page;
