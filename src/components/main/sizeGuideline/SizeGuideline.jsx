import BannerImg from "@/assets/webp/guideline-banner.webp";
import PolicyImg from "@/assets/png/privacy-img.png";
import SizeImg1 from "@/assets/png/guideline-img1.png";
import SizeImg2 from "@/assets/png/guideline-img2.png";
import SizeImg3 from "@/assets/png/guideline-img3.png";
import SizeImg4 from "@/assets/png/guideline-img4.png";
import Image from "next/image";

function SizeGuideline() {
  return (
    <div>
      <section className="bg-[#CFE1F5] overflow-hidden">
        <div className="flex justify-start pt-[30px] max-lg:justify-center max-lg:py-[40px]">
          <Image
            alt="Size guideline"
            src={BannerImg}
            width={566}
            height={366}
            className="max-xl:w-[400px] max-lg:hidden"
          />
          <div className="max-w-[540px] ml-[150px] mt-[60px] max-xl:ml-[60px] max-xl:mt-[30px] max-lg:mt-0 max-lg:ml-0 max-lg:text-center max-lg:px-[20px]">
            <h1 className="text-[50px] text-primary font-extrabold capitalize leading-normal mb-[5px] max-xl:text-[32px]">
              Size guideline
            </h1>
            <p className="text-[16px] text-[#474747] font-bold capitalize leading-normal">
              Perfect Your Embroidery with the Right Size Guide
            </p>
            <p className="text-[16px] text-[#474747] font-normal leading-normal">
              Discover the ideal sizes for your custom embroidery digitizing
              projects with iDIGITIZE4U’s Size Guideline. Whether it’s hats,
              shirts, or jackets, we provide expert recommendations to ensure
              your designs fit perfectly. Need assistance? Contact us anytime at
              855-344-4872.
            </p>
          </div>
        </div>
      </section>
      <div className="max-w-[1400px] mx-auto px-[20px] py-[80px] max-lg:py-[40px]">
        <section>
          <div className="grid grid-cols-12 gap-[40px] max-lg:gap-0 items-center">
            <div className="col-span-8 bg-primary rounded-[20px] h-full max-lg:col-span-12">
              <div className="flex items-center h-full px-[50px] max-lg:py-[30px] max-lg:px-[30px]">
                <p className="text-[20px] text-white font-normal leading-[38px] max-lg:leading-[25px] max-lg:text-[16px]">
                  At iDIGITIZE4U, we want your custom embroidery digitizing
                  projects to look flawless. To achieve the best results, it’s
                  important to understand the ideal sizes for embroidery
                  placement on different apparel types. Below, we’ve outlined
                  the standard dimensions and best practices for popular
                  placements like hats, shirts, and jackets. Let’s ensure your
                  design shines!
                </p>
              </div>
            </div>
            <div className="col-span-4 max-lg:hidden">
              <Image src={PolicyImg} alt="PolicyImg" width={496} height={324} />
            </div>
          </div>
        </section>

        <section className="pt-[50px] overflow-hidden">
          <h2 className="text-[40px] text-accent font-normal text-center max-lg:text-[24px]">
            Standard Sizes for Embroidery Placement
          </h2>
          <div className="grid grid-cols-12 gap-[40px] max-lg:gap-[20px] items-center py-[40px] max-lg:py-[20px]">
            <div className="col-span-6 max-lg:col-span-12 max-lg:order-2">
              <div>
                <h3 className="text-black text-[32px] font-extrabold italic max-lg:text-[24px]">
                  Hat / Cap
                </h3>
                <p className="text-[#333] text-[18px] font-normal max-lg:text-[16px]">
                Digitizing on hats offers a highly visible space for hat embroidery, making it an excellent choice for branding. This placement is perfect for logos, team names, or personalized designs, ensuring a polished and professional look. It’s a great option for businesses, teams, or events looking to add a custom touch to headwear.
                </p>
                <h4 className="text-accent text-[18px] font-bold mt-[20px] max-lg:text-[18px]">
                  Dimensions:
                </h4>
                <p className="text-[#333] text-[18px] font-normal max-lg:text-[16px]">
                The standard size for designs on hats is 2.25 inches in height and 4.0 inches in width (57.2 mm by 101.6 mm). Sizes may vary slightly depending on the hat style and placement (e.g., front panel, side, or back).
                </p>
              </div>
            </div>
            <div className="col-span-6 max-lg:col-span-12 max-lg:order-1">
              <div>
                <Image
                  src={SizeImg1}
                  alt="SizeImg1"
                  width={703}
                  height={401}
                  className="mx-auto"
                />
              </div>
            </div>
          </div>
          <div className="grid grid-cols-12 gap-[40px] max-lg:gap-[20px] items-center py-[40px] max-lg:py-[20px]">
            <div className="col-span-6 max-lg:col-span-12">
              <div>
                <Image
                  src={SizeImg2}
                  alt="SizeImg2"
                  width={703}
                  height={401}
                  className="mx-auto"
                />
              </div>
            </div>
            <div className="col-span-6 max-lg:col-span-12">
              <div>
                <h3 className="text-black text-[32px] font-extrabold italic max-lg:text-[24px]">
                Left Chest
                </h3>
                <p className="text-[#333] text-[18px] font-normal max-lg:text-[16px]">
                The left chest area is a popular spot for embroidery, offering a sleek and professional look for logos, names, or other designs. It’s ideal for uniforms, corporate apparel, and promotional clothing, striking a balance between visibility and subtlety. Whether you’re customizing shirts, jackets, or polos, the left chest placement is a versatile choice for both casual and formal settings.
                </p>
                <h4 className="text-accent text-[18px] font-bold mt-[20px] max-lg:text-[18px]">
                  Dimensions:
                </h4>
                <p className="text-[#333] text-[18px] font-normal max-lg:text-[16px]">
                The standard size for this placement is 4.0 inches in height and 3.5 inches in width (101.6 mm by 88.9 mm).
                </p>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-12 gap-[40px] max-lg:gap-[20px] items-center py-[40px] max-lg:py-[20px]">
            <div className="col-span-6 max-lg:col-span-12 max-lg:order-2">
              <div>
                <h3 className="text-black text-[32px] font-extrabold italic max-lg:text-[24px]">
                Front Chest
                </h3>
                <p className="text-[#333] text-[18px] font-normal max-lg:text-[16px]">
                Front chest placement is perfect for bold, eye-catching designs that demand attention. By centering your design, logo, or graphic, this placement ensures maximum visibility and impact. It’s ideal for: <br/>
                &#x2022; T-shirt graphics and slogans <br/>
                &#x2022; Logos and branding elements <br/>
                &#x2022; Creative and personalized designs <br/>
                The front chest offers ample space for your design to stand out, making it a great choice for events, branding, or personal use.
                </p>
                <h4 className="text-accent text-[18px] font-bold mt-[20px] max-lg:text-[18px]">
                  Dimensions:
                </h4>
                <p className="text-[#333] text-[18px] font-normal max-lg:text-[16px]">
                The standard size for front chest designs is 6.0 inches in height and 6.0 inches in width (152.4 mm by 152.4 mm).
                </p>
              </div>
            </div>
            <div className="col-span-6 max-lg:col-span-12 max-lg:order-1">
              <div>
                <Image
                  src={SizeImg3}
                  alt="SizeImg3"
                  width={703}
                  height={401}
                  className="mx-auto"
                />
              </div>
            </div>
          </div>
          <div className="grid grid-cols-12 gap-[40px] max-lg:gap-[20px] items-center py-[40px] max-lg:py-[20px]">
            <div className="col-span-6 max-lg:col-span-12">
              <div>
                <Image
                  src={SizeImg4}
                  alt="SizeImg4"
                  width={703}
                  height={401}
                  className="mx-auto"
                />
              </div>
            </div>
            <div className="col-span-6 max-lg:col-span-12">
              <div>
                <h3 className="text-black text-[32px] font-extrabold italic max-lg:text-[24px]">
                Jacket Back
                </h3>
                <p className="text-[#333] text-[18px] font-normal max-lg:text-[16px]">
                The jacket back provides a large canvas for bold and striking jacket back embroidery. It’s perfect for showcasing detailed designs, logos, or branding for teams and organizations. Whether you’re creating statement pieces or branded uniforms, this placement ensures your design stands out with style.
                </p>
                <h4 className="text-accent text-[18px] font-bold mt-[20px] max-lg:text-[18px]">
                  Dimensions:
                </h4>
                <p className="text-[#333] text-[18px] font-normal max-lg:text-[16px]">
                The maximum size for this placement is 11.0 inches in height and 11.0 inches in width (279.4 mm by 279.4 mm)
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default SizeGuideline;
