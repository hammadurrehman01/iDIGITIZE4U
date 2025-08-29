import { getPricings } from "@/services/pricings";
import { useEffect, useState } from "react";

const usePricings = (slug) => {
  const [pricings, setPricings] = useState([]);

  useEffect(() => {
    const fetchPricings = async () => {
      try {
        const response = await getPricings(slug);
        setPricings(response);
      } catch (err) {
        console.error("Error fetching free design details:", err.message);
      }
    };

    fetchPricings();
  }, []);

  return { pricings };
};

export default usePricings;
