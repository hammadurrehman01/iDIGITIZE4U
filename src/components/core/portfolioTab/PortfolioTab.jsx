import ImagePreviewModal from "@/components/ImagePreviewModal";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/primaryTabs";
import Image from "next/image";
import { useEffect, useState } from "react";

function PortfolioTab({ data }) {
  const [isOpen, setIsOpen] = useState(false);
  const [imageUrl, setImageUrl] = useState("");

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isOpen]);

  return (
    <div className="overflow-hidden">
      <Tabs defaultValue="0" className="">
        <TabsList className="flex justify-center">
          {data?.map((tab, i) => (
            <TabsTrigger key={i} value={i.toString()}>
              {tab?.order_type}
            </TabsTrigger>
          ))}
        </TabsList>
        {data?.map(({ images }, outerIndex) => (
          <TabsContent key={outerIndex} value={outerIndex?.toString()}>
            <div>
              <div className="grid grid-cols-12 gap-[24px]">
                {images?.map((image) => (
                  <div
                    data-aos="fade-up"
                    data-aos-easing="ease-out-cubic"
                    data-aos-duration="1000"
                    key={image?.id}
                    className="col-span-3 max-lg:col-span-6"
                  >
                    <Image
                      onClick={() => {
                        setImageUrl(image?.image_url);
                        setIsOpen(true);
                      }}
                      alt={image?.alt_text}
                      src={image?.image_url}
                      width={340}
                      height={338}
                      className="rounded-[30px]"
                    />
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>
        ))}
      </Tabs>
      <ImagePreviewModal
        isOpen={isOpen}
        setIsOpen={setIsOpen}
        file={imageUrl}
      />
    </div>
  );
}

export default PortfolioTab;
