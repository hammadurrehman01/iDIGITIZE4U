import { API_BASE_URL, WEBSITE_NAME } from "@/lib/environments";
import axios from "axios";

export const getEmailVerifyStatus = async (access_token) => {
  try {
    const response = await axios.get(
      `${API_BASE_URL}/${WEBSITE_NAME}/customer/verify-status`,
      {
        headers: {
          Authorization: `Bearer ${access_token}`,
        },
      }
    );

    return response;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.error("Axios Error:", error.response?.data || error.message);
      throw new Error(
        error.response?.data?.message ||
          "An error occurred during getting customer status"
      );
    } else {
      console.error("Unexpected Error:", error);
      throw new Error("Something went wrong");
    }
  }
};
