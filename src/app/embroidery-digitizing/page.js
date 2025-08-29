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
  title: "Emroidery Digitilizing",
  description: "Emroidery Digitilizing Service",
};

const page = () => {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <CustomPlaceOrderBlack
        text="Embroidery Digitizing"
        buttonText="Place your order Now"
        className="text-[55px] not-italic !font-bold !uppercase w-[700px]"
      />
      <Looking
        heading="iDIGITIZE4U HAS TAKEN PRIDE IN DELIVERING TOP-NOTCH EMBROIDERY DIGITIZING SERVICES FOR YEARS."
        subHeading="With our years of experience and state-of-the-art machinery, we successfully deliver reliable and efficient digital artwork to our clients. We have stories of success reflecting our expertise and commitment to high-end services. Be our partner and flair your business to the height of success."
      />
      <CustomRequestForm service_name="Embroidery Digitizing" />
      <CustomPlaceOrderBlue
        text="Get Premium Embroidery Services!"
        textInMobile="Get Premium Embroidery Services!"
        buttonText="Place your order Now"
        className=""
      />
      <Service
        brandsLogo="/images/services/embroidery-service-brands-logos.svg"
        image_one="/images/services/dogs.svg"
        image_two="/images/services/tiger.svg"
        service_name="embroidery"
      />
      <Sample
        className=""
        sampleImage="/images/services/sample-shirts-embroidery.svg"
        service_name="embroidery"
        left_sample_className="top-[8rem] left-[39%] xl:left-[41%] xxl:left-[43%]"
        right_sample_className="!top-[18rem] left-[62%] xl:left-[60%] xxl:left-[58%]"
      />
      <WhatOurServiceGiveYou
        service_name="embroidery"
        heading="What our Digitized Embroidery Will Give You"
        subHeading="With our embroidery digitizing services, you will remain successful in impressively presenting your presence."
        tab_title_one="Digitizers Squad"
        tab_text_one="We understand the complexity of embroidery digitizing and hired professionals to do the most challenging task. Our digitizers put all efforts into delivering efficient artwork and tailoring it to customers' requirements. Further, our digitizers are on board to assist you with any problem."
        tab_image_one="/images/services/digitizers-squad.png"
        tab_title_two="Digitizing Embroidery Software"
        tab_text_two="We understand the precision required in embroidery digitizing. To meet this standard of previous, we procured advanced digitizing software. By leveraging the fusion of workforce and technology, we delivered top-notch embroidery digitizing artwork. "
        tab_image_two="/images/services/digitizing-embroidery-software.png"
        tab_title_three="Structured and Unstructured Cap Digitizing"
        tab_text_three="Structured and unstructured are the two most common categories in hat digitizing. They are different from each other in aspects of their digitizing process. Structured caps are challenging to digitize as they need to be digitized at the center, while unstructured caps don't need structure. You don't need to worry when our digitizers are here to help you."
        tab_image_three="/images/services/customer-magnet.png"
      />
      <WhyChooseUs
        heading="Why Choose Us"
        icon_one="/images/services/search.svg"
        title_one="Multiple Payment Method "
        content_one="Considering your ease and flexibility, you can process our payment using different methods. We understand the hassle of completing the charges, so we offer multiple channels to process payment. You can complete your payment with great ease and comfort with us. "
        icon_two="/images/services/result.svg"
        title_two="Unlimited Revisions "
        content_two="At iDIGITIZE4U, we are available to assist you 24/7. Our professionals can make adjustments without demanding changes to the entire design."
        icon_three="/images/services/data.svg"
        title_three="Affordable and Efficient"
        content_three="We offer top-notch, <strong>cheap digitizing services</strong> that are easy on your pocket. Next, our professionals put all their effort into delivering the artwork as quickly as possible. "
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
        testimonial_one_name="Jennifer T"
        testimonial_one_content="Your embroidery digitizing service exceeded my expectations! The design was precise, and the turnaround time was quick. A lifesaver for my business!"
        testimonial_two_name="Mark R"
        testimonial_two_content="This was my first time using I Digitize 4 U, and I’m thrilled with the results. The embroidery files stitched out perfectly on my machine!"
        testimonial_three_name="Linda C"
        testimonial_three_content="Fantastic service! The embroidery digitizing was high-quality, and the customer support was excellent. I’ll definitely be back for more."
      />
      <ContactUsSection />
    </div>
  );
};

export default page;
