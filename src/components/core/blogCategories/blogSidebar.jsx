"use client";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import FreeDesignCategories from "./blogCategories";
import { useState } from "react";
import { FaFilter } from "react-icons/fa";

function BlogSidebar({ categories, name }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <div className="max-lg:hidden">
        <FreeDesignCategories categories={categories} />
      </div>
      <div className="justify-between items-center hidden max-lg:flex">
        <span className="text-[16px] text-black font-medium uppercase">
          Category
        </span>
        <button onClick={() => setIsOpen(true)}>
          <FaFilter />
        </button>
      </div>

      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetContent className="w-[100%] px-[24px]">
          <SheetHeader>
            <SheetTitle></SheetTitle>
          </SheetHeader>
          <div>
            <FreeDesignCategories categories={categories} />
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}

export default BlogSidebar;
