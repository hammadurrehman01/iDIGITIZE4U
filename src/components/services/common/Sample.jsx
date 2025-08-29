"use client";

import { useState } from "react";
import SampleBox from "./SampleBox";
import Image from "next/image";
import ShowSampleBoxButton from "./ShowSampleBoxButton";
import { get_svg_images } from "@/lib/servicesContent/svgImage";

const Sample = ({
  className,
  sampleImage,
  service_name,
  left_sample_className,
  right_sample_className,
}) => {
  const [showDisplayBox1, setShowDisplayBox1] = useState(false);

  const [showDisplayBox2, setShowDisplayBox2] = useState(false);

  const [shouldRender1, setShouldRender1] = useState(false);
  const [shouldRender2, setShouldRender2] = useState(false);

  const handleHover1 = () => {
    setShowDisplayBox1(true);
    setShouldRender1(true);
  };

  const handleLeave1 = () => {
    setShowDisplayBox1(false);
    setTimeout(() => setShouldRender1(false), 600);
  };

  const handleHover2 = () => {
    setShowDisplayBox2(true);
    setShouldRender2(true);
  };

  const handleLeave2 = () => {
    setShowDisplayBox2(false);
    setTimeout(() => setShouldRender2(false), 600);
  };
  return (
    <section className="w-full pl-[32px] pr-[39px]">
      <div className="relative">
        <div className="relative">
          <div
            className="flex justify-center items-center"
            dangerouslySetInnerHTML={{ __html: get_svg_images(service_name) }}
          />
          <div
            className={`${left_sample_className} hidden  lg:block absolute  h-[30px] w-[70px] left-[37%] xl:left-[40%] xxl:left-[42%] transform -translate-x-1/2 top-[10rem]`}
            onMouseOver={() => setShowDisplayBox1(true)}
            onMouseLeave={() => setShowDisplayBox1(false)}
          />{" "}
          <div
            className={`${right_sample_className} hidden  lg:block absolute h-[30px] w-[70px] left-[70%] xl:left-[65%] xxl:left-[63%] transform -translate-x-1/2 top-[22rem]`}
            onMouseOver={() => setShowDisplayBox2(true)}
            onMouseLeave={() => setShowDisplayBox2(false)}
          />
        </div>

        <div className="hidden lg:block absolute top-56 left-12 xl:left-40 lg:w-[330px] lg:flex-shrink-0">
          {showDisplayBox1 && (
            <div className="w-[330px] pl-[27px] pr-[71px] py-[27px] rounded-[20px] text-white">
              <SampleBox
                heading="Front Design"
                text="Lorem Ipsum is simply dummy text of the printing and type"
                className={`z-0 ${
                  showDisplayBox1
                    ? "fade-in opacity-100 visible"
                    : "fade-out opacity-0"
                }`}
              />
            </div>
          )}
        </div>

        <div className="hidden lg:block absolute bottom-36 xxl:bottom-64 right-0 xl:right-10 xxl:right-24 lg:w-[330px] lg:flex-shrink-0">
          {showDisplayBox2 && (
            <div className="w-[330px] pl-[27px] pr-[71px] py-[27px] rounded-[20px] text-white">
              <SampleBox
                heading="Back Design"
                text="Lorem Ipsum is simply dummy text of the printing and type"
                className={`z-0 ${
                  showDisplayBox2
                    ? "fade-in opacity-100 visible"
                    : "fade-out opacity-0"
                }`}
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Sample;

// "use client";

// import { useState } from "react";
// import SampleBox from "./SampleBox";
// import Image from "next/image";
// import ShowSampleBoxButton from "./ShowSampleBoxButton";
// import { useMediaQuery } from "@/hooks/useMediaQuery";

// const Sample = ({ className, sampleImageFront, sampleImageBack }) => {
//   const [showDisplayBox1, setShowDisplayBox1] = useState(false);
//   const [showDisplayBox2, setShowDisplayBox2] = useState(false);
//   const [shouldRender1, setShouldRender1] = useState(false);
//   const [shouldRender2, setShouldRender2] = useState(false);

//   const isSmallDevices = useMediaQuery(
//     "(min-width: 424px) and (max-width: 768)"
//   );
//   const isMobile = useMediaQuery("(max-width: 768px)");
//   const isTablet = useMediaQuery("(min-width: 769px) and (max-width: 1024px)");

//   const handleHover1 = () => {
//     setShowDisplayBox1(true);
//     setShouldRender1(true);
//   };

//   const handleLeave1 = () => {
//     setShowDisplayBox1(false);
//     setTimeout(() => setShouldRender1(false), 600);
//   };

//   const handleHover2 = () => {
//     setShowDisplayBox2(true);
//     setShouldRender2(true);
//   };

//   const handleLeave2 = () => {
//     setShowDisplayBox2(false);
//     setTimeout(() => setShouldRender2(false), 600);
//   };

//   return (
//     <section className="w-full py-12 md:py-16 px-4 sm:px-6 md:px-8 lg:px-[83px] lg:pb-[95px]">
//       <div className="flex flex-col lg:flex-row items-center justify-center relative">
//         {/* Front Design Info Box - Only visible on desktop */}
//         <div className="hidden lg:block lg:w-[330px] lg:flex-shrink-0">
//           {shouldRender1 && (
//             <div className="w-[330px] pl-[27px] pr-[71px] py-[27px] rounded-[20px] text-white">
//               <SampleBox
//                 heading="Front Design"
//                 text="Lorem Ipsum is simply dummy text of the printing and type"
//                 className={`ml-[-13px] z-0 ${
//                   showDisplayBox1
//                     ? "fade-in opacity-100 visible"
//                     : "fade-out opacity-0"
//                 }`}
//               />
//             </div>
//           )}
//         </div>

//         {/* Center Images */}
//         <div className="relative w-full max-w-[794px] flex-shrink-0">
//           {/* Background blob */}
//           <Image
//             src="/images/services/sample-bg.svg"
//             alt="sample-bg"
//             height={794}
//             width={794}
//             className="w-[300px] lg:w-full max-w-[300px] xs:max-w-[500px] sm:max-w-[600px] md:max-w-[700px] lg:max-w-[794px] mx-auto"
//           />

//           {/* Front jacket image */}
//           {/* <Image
//             src={sampleImageFront || "/placeholder.svg"}
//             alt="sample-front-picture"
//             height={553}
//             width={530}
//             className={`absolute
//               ${
//                 isMobile
//                   ? "top-4 left-7 w-[180px] xs:w-[220px] sm:w-[250px]"
//                   : isTablet
//                   ? "top-4 left-0 w-[300px]"
//                   : "top-10 left-[-50px] w-[530px]"
//               }`}
//           /> */}

//           {/* Back jacket image */}
//           {/* <Image
//             src={sampleImageBack || "/placeholder.svg"}
//             alt="sample-back-picture"
//             height={553}
//             width={530}
//             className={`absolute
//               ${
//                 isSmallDevices
//                   ? "top-[%] right-7 w-[180px] xs:w-[220px] sm:w-[250px]"
//                   : isMobile
//                   ? "top-[20%] right-7 w-[180px] xs:w-[220px] sm:w-[250px]"
//                   : isTablet
//                   ? "top-[30%] right-12 w-[300px]"
//                   : "top-[20%] right-[-30px] w-[530px]"
//               }`}
//           /> */}

//           {/* Info buttons */}
//           {!isMobile && (
//             <>
//               <div
//                 className="absolute z-10"
//                 style={{
//                   top: isMobile ? "30%" : isTablet ? "25%" : "160px",
//                   left: isMobile ? "30%" : isTablet ? "25%" : "20%",
//                 }}
//                 onMouseOver={handleHover1}
//                 onMouseLeave={handleLeave1}
//               >
//                 <ShowSampleBoxButton
//                   handleHover1={handleHover1}
//                   handleLeave1={handleLeave1}
//                 />
//               </div>

//               <div
//                 className="absolute z-10"
//                 style={{
//                   top: isMobile ? "70%" : isTablet ? "65%" : "340px",
//                   right: isMobile ? "30%" : isTablet ? "25%" : "190px",
//                 }}
//                 onMouseOver={handleHover2}
//                 onMouseLeave={handleLeave2}
//               >
//                 <ShowSampleBoxButton
//                   handleHover2={handleHover2}
//                   handleLeave2={handleLeave2}
//                 />
//               </div>
//             </>
//           )}

//           {/* Mobile info boxes - always visible on mobile */}
//           {isMobile && (
//             <div className="mt-4 space-y-4">
//               <SampleBox
//                 heading="Front Design"
//                 text="Lorem Ipsum is simply dummy text of the printing and type"
//                 className="bg-[#0066CC] rounded-lg p-4"
//               />
//               <SampleBox
//                 heading="Back Design"
//                 text="Lorem Ipsum is simply dummy text of the printing and type"
//                 className="bg-[#0066CC] rounded-lg p-4"
//               />
//             </div>
//           )}
//         </div>

//         {/* Back Design Info Box - Only visible on desktop */}
//         <div className="hidden lg:block lg:w-[330px] lg:flex-shrink-0">
//           {shouldRender2 && (
//             <div
//               className={`ml-[-50px] transition-opacity duration-500 ease-in-out ${
//                 showDisplayBox2
//                   ? "fade-in opacity-100 visible"
//                   : "fade-out opacity-0"
//               }`}
//             >
//               <SampleBox
//                 heading="Back Design"
//                 text="Lorem Ipsum is simply dummy text of the printing and type"
//               />
//             </div>
//           )}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Sample;
