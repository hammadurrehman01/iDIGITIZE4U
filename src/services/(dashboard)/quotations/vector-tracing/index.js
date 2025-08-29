import { API_BASE_URL, WEBSITE_NAME } from "@/lib/environments";
import axios from "axios";

export const createVectorTracing = async (formName, data, token, orderId) => {
  try {
    const response = await axios.post(
      `${API_BASE_URL}/${WEBSITE_NAME}/${formName}/vector-tracing${
        orderId ? `/${orderId}` : ""
      }`,
      data,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    return response;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.error("Axios Error:", error.response?.data || error.message);
      throw new Error(
        error.response?.data?.message ||
          "An error occurred during submitting the form"
      );
    } else {
      console.error("Unexpected Error:", error);
      throw new Error("Something went wrong");
    }
  }
};

export const QuotationColorModel = async (token) => {
  const res = await axios.get(`${API_BASE_URL}/${WEBSITE_NAME}/color_model`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return await res.data;
};
