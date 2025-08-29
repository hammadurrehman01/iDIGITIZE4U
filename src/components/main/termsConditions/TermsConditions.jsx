import TermsImg from "@/assets/webp/terms-img.webp";
import TermImg from "@/assets/png/terms-and-condition.png";
import Image from "next/image";

function TermsConditions() {
  return (
    <div>
      <section className="bg-[#CFE1F5] overflow-hidden">
        <div className="flex justify-start pt-[30px] max-lg:justify-center max-lg:py-[40px]">
          <Image
            alt="Terms and conditions"
            src={TermsImg}
            width={566}
            height={366}
            className="max-xl:w-[400px] max-lg:hidden"
          />
          <div className="max-w-[750px] ml-[150px] mt-[60px] max-2xl:ml-[60px] max-xl:mt-[30px] max-lg:mt-0 max-lg:ml-0 max-lg:text-center max-lg:px-[20px]">
            <h1 className="text-[50px] text-primary font-extrabold capitalize leading-normal mb-[5px] max-xl:text-[32px]">
              Terms and conditions
            </h1>
            <p className="text-[16px] text-[#676767] leading-[26px] font-normal tracking-[0.32px]">
              Explore the terms and conditions for iDIGITIZE4U’s custom
              embroidery digitizing and vector tracing services. These
              guidelines ensure a transparent and fair process for all projects.
              Have questions? Contact us anytime at 855-344-4872 for
              clarification.
            </p>
          </div>
        </div>
      </section>
      <div className="max-w-[1400px] mx-auto px-[20px] py-[80px] max-lg:py-[40px] max-lg:px-[10px]">
        <section>
          <div className="bg-primary rounded-[20px] py-[50px] max-lg:py-0">
            <div className="flex items-center h-full px-[50px] max-lg:py-[30px] max-lg:px-[30px]">
              <p className="text-[20px] text-white font-normal leading-[38px] max-lg:leading-[25px] max-lg:text-[16px]">
                Welcome to iDIGITIZE4U! By accessing and using our website, you
                agree to follow and be bound by the terms and conditions
                outlined below. If you don’t agree with these terms, we kindly
                ask that you refrain from using our site. Let’s keep things
                clear and fair for everyone.
              </p>
            </div>
          </div>
        </section>
        <section>
          <h2 className="text-[32px] text-black font-extrabold leading-normal italic pt-[30px] max-lg:text-[24px] max-lg:pt-[20px]">
            1. Intellectual Property
          </h2>
          <p
            className={`relative text-[20px] text-black font-normal leading-[25px] mt-[10px] max-lg:text-[16px] pl-[32px] before:absolute before:top-1 before:left-0 before:content-[url(/images/check-icon.svg)]`}
          >
            All content on this website—including text, images, logos, graphics,
            and designs—belongs to iDIGITIZE4U and is protected by copyright and
            other intellectual property laws. Unauthorized use, reproduction, or
            distribution of any content is strictly prohibited. Want to see some
            of our work? Check out our gallery for inspiration!
          </p>
          <h2 className="text-[32px] text-black font-extrabold leading-normal italic pt-[30px] max-lg:text-[24px] max-lg:pt-[20px]">
            2. Use of Our Services
          </h2>
          <p
            className={`relative text-[20px] text-black font-normal leading-[25px] mt-[10px] max-lg:text-[16px] pl-[32px] before:absolute before:top-1 before:left-0 before:content-[url(/images/check-icon.svg)]`}
          >
            We provide top-notch embroidery digitizing services, vector tracing,
            and more. By using our services, you agree not to use our website
            for any unlawful or unauthorized purposes. Let’s keep things ethical
            and legal.
          </p>
          <h2 className="text-[32px] text-black font-extrabold leading-normal italic pt-[30px] max-lg:text-[24px] max-lg:pt-[20px]">
            3. Order Placement and Acceptance
          </h2>
          <p
            className={`relative text-[20px] text-black font-normal leading-[25px] mt-[10px] max-lg:text-[16px] pl-[32px] before:absolute before:top-1 before:left-0 before:content-[url(/images/check-icon.svg)]`}
          >
            When you place an order with iDIGITIZE4U, you’re making an offer to
            purchase our services. We reserve the right to accept or decline any
            order at our discretion. If your order is accepted, you’ll receive a
            confirmation email with all the details. Ready to get started?
            Explore our pricing page for more info
          </p>
          <h2 className="text-[32px] text-black font-extrabold leading-normal italic pt-[30px] max-lg:text-[24px] max-lg:pt-[20px]">
            4. Pricing and Payments
          </h2>
          <p
            className={`relative text-[20px] text-black font-normal leading-[25px] mt-[10px] max-lg:text-[16px] pl-[32px] before:absolute before:top-1 before:left-0 before:content-[url(/images/check-icon.svg)]`}
          >
            Our pricing is clearly listed on the website and is subject to
            change without prior notice. All payments are due at the time of
            order placement, and we accept secure online payment methods. See
            accepted payment options in our footer below or on our contact page.
          </p>
          <h2 className="text-[32px] text-black font-extrabold leading-normal italic pt-[30px] max-lg:text-[24px] max-lg:pt-[20px]">
            5. Refunds and Cancellations
          </h2>
          <p
            className={`relative text-[20px] text-black font-normal leading-[25px] mt-[10px] max-lg:text-[16px] pl-[32px] before:absolute before:top-1 before:left-0 before:content-[url(/images/check-icon.svg)]`}
          >
            We’ve outlined our policies for refunds and cancellations in detail.
            Please review our refund policy carefully before placing an order to
            understand your options.
          </p>
          <h2 className="text-[32px] text-black font-extrabold leading-normal italic pt-[30px] max-lg:text-[24px] max-lg:pt-[20px]">
            6. Accuracy of Information
          </h2>
          <p
            className={`relative text-[20px] text-black font-normal leading-[25px] mt-[10px] max-lg:text-[16px] pl-[32px] before:absolute before:top-1 before:left-0 before:content-[url(/images/check-icon.svg)]`}
          >
            We work hard to ensure all information on our site is accurate and
            up-to-date, but we can’t guarantee it’s always perfect. We reserve
            the right to correct any errors or omissions as needed. If you spot
            something off, let us know via contact us.
          </p>
          <h2 className="text-[32px] text-black font-extrabold leading-normal italic pt-[30px] max-lg:text-[24px] max-lg:pt-[20px]">
            7. Third-Party Links
          </h2>
          <p
            className={`relative text-[20px] text-black font-normal leading-[25px] mt-[10px] max-lg:text-[16px] pl-[32px] before:absolute before:top-1 before:left-0 before:content-[url(/images/check-icon.svg)]`}
          >
            Our site may include links to third-party websites for your
            convenience. We’re not responsible for their content or practices
            and don’t endorse them. Browse at your own discretion.
          </p>
          <h2 className="text-[32px] text-black font-extrabold leading-normal italic pt-[30px] max-lg:text-[24px] max-lg:pt-[20px]">
            8. Privacy Policy
          </h2>
          <p
            className={`relative text-[20px] text-black font-normal leading-[25px] mt-[10px] max-lg:text-[16px] pl-[32px] before:absolute before:top-1 before:left-0 before:content-[url(/images/check-icon.svg)]`}
          >
            Your privacy matters to us. Please take a moment to read our privacy
            policy to understand how we collect, use, and protect your personal
            information.
          </p>
          <h2 className="text-[32px] text-black font-extrabold leading-normal italic pt-[30px] max-lg:text-[24px] max-lg:pt-[20px]">
            9. Indemnification
          </h2>
          <p
            className={`relative text-[20px] text-black font-normal leading-[25px] mt-[10px] max-lg:text-[16px] pl-[32px] before:absolute before:top-1 before:left-0 before:content-[url(/images/check-icon.svg)]`}
          >
            By using our website, you agree to indemnify and hold iDIGITIZE4U,
            its affiliates, employees, and agents harmless from any claims,
            liabilities, damages, or expenses that arise from your use of the
            site or violation of these terms.
          </p>
          <h2 className="text-[32px] text-black font-extrabold leading-normal italic pt-[30px] max-lg:text-[24px] max-lg:pt-[20px]">
            10. Governing Law and Jurisdiction
          </h2>
          <p
            className={`relative text-[20px] text-black font-normal leading-[25px] mt-[10px] max-lg:text-[16px] pl-[32px] before:absolute before:top-1 before:left-0 before:content-[url(/images/check-icon.svg)]`}
          >
            These terms and conditions are governed by the laws of the United
            States of America. Any disputes will be resolved under the exclusive
            jurisdiction of U.S. courts.
          </p>
          <h2 className="text-[32px] text-black font-extrabold leading-normal italic pt-[30px] max-lg:text-[24px] max-lg:pt-[20px]">
            11. Modifications to Terms
          </h2>
          <p
            className={`relative text-[20px] text-black font-normal leading-[25px] mt-[10px] max-lg:text-[16px] pl-[32px] before:absolute before:top-1 before:left-0 before:content-[url(/images/check-icon.svg)]`}
          >
            These terms and conditions are governed by the laws of the United
            States of America. Any disputes will be resolved under the exclusive
            jurisdiction of U.S. courts.
          </p>
          <div className="bg-primary py-[20px] px-[50px] text-center rounded-[30px] mt-[50px] max-lg:px-[10px]">
            <h2 className="text-[32px] text-white font-extrabold leading-normal max-lg:text-[24px] text-center">
              Questions or Concerns?
            </h2>
            <p
              className={`relative text-[20px] text-white font-normal leading-[25px] mt-[10px] max-lg:text-[16px] max-w-[980px] text-center mx-auto`}
            >
              If anything in these terms isn’t clear or you’d like to discuss
              them, please reach out to us at support@idigitize4u.com or call us
              at 855-344-4872. We’re here to help!
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}

export default TermsConditions;
