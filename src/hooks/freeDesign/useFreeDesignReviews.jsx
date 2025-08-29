import { getFreeDesignReviews } from "@/services/(freedesign)/getFreeDesignReviews";
import { useEffect, useState } from "react";

const useFreeDesignReviews = (slug, per_page) => {
  const [reviews, setReviews] = useState(null);

  useEffect(() => {
    const fetchFreeDesignReviews = async () => {
      try {
        const response = await getFreeDesignReviews(slug, per_page);
        setReviews(response);
      } catch (err) {
        console.error("Error fetching free design Reviews:", err.message);
      }
    };

    fetchFreeDesignReviews();
  }, []);

  return { reviews };
};

export default useFreeDesignReviews;
