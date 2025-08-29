import { getFreeDesignsCategories } from "@/services/(freedesign)/getFreeDesignsCategories";
import { useEffect, useState } from "react";

const useFreeDesignsCategories = (page = 1) => {
  const [categoriesLoading, setCategoriesLoading] = useState(true);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const fetchFreeDesignsCategories = async () => {
      setCategoriesLoading(true);
      try {
        const response = await getFreeDesignsCategories();
        setCategories(response.data.response);
      } catch (err) {
        console.error("Error fetching categories:", err.message);
      } finally {
        setCategoriesLoading(false);
      }
    };

    fetchFreeDesignsCategories();
  }, [page]);

  return { categories, categoriesLoading };
};

export default useFreeDesignsCategories;
