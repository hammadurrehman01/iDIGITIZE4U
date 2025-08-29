import { getBlogDetails } from "@/services/(blogs)/getBlogDetails";
import { getFreeDesignDetails } from "@/services/(freedesign)/getFreeDesignDetails";
import { getDesignCategory } from "@/services/(gallery)/get-design-category";
import { getOrderTypes } from "@/services/get-order-types";
import { useEffect, useState } from "react";

const useDesignCategory = (order_type_id) => {
  const [designCategories, setDesignCategories] = useState([]);

  useEffect(() => {
    const fetchDesignCategories = async () => {
      try {
        const response = await getDesignCategory(order_type_id);
        setDesignCategories(response);
      } catch (err) {
        console.error("Error fetching design categories:", err.message);
      }
    };

    fetchDesignCategories();
  }, [order_type_id]);

  return { designCategories };
};

export default useDesignCategory;
