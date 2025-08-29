"use client";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import FreeDesignCategories from "./FreeDesignCategories";
import { useState } from "react";
import { FaFilter } from "react-icons/fa";

function FreeDesignSidebar({
  categories,
  selectedCategory,
  setSelectedCategory,
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <div className="max-lg:hidden">
        <FreeDesignCategories
          categories={categories}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
        />
      </div>
      <div className="justify-between items-center hidden max-lg:flex">
        <span className="text-[16px] text-black font-medium uppercase">
          Catagory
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
            <FreeDesignCategories selectedCategory={selectedCategory} />
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}

export default FreeDesignSidebar;
