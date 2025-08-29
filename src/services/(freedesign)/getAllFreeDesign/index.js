import { API_BASE_URL, WEBSITE_NAME } from "@/lib/environments";
import axios from "axios";

export const getAllFreeDesign = async (
  page,
  per_page = 10,
  query,
  category,
  sort
) => {
  try {
    const params = {
      page,
      per_page,
      query,
      category,
      sort,
    };
    const response = await axios.get(
      `${API_BASE_URL}/${WEBSITE_NAME}/free-design`,
      {
        params,
      }
    );

    return response?.data?.response;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.error("Axios Error:", error.response?.data || error.message);
      throw new Error(
        error.response?.data?.message || "An error occurred during free designs"
      );
    } else {
      console.error("Unexpected Error:", error);
      throw new Error("Something went wrong");
    }
  }
};
