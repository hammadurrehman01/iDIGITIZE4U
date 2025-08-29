import { getFreeDesignDownload } from "@/services/(freedesign)/getFreeDesignDownload";
import { useEffect, useState } from "react";

const useFreeDesignDownload = (slug, token) => {
  const [data, setData] = useState(null);

  useEffect(() => {
    const fetchFreeDesignDownload = async () => {
      try {
        const response = await getFreeDesignDownload(slug, token);
        setData(response);
      } catch (err) {
        console.error("Error fetching free design details:", err.message);
      }
    };

    fetchFreeDesignDownload();
  }, []);

  return { data };
};

export default useFreeDesignDownload;
