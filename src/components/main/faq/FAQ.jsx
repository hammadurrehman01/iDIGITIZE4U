"use client";

import BannerImg from "@/assets/webp/faq-banner.webp";
import Image from "next/image";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/primaryTabsVertical";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/primaryAccordion";
import { FaPhone } from "react-icons/fa";
import { MdMail, MdLocationOn } from "react-icons/md";
import { useEffect, useState } from "react";
import { getAll } from "@/services/faqs";
import Loader from "@/components/core/Loader";

function FAQ() {
  const [faqs, setFaqs] = useState([]);

  useEffect(() => {
    const fetchFAQs = async () => {
      try {
        const response = await getAll();
        setFaqs(response.data.response);
      } catch (error) {
        console.error("Error fetching FAQs:", error.message);
      }
    };

    fetchFAQs();
  }, []);

  return (
    <div>
      <section className="bg-[#CFE1F5] overflow-hidden">
        <div className="flex justify-start pt-[30px] max-lg:justify-center max-lg:py-[40px]">
          <Image
            alt="FAQs"
            src={BannerImg}
            width={566}
            height={366}
            className="max-xl:w-[400px] max-lg:hidden"
          />
          <div className="max-w-[750px] ml-[150px] mt-[60px] max-2xl:ml-[60px] max-xl:mt-[30px] max-lg:mt-0 max-lg:ml-0 max-lg:text-center max-lg:px-[20px]">
            <h1 className="text-[50px] text-primary font-extrabold capitalize leading-normal mb-[5px] max-xl:text-[32px]">
              FAQs
            </h1>
            <p className="text-[16px] text-[#676767] leading-[26px] font-normal tracking-[0.32px]">
              Have questions about our custom embroidery digitizing or vector
              tracing services? We’re here to help! Explore our FAQ section for
              quick solutions to your queries, from pricing to design processes.
              Can’t find what you need? Contact us anytime at 855-344-4872.
            </p>
          </div>
        </div>
      </section>
      <section className="py-[80px] px-[10px] max-lg:py-[40px]">
        <div className="max-w-[1400px] mx-auto">
          <div className="mt-[20px]">
            {faqs && faqs.length !== 0 ? (
              <Tabs defaultValue="0" className="">
                <div className="flex justify-start gap-x-[24px] max-lg:block">
                  <div>
                    <TabsList className="w-[340px] max-lg:w-full">
                      {faqs.map(
                        (faq, index) =>
                          faq.faqs &&
                          faq.faqs.length > 0 && (
                            <TabsTrigger key={index} value={index.toString()}>
                              {faq.category}
                            </TabsTrigger>
                          )
                      )}
                    </TabsList>
                    <div className="bg-black rounded-[5px] py-[25px] px-[30px] max-lg:hidden">
                      <h3 className="text-white text-[20px] font-bold mb-[20px]">
                        Customer service
                      </h3>
                      <ul>
                        <li>
                          <a
                            href="#"
                            className="text-white text-[16px] font-bold my-[5px] inline-flex items-center gap-x-[20px]"
                          >
                            <FaPhone /> +123 456 789
                          </a>
                        </li>
                        <li>
                          <a
                            href="mailto:order@idigitize4u.com"
                            className="text-white text-[16px] font-bold my-[5px] inline-flex items-center gap-x-[20px]"
                          >
                            <MdMail /> order@idigtitize4u.com
                          </a>
                        </li>
                        <li>
                          <a
                            href="#"
                            className="text-white text-[16px] font-bold my-[5px] inline-flex items-center gap-x-[20px]"
                          >
                            <MdLocationOn /> loreim ipsum dollor sit
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className="w-full">
                    {faqs.map((faqCategory, index) => (
                      <TabsContent key={index} value={index.toString()}>
                        <div>
                          <h2 className="text-center lg:text-left text-[45px] lg:text-[35px] text-black font-bold leading-tight mb-[20px] max-lg:text-[25px]">
                            {faqCategory.category}
                          </h2>

                          {faqCategory.faqs.length > 0 ? (
                            <Accordion
                              type="single"
                              collapsible
                              className="w-full"
                            >
                              {faqCategory.faqs.map((item, faqIndex) => (
                                <AccordionItem
                                  key={item.id}
                                  value={`item-${faqIndex}`}
                                >
                                  <AccordionTrigger>
                                    {item.question}
                                  </AccordionTrigger>
                                  <AccordionContent>
                                    <p className="text-[14px] text-[#777] leading-[26px]">
                                      {item.answer}
                                    </p>
                                  </AccordionContent>
                                </AccordionItem>
                              ))}
                            </Accordion>
                          ) : (
                            <p className="text-[#777] text-sm text-center lg:text-left">
                              No FAQs available in this category.
                            </p>
                          )}
                        </div>
                      </TabsContent>
                    ))}
                  </div>
                </div>
              </Tabs>
            ) : (
              <Loader />
            )}
          </div>
        </div>
        <div className="mt-5 lg:mt-0 bg-black rounded-[5px] py-[25px] px-[30px] hidden max-lg:block">
          <h3 className="text-white text-[20px] font-bold mb-[20px]">
            Customer service
          </h3>
          <ul>
            <li>
              <a
                href="#"
                className="text-white text-[16px] font-bold my-[5px] inline-flex items-center gap-x-[20px]"
              >
                <FaPhone /> +123 456 789
              </a>
            </li>
            <li>
              <a
                href="#"
                className="text-white text-[16px] font-bold my-[5px] inline-flex items-center gap-x-[20px]"
              >
                <MdMail /> info@idigtitize4u.com
              </a>
            </li>
            <li>
              <a
                href="#"
                className="text-white text-[16px] font-bold my-[5px] inline-flex items-center gap-x-[20px]"
              >
                <MdLocationOn /> loreim ipsum dollor sit
              </a>
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}

export default FAQ;
