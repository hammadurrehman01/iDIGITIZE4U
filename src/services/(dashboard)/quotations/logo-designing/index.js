import { API_BASE_URL, WEBSITE_NAME } from "@/lib/environments";
import axios from "axios";

export const createLogoDesigning = async (formName, data, token, orderId) => {
  try {
    const response = await axios.post(
      `${API_BASE_URL}/${WEBSITE_NAME}/${formName}/logo-designing${
        orderId ? "/" + orderId : ""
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
export const QuotationBranding = async (token) => {
  const res = await axios.get(`${API_BASE_URL}/${WEBSITE_NAME}/branding`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return await res.data;
};
export const QuotationSocialMediaChannel = async (token) => {
  const res = await axios.get(
    `${API_BASE_URL}/${WEBSITE_NAME}/social_media_channel`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  return await res.data;
};
