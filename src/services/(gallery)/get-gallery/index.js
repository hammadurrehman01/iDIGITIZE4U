import { API_BASE_URL, WEBSITE_NAME } from "@/lib/environments";
import axios from "axios";

export const getGallery = async (
  order_type_id,
  design_category,
  page = 1,
  per_page = 10
) => {
  const params = {
    order_type_id,
    design_category,
    page,
    per_page,
  };
  try {
    const response = await axios.get(
      `${API_BASE_URL}/${WEBSITE_NAME}/gallery`,
      { params }
    );

    return response.data.response;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.error("Axios Error:", error.response?.data || error.message);
      throw new Error(
        error.response?.data?.message || "An error occurred during gallery`"
      );
    } else {
      console.error("Unexpected Error:", error);
      throw new Error("Something went wrong");
    }
  }
};
