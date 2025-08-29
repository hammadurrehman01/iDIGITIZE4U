import React from "react";

function FreeDesignCategories({
  categories,
  selectedCategory,
  setSelectedCategory,
}) {
  const handleSetCategories = (index) => {
    setSelectedCategory((prev) => {
      const categoryId = index + 1;
      if (prev.includes(categoryId)) {
        return prev.filter((id) => id !== categoryId);
      } else {
        return [...prev, categoryId];
      }
    });
  };
  return (
    <div>
      <h2 className="text-[20px] text-black font-normal uppercase mb-[20px]">
        Category
      </h2>
      <div>
        <ul>
          {categories &&
            categories.length > 0 &&
            categories.map((category, index) => (
              <li key={category.id} className="my-[10px]">
                <label className="text-[16px] font-normal flex justify-start items-center gap-x-[10px] cursor-pointer">
                  <input
                    checked={selectedCategory.includes(index + 1)}
                    onChange={() => handleSetCategories(index)}
                    type="checkbox"
                    name="text-shape"
                    className="scale-[1.3]"
                  />{" "}
                  {category.name}
                </label>
              </li>
            ))}
        </ul>
      </div>
      <button
        onClick={() => setSelectedCategory([])}
        className="w-full text-[14px] font-bold uppercase border border-black py-[12px] rounded-[10px] mt-[20px] hover:shadow-xl transition-all"
      >
        Clear Filter
      </button>
    </div>
  );
}

export default FreeDesignCategories;
