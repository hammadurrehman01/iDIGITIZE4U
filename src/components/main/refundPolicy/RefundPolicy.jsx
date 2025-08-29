import RefundBImg from "@/assets/webp/refund-banner.webp";
import RefundImg from "@/assets/png/refund-img.png";
import RefundIcon1Svg from "@/assets/svg/refund-icon1.svg";
import RefundIcon2Svg from "@/assets/svg/refund-icon2.svg";
import RefundIcon3Svg from "@/assets/svg/refund-icon3.svg";
import Image from "next/image";


function RefundPolicy() {
  return (
    <div>
      <section className="bg-[#CFE1F5] overflow-hidden">
        <div className="flex justify-start pt-[30px] max-lg:justify-center max-lg:py-[40px]">
          <Image
            alt="refund policy"
            src={RefundBImg}
            width={566}
            height={366}
            className="max-xl:w-[400px] max-lg:hidden"
          />
          <div className="max-w-[750px] ml-[150px] mt-[60px] max-2xl:ml-[60px] max-xl:mt-[30px] max-lg:mt-0 max-lg:ml-0 max-lg:text-center max-lg:px-[20px]">
            <h1 className="text-[50px] text-primary font-extrabold capitalize leading-normal mb-[5px] max-xl:text-[32px]">
            refund policy
            </h1>
            <p className="text-[16px] text-[#676767] leading-[26px] font-normal tracking-[0.32px]">
            Learn about iDIGITIZE4U’s refund policy for our custom embroidery digitizing and vector tracing services. We’re committed to ensuring your experience is hassle-free and transparent. Need clarification? Contact us anytime at 855-344-4872.
            </p>
          </div>
        </div>
      </section>
      <div className="max-w-[1400px] mx-auto px-[20px] py-[80px] max-lg:py-[40px] max-lg:px-[10px]">
        <section>
            <div className="bg-primary rounded-[20px] py-[50px] max-lg:py-0">
              <div className="flex items-center h-full px-[50px] max-lg:py-[30px] max-lg:px-[30px]">
                <p className="text-[20px] text-white font-normal leading-[38px] max-lg:leading-[25px] max-lg:text-[16px]">
                At iDIGITIZE4U, we’re passionate about delivering top-quality digitizing services and ensuring you’re thrilled with every order. Our refund policy is designed to be clear, fair, and straightforward, so you know exactly what to expect if you need to request a refund. Our dedicated customer support team is always here to help with any questions or concerns about order cancellations or refunds. Here’s how it works:
                </p>
              </div>
            </div>
        </section>
        <section>
          <h2 className="text-[32px] text-black font-extrabold leading-normal italic pt-[40px] max-lg:text-[24px] max-lg:pt-[30px]">
          When We’ll Consider a Refund
          </h2>
          <p className="text-[20px] text-black font-normal leading-[25px] mt-[10px] max-lg:text-[16px]">We’re happy to process refunds for genuine reasons. You may be eligible under these conditions:</p>
          <div className="bg-[#F2F2F2] py-[45px] text-center mt-[40px] overflow-hidden">
            <div className="grid grid-cols-12 gap-[20px]">
              <div className="col-span-4 max-md:col-span-12">
                <div className="max-w-[300px] mx-auto">
                 <Image src={RefundIcon1Svg} alt="Order Cancellation" width={56} height={56} className="mx-auto" />
                    <h3 className="text-black text-[22px] font-medium py-[10px]">Order Cancellation</h3>
                    <p className="text-black text-[16px] font-normal">If you cancel your order within the allowed time frame, you’ll receive a partial refund based on our cancellation policy. Timing matters, so reach out to us as soon as possible!</p>
                </div>
              </div>
              <div className="col-span-4 max-md:col-span-12">
                <div className="max-w-[300px] mx-auto">
                 <Image src={RefundIcon2Svg} alt="Payment Error" width={56} height={56} className="mx-auto" />
                    <h3 className="text-black text-[22px] font-medium py-[10px]">Payment Error</h3>
                    <p className="text-black text-[16px] font-normal">Made a double payment by mistake? No worries—we’ll issue a full refund for the extra transaction quickly and hassle-free.</p>
                </div>
              </div>
              <div className="col-span-4 max-md:col-span-12">
                <div className="max-w-[300px] mx-auto">
                 <Image src={RefundIcon3Svg} alt="Incorrect Product" width={56} height={56} className="mx-auto" />
                    <h3 className="text-black text-[22px] font-medium py-[10px]">Incorrect Product</h3>
                    <p className="text-black text-[16px] font-normal"> If you receive something that doesn’t match your order, you may qualify for a refund or exchange per our return and exchange policy. We’ll make it right for you.</p>
                </div>
              </div>
            </div>
          </div>
          <h2 className="text-[32px] text-black font-extrabold leading-normal italic pt-[40px] max-lg:text-[24px] max-lg:pt-[30px]">
          When Refunds Aren’t Available
          </h2>
          <p className="text-[20px] text-black font-normal leading-[25px] mt-[10px] max-lg:text-[16px]">To keep things fair and sustainable, we can’t offer refunds in these situations:</p>
          <p
            className={`relative text-[20px] text-black font-normal leading-[25px] mt-[20px] max-lg:text-[16px] pl-[32px] before:absolute before:top-1 before:left-0 before:content-[url(/images/check-icon.svg)]`}
          >
            <strong>Change of Mind</strong><br/>
            Decided you don’t want the order after all? Without a valid reason, we’re unable to provide a refund.
          </p>
          <p
            className={`relative text-[20px] text-black font-normal leading-[25px] mt-[20px] max-lg:text-[16px] pl-[32px] before:absolute before:top-1 before:left-0 before:content-[url(/images/check-icon.svg)]`}
          >
            <strong>Quality of End Product</strong><br/>
            We take pride in our craftsmanship. Refunds aren’t available if you’re unhappy with the final design’s appearance or quality.
          </p>
          <p
            className={`relative text-[20px] text-black font-normal leading-[25px] mt-[20px] max-lg:text-[16px] pl-[32px] before:absolute before:top-1 before:left-0 before:content-[url(/images/check-icon.svg)]`}
          >
            <strong>Design Approval</strong><br/>
            If you gave the green light to a design before production, we can’t issue a refund once it’s made.
          </p>
          <p
            className={`relative text-[20px] text-black font-normal leading-[25px] mt-[20px] max-lg:text-[16px] pl-[32px] before:absolute before:top-1 before:left-0 before:content-[url(/images/check-icon.svg)]`}
          >
            <strong>Inactivity During Refund Process</strong><br/>
            We need your timely responses to process a refund. If we don’t hear back, it may delay or prevent your claim.
          </p>
          <p
            className={`relative text-[20px] text-black font-normal leading-[25px] mt-[20px] max-lg:text-[16px] pl-[32px] before:absolute before:top-1 before:left-0 before:content-[url(/images/check-icon.svg)]`}
          >
            <strong>Third-Party Involvement</strong><br/>
            Please deal directly with us—bringing in third parties (like friends or lawyers) complicates things and may void your refund.
          </p>
          <p
            className={`relative text-[20px] text-black font-normal leading-[25px] mt-[20px] max-lg:text-[16px] pl-[32px] before:absolute before:top-1 before:left-0 before:content-[url(/images/check-icon.svg)]`}
          >
            <strong>Accuracy of Information</strong><br/>
            It’s up to you to provide correct details. Errors in your order due to inaccurate info won’t qualify for a refund.
          </p>
          <p
            className={`relative text-[20px] text-black font-normal leading-[25px] mt-[20px] max-lg:text-[16px] pl-[32px] before:absolute before:top-1 before:left-0 before:content-[url(/images/check-icon.svg)]`}
          >
            <strong>Custom Patches</strong><br/>
            Custom patches are made just for you and can’t be resold. Because of their personalized nature, they’re not eligible for returns or refunds.
          </p>
          <h2 className="text-[32px] text-black font-extrabold leading-normal italic pt-[40px] max-lg:text-[24px] max-lg:pt-[30px]">
          Return Shipping Costs
          </h2>
          <p className="text-[20px] text-black font-normal leading-[25px] mt-[10px] max-lg:text-[16px]">In most cases, you’ll need to cover the return shipping costs if a product needs to be sent back for a refund. We’ll let you know the details when you reach out.</p>
          <h2 className="text-[32px] text-black font-extrabold leading-normal italic pt-[40px] max-lg:text-[24px] max-lg:pt-[30px]">
          Custom Patches: A Special Note
          </h2>
          <p className="text-[20px] text-black font-normal leading-[25px] mt-[10px] max-lg:text-[16px]">In most cases, you’ll need to Since custom patches are tailored to your unique design, they’re one-of-a-kind. We can’t resell them, so returns or refunds aren’t an option. Double-check your design before approving it—we want you to love the result!</p>
          <div className="bg-primary py-[20px] px-[50px] text-center rounded-[30px] mt-[50px] max-lg:px-[10px]">
          <h2 className="text-[32px] text-white font-extrabold leading-normal max-lg:text-[24px]">
          We’re Here to Help
          </h2>
          <p className="text-[20px] text-white font-normal leading-[25px] mt-[10px] max-lg:text-[16px]">Our mission is to provide exceptional products and outstanding service. If you’ve got questions about this refund policy or need assistance with a request, don’t hesitate to contact our customer support team. We’re committed to handling every situation fairly and efficiently.</p>
          </div>
        </section>
      </div>
    </div>
  );
}

export default RefundPolicy;
