import { API_BASE_URL, WEBSITE_NAME } from "@/lib/environments";
import axios from "axios";

export const getFreeDesignReviews = async (slug, per_page, page = 1) => {
  const params = {
    per_page,
    page,
  };
  try {
    const response = await axios.get(
      `${API_BASE_URL}/${WEBSITE_NAME}/free-design/reviews/${slug}`,
      { params }
    );

    return response.data.response;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.error("Axios Error:", error.response?.data || error.message);
      throw new Error(
        error.response?.data?.message ||
          "An error occurred during free design details"
      );
    } else {
      console.error("Unexpected Error:", error);
      throw new Error("Something went wrong");
    }
  }
};
