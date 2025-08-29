import { API_BASE_URL, WEBSITE_NAME } from "@/lib/environments";
import axios from "axios";

export const forgotPassword = async (data, access_token) => {
  try {
    const response = await axios.post(
      `${API_BASE_URL}/${WEBSITE_NAME}/customer/password/forgot`,
      {
        ...data,
        website: { id: 3 },
      },
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${access_token}`,
        },
      }
    );

    return response;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.error("Axios Error:", error.response?.data || error.message);
      throw new Error(
        (error.response?.data?.errors?.email ?? [])[0] ||
          (error.response?.data?.errors?.password ?? [])[0] ||
          error.response?.data?.message ||
          "An error occurred during reset password"
      );
    } else {
      console.error("Unexpected Error:", error);
      throw new Error("Something went wrong");
    }
  }
};
