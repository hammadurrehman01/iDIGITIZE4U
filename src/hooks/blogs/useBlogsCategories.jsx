import { getBlogsCategories } from "@/services/(blogs)/getBlogsCategories";
import { useEffect, useState } from "react";

const useBlogsCategories = (page = 1) => {
  const [categoriesLoading, setCategoriesLoading] = useState(true);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const fetchBlogsCategories = async () => {
      setCategoriesLoading(true);
      try {
        const response = await getBlogsCategories();
        setCategories(response.data.response);
      } catch (err) {
        console.error("Error fetching categories:", err.message);
      } finally {
        setCategoriesLoading(false);
      }
    };

    fetchBlogsCategories();
  }, [page]);

  return { categories, categoriesLoading };
};

export default useBlogsCategories;
