import { getBlogDetails } from "@/services/(blogs)/getBlogDetails";
import { getFreeDesignDetails } from "@/services/(freedesign)/getFreeDesignDetails";
import { useEffect, useState } from "react";

const useFreeDesignDetails = (slug) => {
  const [freeDesign, setFreeDesign] = useState(null);

  useEffect(() => {
    const fetchFreeDesignDetails = async () => {
      try {
        const response = await getFreeDesignDetails(slug);
        setFreeDesign(response);
      } catch (err) {
        console.error("Error fetching free design details:", err.message);
      }
    };

    fetchFreeDesignDetails();
  }, []);

  return { freeDesign };
};

export default useFreeDesignDetails;
