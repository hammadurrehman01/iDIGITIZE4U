import { getBlogDetails } from "@/services/(blogs)/getBlogDetails";
import { getFreeDesignDetails } from "@/services/(freedesign)/getFreeDesignDetails";
import { getOrderTypes } from "@/services/get-order-types";
import { useEffect, useState } from "react";

const useOrderTypes = (slug) => {
  const [orderTypes, setOrderTypes] = useState([]);

  useEffect(() => {
    const fetchOrderTypes = async () => {
      try {
        const response = await getOrderTypes();
        setOrderTypes(response);
      } catch (err) {
        console.error("Error fetching order types:", err.message);
      }
    };

    fetchOrderTypes();
  }, []);

  return { orderTypes };
};

export default useOrderTypes;
