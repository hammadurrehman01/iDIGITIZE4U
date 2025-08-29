import Image from "next/image";

const ContactMethod = ({ icon, title, description }) => {
  return (
    <div className="bg-[#E6F0FC] rounded-[20px] p-6 lg:pt-10 lg:pb-[49px] lg:px-[43px] flex flex-col items-center text-center shadow-sm">
      <div className="bg-[#0066CC] w-[80px] h-[80px] rounded-full flex items-center justify-center mb-4">
        {icon}
      </div>
      <h3 className="text-black font-bold text-xl mb-2">{title}</h3>
      <a href="mailto:order@idigitize4u.com" className="text-gray-600 text-sm">{description}</a>
    </div>
  );
};

const ContactUsSection = () => {
  const contactMethods = [
    {
      icon: (
        <Image
          src="/images/services/whatsapp.svg"
          alt="whatsapp"
          height={30}
          width={30}
        />
      ),
      title: "WhatsApp",
      description: "Chat with us instantly on WhatsApp at +1(650)547-3914",
    },
    {
      icon: (
        <Image
          src="/images/services/phone.svg"
          alt="whatsapp"
          height={30}
          width={30}
        />
      ),
      title: "Schedule a Call",
      description:
        "Give us a ring at 855-DIG-UISA (855-344-8472) to discuss your project directly",
    },
    {
      icon: (
        <Image
          src="/images/services/message.svg"
          alt="whatsapp"
          height={30}
          width={30}
        />
      ),
      title: "Drop a Message",
      description:
        "Email us at order@idigitize4u.com. We'll get back to you within 24 hours.",
    },
  ];

  return (
    <section className="w-full py-12 md:py-16 bg-gradient-to-br from-[#0066CC] to-[#004494]">
      <div className="container mx-auto px-4 md:pl-[156px] md:pr-[120px]">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {contactMethods.map((method, index) => (
            <ContactMethod
              key={index}
              icon={method.icon}
              title={method.title}
              description={method.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContactUsSection;
