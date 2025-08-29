import ProcessSteps from "@/components/main/home/processSteps/ProcessSteps";
import ContactUsSection from "@/components/services/common/CustomContactUs";
import CustomPlaceOrderBlack from "@/components/services/common/CustomPlaceOrderBlack";
import CustomPlaceOrderBlue from "@/components/services/common/CustomPlaceOrderBlue";
import CustomPricing from "@/components/services/common/CustomPricing";
import CustomRequestForm from "@/components/services/common/CustomRequestForm";
import CustomTestimonials from "@/components/services/common/CustomTestimonials";
import Looking from "@/components/services/common/Looking";
import Sample from "@/components/services/common/Sample";
import WhyChooseUs from "@/components/services/common/WhyChooseUs";
import Service from "@/components/services/Service";

export const metadata = {
  title: "3d Puff Embroidery",
  description: "3d Puff Embroidery Services",
};

const page = () => {
  return (
    <div className="min-h-screen overflow-x-hidden ">
      <CustomPlaceOrderBlack
        text="3d Puff Embroidery"
        buttonText="Place your order Now"
        className="text-[55px] not-italic !font-bold !uppercase w-[800px]"
      />
      <Looking
        heading="iDIGITIZE4U IS RENOWNED FOR PROVIDING REMARKABLE 3D PUFF EMBROIDERY DIGITIZING SERVICES FOR YEARS."
        subHeading="We drive our success in embroidery from the state craftsmanship of our digitizers. Their attention to each meticulous detail of embroidery digitizing  enables us to provide high-end artwork to our clients.experience the difference in embroidery digitizing with us. Don’t think twice, and let your design transform into high quality artwork."
        className="lg:w-[710px] mx-auto lg:mx-0"
      />
      <CustomRequestForm service_name="3d Puff Embroidery" />
      <CustomPlaceOrderBlue
        text="Get Premium 3D Puff Services!"
        textInMobile="Get Premium 3D Puff Services!"
        buttonText="Place your order Now"
        className=""
      />
      <Service
        brandsLogo="/images/services/3d-service-main-image.svg"
        image_one="/images/services/3d-service-image-one.svg"
        image_two="/images/services/3d-service-image-two.svg"
        service_name="puff"
      />
      <Sample
        className=""
        sampleImage="/images/services/sample-service-puff.svg"
        service_name="puff"
        left_sample_className="top-[8rem] left-[38%] xl:left-[41%] xxl:left-[43%]"
        right_sample_className="!top-[18rem] left-[64%] xl:left-[60%] xxl:left-[58%]"
      />
      <WhyChooseUs
        heading="Why Choose Us"
        icon_one="/images/services/search.svg"
        title_one="Quality Embroidery Digitizing Services"
        content_one="Our vision of delivering quality digitized work drives us. Our embroidery patches services have a proven track record of satisfied clients, and all this has become possible due to our efficient digitizers squad."
        icon_two="/images/services/result.svg"
        title_two="Affordable and Efficient"
        content_two="We offer top-notch, <strong>cheap digitizing</strong> services that are easy on your pocket. Next, our professionals put all their effort into delivering the artwork as quickly as possible. "
        icon_three="/images/services/data.svg"
        title_three="Unlimited Revisions"
        content_three="At iDIGITIZE4U, we are available to assist you 24/7. Our professionals can make adjustments without demanding changes to the entire design. "
      />
      <ProcessSteps />

      {/* <CustomPricing /> */}
      <CustomTestimonials
        testimonial_one_name="Chris V"
        testimonial_one_content="The 3D puff embroidery they did for me was absolutely stunning. It really made my caps stand out!"
        testimonial_two_name="Amanda K"
        testimonial_two_content="Their 3D puff digitizing skills are top-notch! My design came out bold and perfect for my merch line"
        testimonial_three_name="Steve N"
        testimonial_three_content="I’m thrilled with the 3D puff embroidery digitizing service. It added depth and uniqueness to my project!"
      />
      <ContactUsSection />
    </div>
  );
};

export default page;
