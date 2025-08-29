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
  title: "Chenille Embroidery Digitizing",
  description: "Chenille Embroidery Digitizing Services",
};

const page = () => {
  return (
    <div className="min-h-screen overflow-x-hidden ">
      <CustomPlaceOrderBlack
        text="Chenille Embroidery Digitizing"
        buttonText="Place your order Now"
        className="text-[55px] not-italic !font-bold !uppercase w-[950px]"
      />
      <Looking
        heading=""
        subHeading="Establishing a unique presence in a crowded market is challenging in present times. It becomes more complicated if your business or merchandise lacks a professional outlook. Choosing the finest and crisp digitizing services for branding purposes in a crowded market is an intricate challenge. At iDIGITIZE4U, our professionals possess a deeper analysis and strategic understanding of embroidery's aspects and put all efforts into bringing timeless artwork to the table. Our commitment to quality work, fast turnaround, reasonable price, and visibility to top digitizers enable us to remain unique in competitive times. In simpler terms, we are the one-stop solution for all your digitizing requirements."
        className=""
      />
      <CustomRequestForm service_name="Chenille Embroidery Digitizing" />
      <CustomPlaceOrderBlue
        text="Get Premium Chenille Services!"
        textInMobile="Get Premium Chenille Services!"
        buttonText="Place your order Now"
        className=""
      />
      <Service
        brandsLogo="/images/services/chenille-service-section-main-image.svg"
        image_one="/images/services/chenille-service-section-image-one.svg"
        image_two="/images/services/chenille-service-section-image-two.svg"
        service_name="chenille"
      />
      <Sample
        className=""
        sampleImage="/images/services/sample-chenille.svg"
        service_name="chenille"
        left_sample_className="top-[8rem] left-[40%] xl:left-[42%] xxl:left-[43%]"
        right_sample_className="!top-[18rem] left-[66%] xl:left-[63%] xxl:left-[62%]"
      />
      <WhatOurServiceGiveYou
        heading="What our Digitized Cap Will Give You"
        subHeading="With our Chenille digitizing services, you will remain successful in impressively presenting your presence."
      />
      <WhyChooseUs
        heading="Why Choose Us"
        icon_one="/images/services/search.svg"
        title_one="Quality Work"
        content_one="We let our work speak for us. At iDIGITIZE4U, we demonstrate professionalism by delivering top-notch digitized artwork. Our digitizers won't compromise on quality when it comes to digitizing. By leveraging the harmonious powers of our digitizers and embroidery software, we delivered the best to you."
        icon_two="/images/services/result.svg"
        title_two="Customized Approach"
        content_two="We are thrilled to cater to the unique needs of our clients. Our plans are made for you. We are ready to take your input while digitizing artwork. With iDIGITIZE4U, you can embrace the opportunity to weave your ideas through threads. Add unique elegance to your designs with our professionals."
        icon_three="/images/services/data.svg"
        title_three="Transparent Work Policy"
        content_three="Our commitment to honesty lets us build a strong foothold in the market.  Our team is ready to cater to your all queries, from payment policy to work conditions. With us, you won't need to get stuck in the hassle of dubious policies."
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
        testimonial_one_name="Sarah M"
        testimonial_one_content="The chielle embroidery digitizing service was exceptional! The design came out flawless, and it perfectly matched the original artwork. Highly recommend it!!"
        testimonial_two_name="David L"
        testimonial_two_content="Amazing attention to detail! The chielle embroidery digitized files were spot on and worked perfectly with my embroidery machine."
        testimonial_three_name="Emily K"
        testimonial_three_content="I am so impressed by the speed and quality of the digitizing. The chielle embroidery patterns stitched out beautifully without any issues!"
      />
      <ContactUsSection />
    </div>
  );
};

export default page;
