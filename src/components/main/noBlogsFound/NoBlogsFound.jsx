import Image from "next/image";

const NoBlogsFound = () => {
  return (
    <div className="col-span-12 max-md:col-span-6 max-sm:col-span-12">
      <span className="font-bold text-[28px]">No Result : 0</span>
      <Image
        alt="Blog & Resources"
        src="/no-blog-available.png"
        width={566}
        height={366}
        className="w-[100px] lg:w-[566px] mx-auto lg:ml-[200px] mt-[20px]"
      />
    </div>
  );
};

export default NoBlogsFound;
