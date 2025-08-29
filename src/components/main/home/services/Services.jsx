import ServiceTabs from "@/components/core/serviceTabs/ServiceTabs";
import Image from "next/image";
import PaginationSlider from "@/components/core/paginationSlider/PaginationSlider";

function Services() {
  const tabs = [
    {
      name: "3D Puff Embroidery Digitizing",
      icon: "/services-icon/3d-puff.svg",
      hoverIcon: "/services-icon/3d-puff-hover.svg",
      width: "250px",
      description:
        "Cap embroidery is a way of stitching logos or customized text directly onto caps. We offer different services under the roof of Hat Embroidery Digitizing through our expert digitizer and embroiderer to give your hat the words.",
    },
    {
      name: "Embroidery Patches Delivery",
      icon: "/services-icon/patches.svg",
      hoverIcon: "/services-icon/patches-hover.svg",
      width: "250px",
      description:
        "Cap embroidery is a way of stitching logos or customized text directly onto caps. We offer different services under the roof of Hat Embroidery Digitizing through our expert digitizer and embroiderer to give your hat the words.",
    },
    {
      name: "CHENILLE EMBROIDERY DIGITIZING",
      icon: "/services-icon/chenielle-embroidery.svg",
      hoverIcon: "/services-icon/chenielle-embroidery-hover.svg",
      width: "300px",
      description:
        "Cap embroidery is a way of stitching logos or customized text directly onto caps. We offer different services under the roof of Hat Embroidery Digitizing through our expert digitizer and embroiderer to give your hat the words.",
    },
    {
      name: "Cap Embroidery Digitizing",
      icon: "/services-icon/cap.svg",
      hoverIcon: "/services-icon/cap-hover.svg",
      width: "250px",
      description:
        "Cap embroidery is a way of stitching logos or customized text directly onto caps. We offer different services under the roof of Hat Embroidery Digitizing through our expert digitizer and embroiderer to give your hat the words.",
    },
    {
      name: "Embroidery Digitizing Services",
      icon: "/services-icon/embroidery.svg",
      hoverIcon: "/services-icon/embroidery-hover.svg",
      width: "250px",
      description:
        "Cap embroidery is a way of stitching logos or customized text directly onto caps. We offer different services under the roof of Hat Embroidery Digitizing through our expert digitizer and embroiderer to give your hat the words.",
    },
    {
      name: "LOGO DESIGNING",
      icon: "/services-icon/logo.svg",
      hoverIcon: "/services-icon/logo-hover.svg",
      width: "165px",
      description:
        "Cap embroidery is a way of stitching logos or customized text directly onto caps. We offer different services under the roof of Hat Embroidery Digitizing through our expert digitizer and embroiderer to give your hat the words.",
    },
    {
      name: "Vector Tracing",
      icon: "/services-icon/vector-tracing.svg",
      hoverIcon: "/services-icon/vector-tracing-hover.svg",
      width: "165px",
      description:
        "Cap embroidery is a way of stitching logos or customized text directly onto caps. We offer different services under the roof of Hat Embroidery Digitizing through our expert digitizer and embroiderer to give your hat the words.",
    },
    {
      name: "APPLIQUE EMBROIDERY DIGITIZING",
      icon: "/services-icon/applique.svg",
      hoverIcon: "/services-icon/applique-hover.svg",
      width: "250px",
      description:
        "Cap embroidery is a way of stitching logos or customized text directly onto caps. We offer different services under the roof of Hat Embroidery Digitizing through our expert digitizer and embroiderer to give your hat the words.",
    },
  ];

  return (
    <section className="py-[60px] max-lg:py-[30px] px-[20px] overflow-hidden">
      <h2
        data-aos="fade-up"
        data-aos-easing="ease-out-cubic"
        data-aos-duration="1000"
        className="text-primary text-[45px] font-extrabold max-lg:text-[25px] text-center"
      >
         Services we offer
      </h2>
      <div
        data-aos="fade-up"
        data-aos-easing="ease-out-cubic"
        data-aos-duration="1000"
        className="mt-[68px] max-xl:scale-[0.8] max-xl:mt-0 max-lg:hidden"
      >
        <ServiceTabs tabsData={tabs} />
      </div>
      <div className="max-lg:py-[20px] hidden max-lg:block">
        <PaginationSlider
          cursor={true}
          perView={2}
          space={30}
          repeat={true}
          auto={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          freemode={true}
          breakpoints={{
            100: {
              slidesPerView: 1,
            },
            678: {
              slidesPerView: 2,
            },
          }}
        >
          {tabs?.map((item, i) => (
            <div
              key={i}
              className="bg-primary py-[20px] px-[20px] text-center rounded-[10px] mb-[30px]"
            >
              <div className="w-16 h-16 rounded-full flex items-center justify-center text-white bg-white shadow-lg mx-auto">
                <Image src={item.icon} alt={item.name} width={35} height={35} />
              </div>
              <h3 className="text-[16px] font-bold text-white capitalize mt-[10px]">
                {item.name}
              </h3>
              <p className="text-[14px] font-medium text-white capitalize mt-[5px]">
                {item.description}
              </p>
            </div>
          ))}
        </PaginationSlider>
      </div>
    </section>
  );
}

export default Services;
