import Link from "next/link";
import Image from "next/image";
import NotFoundImg from "@/assets/webp/notfound-img.webp";

export const metadata = {
  title: "Not Found",
  description: "Not Found Description",
};

export default function NotFound() {
  return (
    <div>
      <Image
        alt="not found"
        src={NotFoundImg}
        width={1680}
        height={803}
        className="w-[100%]"
      />
      <section className="bg-primary py-[60px] px-[20px] text-center max-lg:py-[40px]">
        <h2 className="text-white text-[40px] font-semibold leading-tight max-lg:text-[25px]">
          Oops! Page Not Found
        </h2>
        <p className="text-white text-[20px] font-normal leading-tight mt-[10px] max-lg:text-[16px]">
          The page you are looking for is not exist.
        </p>
        <Link
          href="/"
          className="inline-block text-[16px] font-bold uppercase text-primary bg-white py-[12px] px-[80px] rounded-full mt-[20px] shadow-[2px_5px_4.8px_0px_#0B55A6] hover:shadow-xl hover:scale-[1.1] transition duration-200 ease-out max-lg:px-[40px]"
        >
          Back to Home
        </Link>
      </section>
    </div>
  );
}
