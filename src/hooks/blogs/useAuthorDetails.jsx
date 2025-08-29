import { getAuthorDetails } from "@/services/(blogs)/getAuthorDetails";
import { getBlogDetails } from "@/services/(blogs)/getBlogDetails";
import { useEffect, useState } from "react";

const useAuthorDetails = (name) => {
  const [authorLoading, setAuthorLoading] = useState(false);
  const [author, setAuthor] = useState(null);

  useEffect(() => {
    const fetchAuthorDetails = async () => {
      setAuthorLoading(true);
      try {
        const response = await getAuthorDetails(name);
        setAuthor(response);
      } catch (err) {
        console.error("Error fetching author details:", err.message);
      } finally {
        setAuthorLoading(false);
      }
    };

    fetchAuthorDetails();
  }, []);

  return { author, authorLoading };
};

export default useAuthorDetails;
