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
  title: "Logo Digitilizing",
  description: "Logo Digitilizing Service",
};

const page = () => {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <CustomPlaceOrderBlack
        text="Logo Digitizers"
        buttonText="Place your order Now"
        className="text-[55px] not-italic !font-bold !uppercase"
      />
      <Looking
        heading="LOOKING FOR PROFESSIONAL LOGO DIGITIZERS?"
        subHeading="Let's discuss how we can provide you with eye-catching logo digitizing services. When we are on board, you do not need to worry about the final artwork. Our digitizers squad puts all efforts into providing you with the best and most reliable digitizing artwork."
      />
      <CustomRequestForm service_name="Logo" />
      <CustomPlaceOrderBlue
        text="Get Premium Logo Digitizing Services!"
        textInMobile="Get Premium Embroidery Digitizing Services!"
        buttonText="Place your order Now"
        className=""
      />
      <Service
        service_name="logo"
        brandsLogo="/images/services/logo-service-brands-logos.svg"
        image_one="/images/services/antero-logo.svg"
        image_two="/images/services/royal-logo.png"
      />
      <Sample
        className=""
        sampleImage="/images/services/sample-shirts.svg"
        service_name="logo"
      />
      <WhatOurServiceGiveYou
        heading="What our Digitized Logo Will Give You"
        subHeading="With our logo digitizing services, you will remain successful in impressively presenting your presence."
        tab_title_one="Boost Traffic"
        tab_text_one="Our commitment to <strong>digitizing</strong> quality logos helps you attract customer's attention. Our creative and attractive logo showcases professionalism and prompts others to experience your services. With our digitized logos, you can convey your business values and objectives crisply and concisely."
        tab_image_one="/images/services/boost-traffic.png"
        tab_title_two="Stand out From the Crowd"
        tab_text_two="Maintaining your business growth and image is challenging in this highly competitive age. It requires multiple prerequisites, the most significant of which is the logo. Join hands with us to experience high-quality logos that convey business objectives."
        tab_image_two="/images/services/crowd.png"
        tab_title_three="Expand The Customer Base"
        tab_text_three="Our digitized logos are designed with utmost proficiency, convincing people to make a purchase. Placing logos on employee staff further showcases professionalism, giving you an edge over building trust in the crowded market."
        tab_image_three="/images/services/customer-magnet.png"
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
        testimonial_one_name="David L"
        testimonial_one_content="My company logo turned out amazing! The detailing was so precise, and the stitching came out perfect on all the uniforms."
        testimonial_two_name="Sarah M"
        testimonial_two_content="I couldn’t be happier with how they digitized our logo. It’s sharp, clean, and truly represents our brand!"
        testimonial_three_name=" John P"
        testimonial_three_content="The team was so easy to work with, and they captured every detail of my logo perfectly. Fantastic job!"
      />
      <ContactUsSection />
    </div>
  );
};

export default page;
