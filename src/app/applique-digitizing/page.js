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
import WhatOurServiceGiveYou from "../vector-tracing/WhatOurServiceGiveYou";

export const metadata = {
  title: "Applique Digitizing",
  description: "Applique Digitizing Services",
};

const page = () => {
  return (
    <div className="min-h-screen overflow-x-hidden ">
      <CustomPlaceOrderBlack
        text="Applique Digitizing"
        buttonText="Place your order Now"
        className="text-[55px] not-italic !font-bold !uppercase w-[800px]"
      />
      <Looking
        heading="LOOKING FOR EFFICIENT AND HIGH-END APPLIQUE DIGITIZING SERVICES?"
        subHeading="iDIGITIZE4U takes pride in offering remarkable digitizing services. Among the digitizing services, applique digitizing is one of the most demanded. Our digitizers work on each detail meticulously to produce high-quality workpieces for our clients. iDIGITIZE4U  is the best solution to suit your requirements for getting the most reliable and embellished digitizing services."
        className=""
      />
      <CustomRequestForm service_name="Applique Digitizing" />
      <CustomPlaceOrderBlue
         text="Get Premium Applique Digitizing Services!"
        textInMobile="Get Premium Applique Digitizing Services!"
        buttonText="Place your order Now"
        className=""
      />
      <Service
        brandsLogo="/images/services/sample-images-applique.svg"
        image_one="/images/services/butterfly-and-flowers.svg"
        image_two="/images/services/dragon-art.svg"
        service_name="applique"
      />
      <Sample
        className=""
        sampleImage="/images/services/sample-applique-service.svg"
        service_name="applique"
        left_sample_className="top-[8rem] left-[39%] xl:left-[40%] xxl:left-[42%]"
        right_sample_className="!top-[18rem] left-[64%] xl:left-[60%] xxl:left-[58%]"
      />
      <WhyChooseUs
        heading="Why Choose Us"
        icon_one="/images/services/search.svg"
        title_one="Fast Turn Around"
        content_one="At iDIGITIZE4U, our top digitizer works diligently to deliver the best, most efficient, and quality artwork at a quick turnaround. We work hard to efficiently complete our tasks as a priority so that our customers remain competitive in this challenging digitizing time. <br /><br />iDIGITIZE4U  is renowned for high-end applique digitizing artwork. Let's team up and push the boundaries of embroidery digitizing."
        icon_two="/images/services/result.svg"
        title_two="Quality and Efficiency "
        content_two="Our commitment to quality and efficiency helps us stand out from our competitors. Top digitizers add an element of elegance and precision to artwork. As we procure digitizing software, we remain successful in delivering the best artwork to our clients, reflecting the fusion of workforce and technological advancement.
       <br /> Let's kindle your creativity with our expert squad."
        icon_three="/images/services/data.svg"
        title_three="Unlimited Revisions"
        content_three="At iDIGITIZE4U, we are available 24/7 to assist you. Our professionals can make adjustments without demanding the change of the entire design."
        icon_four="/images/services/data.svg"
        title_four="Seamless Payment Method"
        content_four="Considering your ease and flexibility, we ensure a seamless  payment process by providing different methods. We understand the hassle of completing the charges, so we offer multiple channels to process payment. You can complete your payment with great ease and comfort with us."
        service_name="applique"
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
        testimonial_one_name="Amanda S"
        testimonial_one_content="The applique digitizing service was seamless. The designs were clean and easy to follow, saving me so much time and effort!"
        testimonial_two_name="Michael B"
        testimonial_two_content="Absolutely loved the applique digitizing. The quality was top-notch, and my customers were thrilled with the results!"
        testimonial_three_name="Natalie P"
        testimonial_three_content="The applique digitizing exceeded my expectations. The details were perfect, and the designs stitched out flawlessly!"
      />
      <ContactUsSection />
    </div>
  );
};

export default page;
