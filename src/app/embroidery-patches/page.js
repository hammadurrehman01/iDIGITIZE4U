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
  title: "Embroidery Patches",
  description: "Embroidery Patches Services",
};

const page = () => {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <CustomPlaceOrderBlack
        text="Embroidery Patches"
        buttonText="Place your order Now"
        className="text-[55px] not-italic !font-bold !uppercase"
      />
      <Looking
        heading="iDIGITIZE4U: YOUR TRUSTED PARTNER FOR EMBROIDERY  PATCHES SERVICES"
        subHeading="Experience the state-of-the-art embroidery patches with iDIGITIZE4U."
      />
      <CustomRequestForm service_name="Embroidery Patches" />
      <CustomPlaceOrderBlue
        text="Get Premium Patches Services!"
        textInMobile="Get Premium Patches Services!"
        buttonText="Place your order Now"
        className=""
      />
      <Service
        brandsLogo="/images/services/embroidery-service-brands-logos.svg"
        image_one="/images/services/dogs.svg"
        image_two="/images/services/eagle.svg"
        service_name="patches"
      />
      <Sample
        className=""
        sampleImage="/images/services/sample-shirts-embroidery.svg"
        service_name="patches"
        left_sample_className="top-[8rem] left-[38%] xl:left-[40%] xxl:left-[43%]"
        right_sample_className="!top-[18rem] left-[64%] xl:left-[60%] xxl:left-[58%]"
      />
      <WhatOurServiceGiveYou
        service_name="patches"
        heading="What our Digitized Logo Will Give You"
        subHeading="With our logo digitizing services, you will remain successful in impressively presenting your presence."
        tab_title_one="Embroidery patches"
        tab_text_one="Embroidery patches are custom patches created by weaving yarn.  When you submit your patch image to a patch digitizer, it will pass through its digitize embroidery software. Next, a digital file detailing your patch will be delivered to you. These patches are creative and stunning, making them a preferred choice for promoting brands, placing on LEAs uniforms, and personal use."
        tab_image_one="/images/services/embroidery-patches.png"
        tab_title_two="Chenille Patches"
        tab_text_two="Chenille patches are crafted by looping a yarn onto a base fabric. They have a fluffy texture, which makes them more attractive. Besides their glamorous appearance, these patches are versatile and durable, making them a preferred choice. Whether you are looking for uniforms, fashion, or commemorative pieces, chenille patches stand out as a classical choice in the patch world."
        tab_image_two="/images/services/chenille-patches.png"
        tab_title_three="Woven Patches"
        tab_text_three="Woven patches work well for intricate designs. They are created with tightly woven threads, trusting in flat and finished surfaces. These patches remain versatile and durable. Woven patches will give you a detailed design, a finished look, and durable and elegant patches."
        tab_image_three="/images/services/woven-patches.png"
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
        testimonial_one_name=" Lisa M"
        testimonial_one_content="The patches turned out incredible! The detailing and vibrant colors exceeded my expectations. I’ll definitely order more!"
        testimonial_two_name="Tom H"
        testimonial_two_content="I was blown away by the quality of the embroidery patches. They were sturdy, perfectly stitched, and delivered on time! "
        testimonial_three_name="Rachel P"
        testimonial_three_content="Amazing craftsmanship on the patches! Every little detail of the design was spot on. Highly recommend this service!"
      />
      <ContactUsSection />
    </div>
  );
};

export default page;
