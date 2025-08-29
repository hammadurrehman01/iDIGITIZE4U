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
  title: "T-Shirt Digitizing",
  description: "T-Shirt Digitizing Service",
};

const page = () => {
  return (
    <div className="min-h-screen overflow-x-hidden ">
      <CustomPlaceOrderBlack
        text="T-shirt Digitizing Service"
        buttonText="Place your order Now"
        className="text-[55px] not-italic !font-bold !uppercase w-[800px]"
      />
      <Looking
        heading="LOOKING FOR EMBROIDERY DIGITIZING SERVICE FOR SHIRT?"
        subHeading="Suppose you want to make a statement in the world of fashion and coolness and make everyone gaze at your tees and shirt. Then you have come to the right door. iDIGITIZE4U provides digitizing services for any kind of artwork—you name it!"
        className="lg:text-[28px]"
      />
      <CustomRequestForm service_name="T-Shirt Digitizing" />
      <CustomPlaceOrderBlue
        text="Get Premium T-Shirt Digitizing Services!"
        textInMobile="Get Premium Embroidery Digitizing Services!"
        buttonText="Place your order Now"
        className=""
      />
      <Service
        brandsLogo="/images/services/tshirt-service-main-image.svg"
        image_one="/images/services/white-wolf.png"
        image_two="/images/services/dragon-illustration.png"
        service_name="tShirt"
      />
      <Sample
        className=""
        sampleImage="/images/services/sample-tshirt-service.svg"
        service_name="tShirt"
        left_sample_className="top-[8rem] left-[40%] xl:left-[42%] xxl:left-[43%]"
        right_sample_className="!top-[17rem] left-[63%] xl:left-[60%] xxl:left-[57%]"
      />
      <WhatOurServiceGiveYou
        heading="What our Digitized Cap Will Give You"
        subHeading="With our cap digitizing services, you will remain successful in impressively presenting your presence."
        tab_title_one="Left Chest embroidery digitizing"
        tab_text_one="The left side of the T-shirt is the mostly view by the human eye. The digitizer and ebroidder always make any design or logo that will be shown at the left side of T-shirt. The iDIGITIZE4U is expert in doing that service at a cheap price."
        tab_image_one="/images/services/left-chest-embroidery-design.png"
        tab_title_two="On-pocket digitizing embroidery"
        tab_text_two="The on-pocket embroidery digitizing design is the best position for the logo marketing of the brand. And mostly the corporate companies like to order this kind of on-pocket embroidery digitizing t-shirts. The iDIGITIZE4U will do it for you with the best of their digitizers."
        tab_image_two="/images/services/pocket-embroidery-design.png"
        tab_title_three="Embroidery Digitizing for back side"
        tab_text_three="The back side of the shirt looks easy to be seen and the area for the digitization for the embroidery makes more space to work on it. The viewer and the customer will get this thing catchy and like to stay there eyes gazed for a little more seconds. If we talk about the area between the shoulders at the back then we would recommend in-between the area of 3.5’’."
        tab_image_three="/images/services/backside-embroidery-design.png"
        service_name="tShirt"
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
