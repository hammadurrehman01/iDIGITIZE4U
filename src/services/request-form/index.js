import { API_BASE_URL, WEBSITE_NAME } from "@/lib/environments";
import axios from "axios";

export const requestForm = async (data) => {
  try {
    const response = await axios.post(
      `${API_BASE_URL}/${WEBSITE_NAME}/service-form-request`,
      data,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );

    return response;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.error("Axios Error:", error.response?.data || error.message);
      throw new Error(
        error.response?.data?.message ||
          "An error occurred during service-form-request"
      );
    } else {
      console.error("Unexpected Error:", error);
      throw new Error("Something went wrong");
    }
  }
};
