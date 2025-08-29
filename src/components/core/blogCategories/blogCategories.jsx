import { convertToSlug } from "@/lib/utils";
import Link from "next/link";

function BlogCategories({ categories }) {
  return (
    <div>
      <span className="text-[20px] text-black font-normal uppercase mb-[20px]">
        Category
      </span>
      <div>
        <ul>
          {categories &&
            categories.length > 0 &&
            categories.map((category) => (
              <li key={category.id} className="my-[10px]">
                <Link
                  href={`/category/${convertToSlug(category.name)}`}
                  className="text-[16px] font-normal flex justify-start items-center gap-x-[10px] cursor-pointer hover:text-accent hover:font-semibold transition-all"
                >
                  {category.name}
                </Link>
              </li>
            ))}
        </ul>
      </div>
    </div>
  );
}

export default BlogCategories;
