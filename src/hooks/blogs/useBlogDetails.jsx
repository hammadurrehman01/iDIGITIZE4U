import { getBlogDetails } from "@/services/(blogs)/getBlogDetails";
import { useEffect, useState } from "react";

const useBlogsDetails = (slug) => {
  const [blogLoading, setBlogLoading] = useState(false);
  const [blog, setBlog] = useState(null);

  useEffect(() => {
    const fetchBlogDetails = async () => {
      setBlogLoading(true);
      try {
        const response = await getBlogDetails(slug);
        setBlog(response);
      } catch (err) {
        console.error("Error fetching blog details:", err.message);
      } finally {
        setBlogLoading(false);
      }
    };

    fetchBlogDetails();
  }, []);

  return { blog, blogLoading };
};

export default useBlogsDetails;
