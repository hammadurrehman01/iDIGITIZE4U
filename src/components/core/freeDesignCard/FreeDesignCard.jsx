import { shareFreeDesign } from "@/services/(freedesign)/shareFreeDesign";
import Image from "next/image";
import { FaFacebook, FaPinterest } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

function FreeDesignCard({ item, isDetailPage }) {
  const handleShareFreeDesign = async () => await shareFreeDesign(item.slug);
  return (
    <div>
      <div className={`${!isDetailPage && `bg-[#F4F4F4]`} pt-1 rounded-xl`}>
        <div className="flex flex-col items-center px-2 pb-4">
          <div className="group relative  h-[178px] pt-4 pb-[25px] rounded-[20px]">
            {/* Social Icons */}
            <div className="absolute top-[25px] z-[-1] opacity-0 group-hover:z-10 group-hover:opacity-100 transition-all duration-300 ease-in">
              <a
                onClick={handleShareFreeDesign}
                target="_blank"
                href={`https://www.facebook.com/sharer/sharer.php?u=http://localhost:3000/blog/${item.slug}`}
                className="w-[30px] h-[30px] flex justify-center items-center bg-primary rounded-full text-white hover:bg-accent transition-all mb-[10px]"
              >
                <FaFacebook className="text-[16px]" />
              </a>
              <a
                onClick={handleShareFreeDesign}
                target="_blank"
                href={`https://twitter.com/intent/tweet?text=${item.title}&url=http://localhost:3000/${item.slug}`}
                className="w-[30px] h-[30px] flex justify-center items-center bg-primary rounded-full text-white hover:bg-accent transition-all mb-[10px]"
              >
                <FaXTwitter className="text-[14px]" />
              </a>
              <a
                onClick={handleShareFreeDesign}
                target="_blank"
                href={`https://pinterest.com/pin/create/button/?url=http://localhost:3000/${item.slug}`}
                className="w-[30px] h-[30px] flex justify-center items-center bg-primary rounded-full text-white hover:bg-accent transition-all mb-[10px]"
              >
                <FaPinterest className="text-[16px]" />
              </a>
            </div>

            {/* Image (without overflow-hidden parent!) */}
            <div className="w-full h-[178px] rounded-[20px]">
              <Image
                alt="FreedesignImg"
                src={item.featured}
                width={220}
                height={178}
                className=" transform group-hover:scale-110 transition duration-300 ease-out w-full rounded-[20px]"
              />
            </div>
          </div>
          {isDetailPage && (
            <p className="text-center mt-2 text-[14px] lg:text-base w-full ">
              {item.title}
            </p>
          )}
          <div className="mt-2 text-sm flex flex-col items-center w-full">
            <button className="border border-1 px-[50px] w-full py-3 border-black rounded-[10px] mt-3 cursor-pointer hover:bg-primary hover:border-[#F4F4F4] hover:text-white duration-150 ease-in-out transition-all">
              View Now
            </button>
          </div>
        </div>
      </div>
      {!isDetailPage && (
        <p className="text-center text-primary font-semibold mt-2 text-[12px] lg:text-base w-full ">
          {item.title}
        </p>
      )}
    </div>
  );
}

export default FreeDesignCard;
