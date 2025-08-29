import { Input } from "@/components/ui/input";
import { useRouter } from "next/navigation";
import React from "react";
import { CiSearch } from "react-icons/ci";

const BlogSearchBar = ({ query, setQuery }) => {
  const router = useRouter();
  const handleNavigate = (q) => {
    if (!q) return;

    router.push(`/search?query=${q}`);
  };
  return (
    <section className="overflow-hidden w-[330px]">
      <div className="relative w-full">
        <Input
          type="text"
          id="search"
          placeholder="Search"
          className="pl-[20px]"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button
          onClick={() => handleNavigate(query)}
          className="absolute right-[20px] top-[12px]"
        >
          <CiSearch size={24} />
        </button>{" "}
      </div>
    </section>
  );
};

export default BlogSearchBar;
