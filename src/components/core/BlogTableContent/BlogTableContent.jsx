"use client";

import { useEffect } from "react";

const BlogTableContent = ({ content }) => {
  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  useEffect(() => {
    const tocContainer = document.querySelector(".toc");

    const handleTocClick = (e) => {
      const target = e.target.closest("a");
      if (target && tocContainer.contains(target)) {
        const href = target.getAttribute("href");
        if (href && href.startsWith("#")) {
          e.preventDefault();
          e.stopPropagation();
          const targetId = href.slice(1);
          scrollToSection(targetId);
        }
      }
    };

    tocContainer.addEventListener("click", handleTocClick);

    return () => {
      tocContainer.removeEventListener("click", handleTocClick);
    };
  }, []);

  return (
    <div className="bg-[#2C7DD4] px-[30px] py-[30px] rounded-[20px] max-lg:px-[20px] max-md:px-[10px] max-md:py-[20px]">
      <p className="text-[35px] font-bold text-white text-center max-lg:text-[25px]">
        Table of Contents
      </p>
      <span
        className="text-white toc"
        dangerouslySetInnerHTML={{
          __html: content,
        }}
      />
    </div>
  );
};

export default BlogTableContent;
