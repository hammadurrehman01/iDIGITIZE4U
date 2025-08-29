"use client";

import BannerImg from "@/assets/webp/gallery-banner.webp";
import CustomPagination from "@/components/core/customPagination/CustomPagination";
import GallerySkeleton from "@/components/core/gallerySkeleton/GallerySkeleton";
import Loader from "@/components/core/Loader";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/primaryTabs";
import {
  Tabs as VTabs,
  TabsContent as VTabsContent,
  TabsList as VTabsList,
  TabsTrigger as VTabsTrigger,
} from "@/components/ui/primaryTabsVertical";
import useOrderTypes from "@/hooks/orderTypes/useOrderTypes";
import { getDesignCategory } from "@/services/(gallery)/get-design-category";
import { getGallery } from "@/services/(gallery)/get-gallery";
import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import { useEffect, useState } from "react";
import ImagePreviewModal from "@/components/ImagePreviewModal";

function Gallery() {
  const [isOpen, setIsOpen] = useState(false);
  const [imageUrl, setImageUrl] = useState("");
  const [selectedOrderTypeId, setSelectedOrderTypeId] = useState(1);
  const [page, setPage] = useState(1);
  const [selectedDesignCategory, setSelectedDesignCategory] =
    useState("Hat Logo");

  const { orderTypes } = useOrderTypes();

  const {
    data: designCategories,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["designCategory", selectedOrderTypeId],
    queryFn: async () => await getDesignCategory(selectedOrderTypeId),
    // enabled: !!page,
    refetchOnWindowFocus: false,
    keepPreviousData: true,
  });

  const { data: gallery } = useQuery({
    queryKey: ["gallery", page, selectedOrderTypeId, selectedDesignCategory],
    queryFn: async () =>
      await getGallery(selectedOrderTypeId, selectedDesignCategory, page, 10),
    // enabled: !!page,
    refetchOnWindowFocus: false,
    keepPreviousData: true,
  });

  const groupedGallery = gallery?.data?.reduce((acc, item) => {
    const key = item.design_category;
    if (!acc[key]) acc[key] = [];
    acc[key].push(item);
    return acc;
  }, {});

  useEffect(() => {
    if (!selectedOrderTypeId || !designCategories?.length) return;

    const categories = designCategories.filter(
      (cat) => String(cat.order_type?.id) === String(selectedOrderTypeId)
    );

    if (categories.length > 0) {
      setSelectedDesignCategory(categories[0].name); // ← auto-select first valid
    } else {
      setSelectedDesignCategory(""); // fallback if no categories found
    }
  }, [selectedOrderTypeId, designCategories]);

  return (
    <div>
      <section className="bg-[#CFE1F5] overflow-hidden">
        <div className="flex justify-start pt-[30px] max-lg:justify-center max-lg:py-[40px]">
          <Image
            alt="Gallery"
            src={BannerImg}
            width={566}
            height={366}
            className="max-xl:w-[400px] max-lg:hidden"
          />
          <div className="max-w-[750px] ml-[150px] mt-[60px] max-2xl:ml-[60px] max-xl:mt-[30px] max-lg:mt-0 max-lg:ml-0 max-lg:text-center max-lg:px-[20px]">
            <h1 className="text-[50px] text-primary font-extrabold capitalize leading-normal mb-[5px] max-xl:text-[32px]">
              Gallery
            </h1>
            <p className="text-[16px] text-[#676767] leading-[26px] font-normal tracking-[0.32px]">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt Lorem ipsum dolor sit amet, consectetur
              adipiscing elit, sed do eiusmod tempor incididunt Lorem ipsum
              dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
              incididunt
            </p>
          </div>
        </div>
      </section>
      {orderTypes && orderTypes.length > 0 ? (
        <div className="max-w-[1400px] mx-auto px-[20px] py-[40px] max-lg:px-[10px]">
          <Tabs
            onValueChange={(val) => {
              setSelectedOrderTypeId(val);
            }}
            defaultValue={"1"}
          >
            <TabsList className="flex justify-center border-b border-b-[#AFAFAF] max-lg:mb-[20px]">
              {orderTypes?.map((type, index) => (
                <TabsTrigger key={index} value={type.id.toString()}>
                  {type.name}
                </TabsTrigger>
              ))}
            </TabsList>

            {orderTypes?.map((orderType) => {
              const filteredCategories = designCategories?.filter(
                (cat) => Number(cat.order_type.id) === Number(orderType.id)
              );

              return (
                <TabsContent key={orderType.id} value={orderType.id.toString()}>
                  {filteredCategories && filteredCategories.length > 0 && (
                    <>
                      <h2 className="text-[55px] text-primary font-extrabold text-center leading-tight max-lg:text-[26px]">
                        {orderType.name}
                      </h2>
                      <hr className="mt-[24px] mb-[40px] border-[#AFAFAF] max-lg:my-[20px]" />
                    </>
                  )}

                  <VTabs
                    onValueChange={(val) => setSelectedDesignCategory(val)}
                    value={selectedDesignCategory}
                  >
                    <div className="flex justify-start gap-x-[24px] max-lg:block">
                      {filteredCategories && filteredCategories.length > 0 ? (
                        <>
                          <div>
                            <VTabsList className="w-[340px] max-lg:w-full">
                              {filteredCategories.map((cat, index) => (
                                <VTabsTrigger key={index} value={cat.name}>
                                  {cat.name}
                                </VTabsTrigger>
                              ))}
                            </VTabsList>
                          </div>

                          <div className="w-full">
                            {filteredCategories.map((cat, index) => {
                              const categoryImages =
                                groupedGallery?.[cat.name] || [];

                              return (
                                <VTabsContent key={index} value={cat.name}>
                                  <div className="flex flex-wrap gap-5">
                                    {categoryImages &&
                                    categoryImages.length > 0 ? (
                                      categoryImages.map((item, index) => (
                                        <div
                                          key={index}
                                          className="w-[calc(33.333%-16px)] max-md:w-[calc(50%-12px)] max-sm:w-full"
                                        >
                                          <Image
                                            onClick={() => {
                                              setImageUrl(item.image_url);
                                              setIsOpen(true);
                                            }}
                                            alt={
                                              item.alt_text ?? item.image_name
                                            }
                                            src={item.image_url}
                                            width={340}
                                            height={338}
                                            className="rounded-[30px]"
                                          />
                                        </div>
                                      ))
                                    ) : (
                                      <GallerySkeleton />
                                    )}
                                    <CustomPagination
                                      className="w-full"
                                      page={page}
                                      setPage={setPage}
                                      pagination={gallery?.meta?.pagination}
                                    />
                                  </div>
                                </VTabsContent>
                              );
                            })}
                          </div>
                        </>
                      ) : (
                        <div className="w-full text-center text-gray-500 py-10 text-lg font-medium">
                          There are no galleries to show.
                        </div>
                      )}
                    </div>
                  </VTabs>
                </TabsContent>
              );
            })}
          </Tabs>
        </div>
      ) : (
        <Loader className="py-60" />
      )}
      <ImagePreviewModal
        isOpen={isOpen}
        setIsOpen={setIsOpen}
        file={imageUrl}
      />
    </div>
  );
}

export default Gallery;
