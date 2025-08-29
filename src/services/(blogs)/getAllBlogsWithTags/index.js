import { API_BASE_URL, WEBSITE_NAME } from "@/lib/environments";
import axios from "axios";

export const getAllBlogsWithTags = async (page, per_page = 1, blog_tag) => {
  try {
    const params = {
      page,
      per_page,
      blog_tag,
    };
    const response = await axios.get(`${API_BASE_URL}/${WEBSITE_NAME}/blog`, {
      params,
    });

    return response?.data?.response;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.error("Axios Error:", error.response?.data || error.message);
      throw new Error(
        error.response?.data?.message || "An error occurred during blogs"
      );
    } else {
      console.error("Unexpected Error:", error);
      throw new Error("Something went wrong");
    }
  }
};
