import { getBlogsTags } from "@/services/(blogs)/getBlogsTags";
import { useEffect, useState } from "react";

const useBlogsTags = (page = 1) => {
  const [tagsLoading, setTagsLoading] = useState(true);
  const [tags, setTags] = useState([]);

  useEffect(() => {
    const fetchBlogsTags = async () => {
      setTagsLoading(true);
      try {
        const response = await getBlogsTags();
        setTags(response.data.response);
      } catch (err) {
        console.error("Error fetching tags:", err.message);
      } finally {
        setTagsLoading(false);
      }
    };

    fetchBlogsTags();
  }, [page]);

  return { tags, tagsLoading };
};

export default useBlogsTags;
