import React from "react";
import ChooseUsBox from "./ChooseUsBox";

const WhyChooseUs = ({
  heading,
  icon_one,
  title_one,
  content_one,
  icon_two,
  title_two,
  content_two,
  icon_three,
  title_three,
  content_three,
  icon_four,
  title_four,
  content_four,
  service_name,
}) => {
  return (
    <section className="pl-[22px] pr-[28px] pt-[28px] pb-[53px] px-4">
      <h3 className="font-semibold text-[20px] text-primary text-center lg:text-[40px] lg:font-bold">
        {heading}
      </h3>
      <div className="flex items-stretch flex-col lg:flex-row gap-5  justify-center mt-[25px] lg:mt-[35px]">
        <ChooseUsBox
          iconSize={36}
          className="bg-[#004188]"
          icon={icon_one}
          title={title_one}
          content={content_one}
        />
        <ChooseUsBox
          iconSize={35}
          className="bg-[#1D1729] lg:pb-[80px] "
          icon={icon_two}
          title={title_two}
          content={content_two}
        />
        <ChooseUsBox
          iconSize={40}
          className="bg-[#004188]"
          icon={icon_three}
          title={title_three}
          content={content_three}
        />
        {service_name === "applique" && (
          <ChooseUsBox
            iconSize={40}
            className="bg-[#004188]"
            icon={icon_four}
            title={title_four}
            content={content_four}
          />
        )}
      </div>
    </section>
  );
};

export default WhyChooseUs;
